"use client";

import { useEffect, useRef, useState } from "react";
import { computador as piezasComputador, leerMesa, type Pieza } from "./geometria";

const ARCHIVO = "/assets/proyectos/luxa/mesa.bin";

const VERTICES = `
attribute vec3 p;
attribute vec3 n;
uniform mat4 camara;
uniform vec3 mover;
varying vec3 vN;
varying vec3 vP;
varying vec3 vLocal;
void main() {
  vN = n;
  vLocal = p;
  vP = p + mover;
  gl_Position = camara * vec4(vP, 1.0);
}`;

const FRAGMENTOS = `
precision mediump float;
uniform vec3 color;
uniform vec3 ojo;
uniform float brillo;
uniform float madera;
uniform float sombra;
uniform float apagada;
varying vec3 vN;
varying vec3 vP;
varying vec3 vLocal;
void main() {
  if (sombra > 0.0) {
    float d = length(vec2(vLocal.x / 30.0, vLocal.z / 36.0));
    float a = sombra * (1.0 - smoothstep(0.2, 1.0, d));
    gl_FragColor = vec4(0.12 * a, 0.08 * a, 0.07 * a, a);
    return;
  }
  vec3 base = color;
  if (madera > 0.0) {
    // Vetas a lo largo del ancho del tablero.
    float v = sin(vLocal.x * 1.7 + 0.7 * sin(vLocal.z * 0.11) + sin(vLocal.x * 0.45));
    float f = sin(vLocal.x * 6.1 + sin(vLocal.z * 0.23) * 3.0);
    base *= 1.0 + 0.07 * v + 0.035 * f;
  }
  vec3 N = normalize(vN);
  vec3 V = normalize(ojo - vP);
  if (dot(N, V) < 0.0) N = -N;
  vec3 L1 = normalize(vec3(-0.5, 0.9, 0.35));
  vec3 L2 = normalize(vec3(0.7, 0.35, -0.6));
  float luz = 0.42 + 0.12 * N.y + 0.55 * max(dot(N, L1), 0.0) + 0.22 * max(dot(N, L2), 0.0);
  float destello = pow(max(dot(N, normalize(L1 + V)), 0.0), 40.0)
    + 0.6 * pow(max(dot(N, normalize(L2 + V)), 0.0), 24.0);
  vec3 final = base * luz + vec3(destello * brillo * 0.55);
  // Lo que no se está explicando se lava hacia el fondo.
  gl_FragColor = vec4(mix(final, vec3(0.9, 0.89, 0.87), apagada), 1.0);
}`;

/** Perspectiva × mirar desde `ojo` hacia `centro`. */
export function camara(ojo: number[], centro: number[], aspecto: number) {
  const resta = (a: number[], b: number[]) => a.map((v, i) => v - b[i]);
  const unidad = (a: number[]) => a.map((v) => v / Math.hypot(...a));
  const cruz = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const punto = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const z = unidad(resta(ojo, centro));
  const x = unidad(cruz([0, 1, 0], z));
  const y = cruz(z, x);
  const vista = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -punto(x, ojo), -punto(y, ojo), -punto(z, ojo), 1];
  const f = 1 / Math.tan((30 * Math.PI) / 360);
  const [cerca, lejos] = [10, 900];
  const proy = [f / aspecto, 0, 0, 0, 0, f, 0, 0, 0, 0, (lejos + cerca) / (cerca - lejos), -1, 0, 0, (2 * lejos * cerca) / (cerca - lejos), 0];
  const m = new Float32Array(16);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++)
      for (let k = 0; k < 4; k++) m[c * 4 + r] += proy[k * 4 + r] * vista[c * 4 + k];
  return m;
}

export type Escena = {
  /** Las piezas se separan para ver el ensamblaje. */
  separada: boolean;
  /** Piezas que se lavan hacia el fondo para destacar las demás. */
  apagadas: string[];
  ocultas: string[];
  /** Giro y altura de la cámara; sin ella, la mesa gira sola. */
  vista?: [number, number];
};

/** La mesa en 3D: se gira arrastrando y muestra lo que le pida la escena. */
export default function Visor({ escena, descripcion }: { escena: Escena; descripcion: string }) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState(false);
  // Lo que cambia en cada fotograma vive fuera del estado de React.
  const vivo = useRef({
    giro: 0.5,
    altura: 0.5,
    avance: 0,
    portatil: 0,
    quieto: false,
    meta: null as [number, number] | null,
    escena,
    pedir: () => {},
  });

  const [giro, altura] = escena.vista ?? [];
  useEffect(() => {
    if (giro !== undefined && altura !== undefined) vivo.current.meta = [giro, altura];
    vivo.current.pedir();
  }, [giro, altura]);

  useEffect(() => {
    vivo.current.escena = escena;
    vivo.current.pedir();
  }, [escena]);

  useEffect(() => {
    const canvas = lienzo.current;
    const gl = canvas?.getContext("webgl", { antialias: true });
    if (!canvas || !gl) {
      setError(true);
      return;
    }
    const estado = vivo.current;
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const programa = gl.createProgram()!;
    for (const [tipo, fuente] of [[gl.VERTEX_SHADER, VERTICES], [gl.FRAGMENT_SHADER, FRAGMENTOS]] as const) {
      const s = gl.createShader(tipo)!;
      gl.shaderSource(s, fuente);
      gl.compileShader(s);
      gl.attachShader(programa, s);
    }
    gl.linkProgram(programa);
    gl.useProgram(programa);

    const u = (n: string) => gl.getUniformLocation(programa, n);
    const [uCamara, uMover, uColor, uOjo, uBrillo, uMadera, uSombra, uApagada] = ["camara", "mover", "color", "ojo", "brillo", "madera", "sombra", "apagada"].map(u);
    const aP = gl.getAttribLocation(programa, "p");
    const aN = gl.getAttribLocation(programa, "n");
    gl.enableVertexAttribArray(aP);
    gl.enableVertexAttribArray(aN);

    const subir = (datos: Float32Array) => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, datos, gl.STATIC_DRAW);
      return { b, n: datos.length / 6 };
    };
    const dibujar = ({ b, n }: { b: WebGLBuffer | null; n: number }) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 24, 0);
      gl.vertexAttribPointer(aN, 3, gl.FLOAT, false, 24, 12);
      gl.drawArrays(gl.TRIANGLES, 0, n);
    };

    const piezas: (Pieza & { malla: { b: WebGLBuffer | null; n: number } })[] = [];
    const agregar = (nuevas: Pieza[]) => piezas.push(...nuevas.map((p) => ({ ...p, malla: subir(p.datos) })));
    agregar(piezasComputador());
    let desmontado = false;
    const q = (x: number, z: number) => [x, 0, z, 0, 1, 0];
    const piso = subir(new Float32Array([q(-34, -40), q(34, -40), q(34, 40), q(-34, -40), q(34, 40), q(-34, 40)].flat()));

    let cuadro = 0;
    let visible = false;
    let antes = 0;

    const pintar = (ahora: number) => {
      cuadro = 0;
      const paso = Math.min((ahora - antes) / 1000 || 0, 0.05);
      antes = ahora;
      const { separada, apagadas, ocultas } = estado.escena;
      // La cámara viaja hasta la vista pedida.
      if (estado.meta) {
        const [g, h] = estado.meta;
        const k = reducido ? 1 : Math.min(paso * 4, 1);
        const dif = Math.atan2(Math.sin(g - estado.giro), Math.cos(g - estado.giro));
        estado.giro += dif * k;
        estado.altura += (h - estado.altura) * k;
        if (Math.abs(dif) < 0.005 && Math.abs(h - estado.altura) < 0.005) estado.meta = null;
      }
      const meta = separada ? 1 : 0;
      estado.avance = reducido ? meta : estado.avance + (meta - estado.avance) * Math.min(paso * 6, 1);
      // Con el computador puesto la cámara se abre para que quepa la pantalla.
      const conPortatil = !separada && !ocultas.includes("computador") ? 1 : 0;
      estado.portatil = reducido ? conPortatil : estado.portatil + (conPortatil - estado.portatil) * Math.min(paso * 5, 1);
      const gira = !estado.quieto && !estado.meta && !reducido;
      if (gira) estado.giro += paso * 0.3;

      const escala = Math.min(window.devicePixelRatio || 1, 2);
      const ancho = Math.round(canvas.clientWidth * escala);
      const alto = Math.round(canvas.clientHeight * escala);
      if (canvas.width !== ancho || canvas.height !== alto) {
        canvas.width = ancho;
        canvas.height = alto;
      }
      const aspecto = ancho / alto || 1;
      // En vertical la cámara se aleja para que el ancho siga cabiendo.
      const lejania = (185 + 55 * estado.avance + 65 * estado.portatil) / Math.min(1, aspecto * 1.05);
      const centro = [0, 35 + 9 * estado.avance + 10 * estado.portatil, 0];
      const ojo = [
        centro[0] + lejania * Math.cos(estado.altura) * Math.cos(estado.giro),
        centro[1] + lejania * Math.sin(estado.altura),
        centro[2] + lejania * Math.cos(estado.altura) * Math.sin(estado.giro),
      ];

      gl.viewport(0, 0, ancho, alto);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(uCamara, false, camara(ojo, centro, aspecto));
      gl.uniform3fv(uOjo, ojo);

      // La sombra primero, sin escribir profundidad.
      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1f(uSombra, 0.28);
      gl.uniform3f(uMover, 0, 0, 0);
      dibujar(piso);
      gl.disable(gl.BLEND);
      gl.enable(gl.DEPTH_TEST);
      gl.uniform1f(uSombra, 0);

      for (const p of piezas) {
        if (ocultas.includes(p.nombre)) continue;
        gl.uniform1f(uApagada, apagadas.includes(p.nombre) ? 0.82 : 0);
        gl.uniform3f(uMover, p.explota[0] * estado.avance, p.explota[1] * estado.avance, p.explota[2] * estado.avance);
        gl.uniform3fv(uColor, p.color);
        gl.uniform1f(uBrillo, p.brillo);
        gl.uniform1f(uMadera, p.madera ? 1 : 0);
        dibujar(p.malla);
      }

      if (visible && (gira || estado.meta || Math.abs(meta - estado.avance) > 0.002 || Math.abs(conPortatil - estado.portatil) > 0.002)) pedir();
    };

    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(pintar);
    };
    estado.pedir = pedir;

    fetch(ARCHIVO)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((archivo) => {
        if (desmontado) return;
        agregar(leerMesa(archivo));
        pedir();
      })
      .catch(() => {
        if (!desmontado) setError(true);
      });

    const mirador = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) pedir();
    });
    mirador.observe(canvas);
    const medidor = new ResizeObserver(pedir);
    medidor.observe(canvas);
    pedir();

    return () => {
      desmontado = true;
      mirador.disconnect();
      medidor.disconnect();
      cancelAnimationFrame(cuadro);
      estado.pedir = () => {};
      for (const p of [...piezas.map((x) => x.malla), piso]) gl.deleteBuffer(p.b);
      gl.deleteProgram(programa);
    };
  }, []);

  const mover = (dGiro: number, dAltura: number) => {
    const e = vivo.current;
    e.quieto = true;
    e.meta = null;
    e.giro += dGiro;
    e.altura = Math.min(1.3, Math.max(-0.05, e.altura + dAltura));
    e.pedir();
  };

  if (error) return <p className="t-texto">No fue posible mostrar el modelo en 3D en este navegador.</p>;

  return (
    <canvas
      ref={lienzo}
      tabIndex={0}
      role="img"
      aria-label={descripcion}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        vivo.current.quieto = true;
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) mover(e.movementX * 0.01, e.movementY * 0.006);
      }}
      onKeyDown={(e) => {
        const pasos: Record<string, [number, number]> = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] };
        const paso = pasos[e.key];
        if (!paso) return;
        e.preventDefault();
        mover(...paso);
      }}
      className="aspect-[4/5] w-full cursor-grab rounded-sm bg-paper [touch-action:pan-y] active:cursor-grabbing sm:aspect-[3/2]"
    />
  );
}
