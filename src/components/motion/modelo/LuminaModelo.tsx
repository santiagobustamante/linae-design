"use client";

import { useEffect, useRef, useState } from "react";
import { camara } from "./Visor";

// La lámpara en centímetros, tal como está en Fusion («Lámpara autocontenible»).
const ARCHIVO = "/assets/proyectos/lumina/lampara.bin";

/** Eje del brazo y altura del pivote. */
const EJE = [-4.17, 16.5, -3.55];
/** Lo que baja el cabezal hasta quedar sobre la base. */
const RECORRIDO = 9.26;

const VERTICES = `
attribute vec3 p;
attribute vec3 n;
uniform mat4 camara;
uniform mat4 modelo;
varying vec3 vN;
varying vec3 vP;
void main() {
  vN = mat3(modelo) * n;
  vP = (modelo * vec4(p, 1.0)).xyz;
  gl_Position = camara * vec4(vP, 1.0);
}`;

const FRAGMENTOS = `
precision mediump float;
uniform vec3 color;
uniform vec3 ojo;
uniform float emite;
uniform float piso;
uniform float luzBase;
uniform float luzCabeza;
uniform vec3 foco;
varying vec3 vN;
varying vec3 vP;
const vec3 CALIDA = vec3(1.0, 0.88, 0.64);
void main() {
  if (piso > 0.0) {
    // El charco de luz sobre el escritorio.
    float cerca = luzBase * exp(-dot(vP.xz, vP.xz) / 70.0);
    vec2 d = vP.xz - foco.xz;
    float estudio = luzCabeza * exp(-dot(d, d) / (30.0 + foco.y * 5.0));
    float a = clamp(0.65 * cerca + 0.55 * estudio, 0.0, 0.85);
    float sombra = 0.45 * (1.0 - smoothstep(3.0, 9.0, length(vP.xz))) * (1.0 - luzBase);
    gl_FragColor = vec4(CALIDA * a, a + sombra * (1.0 - a));
    return;
  }
  vec3 N = normalize(vN);
  vec3 V = normalize(ojo - vP);
  if (dot(N, V) < 0.0) N = -N;
  vec3 L1 = normalize(vec3(-0.4, 0.8, 0.55));
  vec3 L2 = normalize(vec3(0.8, 0.3, -0.5));
  float luz = 0.45 + 0.12 * N.y + 0.5 * max(dot(N, L1), 0.0) + 0.3 * max(dot(N, L2), 0.0);
  vec3 final = color * luz + vec3(0.22 * pow(max(dot(N, normalize(L1 + V)), 0.0), 30.0));
  // La luz del cabezal cae sobre la base.
  vec3 haciaFoco = foco - vP;
  float alcance = luzCabeza * max(dot(N, normalize(haciaFoco)), 0.0) / (1.0 + dot(haciaFoco, haciaFoco) * 0.012);
  final += CALIDA * alcance * 0.5;
  final = mix(final, CALIDA * (0.96 + 0.04 * N.y), emite);
  gl_FragColor = vec4(final, 1.0);
}`;

type Escena = {
  abierta: boolean;
  /** Grados: positivo levanta la punta del cabezal. */
  inclinacion: number;
  /** Grados alrededor del brazo. */
  giroCabeza: number;
  estudio: boolean;
  ambiente: boolean;
  /** Lúmenes, de 100 a 600. */
  lumenes: number;
};

/** Cada rasgo pone la lámpara y la cámara donde se entiende. */
const MOMENTOS: { escena: Escena; vista: [number, number] }[] = [
  { escena: { abierta: false, inclinacion: 0, giroCabeza: 0, estudio: false, ambiente: true, lumenes: 350 }, vista: [1.15, 0.42] },
  { escena: { abierta: true, inclinacion: 32, giroCabeza: -45, estudio: true, ambiente: false, lumenes: 400 }, vista: [1.9, 0.3] },
  { escena: { abierta: true, inclinacion: 0, giroCabeza: 0, estudio: true, ambiente: true, lumenes: 500 }, vista: [0.9, 0.38] },
  { escena: { abierta: true, inclinacion: -18, giroCabeza: 0, estudio: true, ambiente: false, lumenes: 600 }, vista: [1.35, 0.28] },
];

/** Matrices 4×4 por columnas. */
function multiplicar(a: number[], b: number[]) {
  const m = new Array<number>(16).fill(0);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) m[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return m;
}
const mover = (x: number, y: number, z: number) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
function girar([x, y, z]: number[], angulo: number) {
  const c = Math.cos(angulo);
  const s = Math.sin(angulo);
  const t = 1 - c;
  return [
    t * x * x + c, t * x * y + s * z, t * x * z - s * y, 0,
    t * x * y - s * z, t * y * y + c, t * y * z + s * x, 0,
    t * x * z + s * y, t * y * z - s * x, t * z * z + c, 0,
    0, 0, 0, 1,
  ];
}

export default function LuminaModelo({ titulo, claves }: { titulo: string; claves: { titulo: string; texto: string }[] }) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const [momento, setMomento] = useState(2);
  const [escena, setEscena] = useState(MOMENTOS[2].escena);
  const [error, setError] = useState(false);
  // Lo que cambia en cada fotograma vive fuera del estado de React.
  const vivo = useRef({
    escena: MOMENTOS[2].escena,
    giro: 0.9,
    altura: 0.38,
    meta: null as [number, number] | null,
    quieto: false,
    pedir: () => {},
  });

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

    const [uCamara, uModelo, uColor, uOjo, uEmite, uPiso, uLuzBase, uLuzCabeza, uFoco] = [
      "camara", "modelo", "color", "ojo", "emite", "piso", "luzBase", "luzCabeza", "foco",
    ].map((n) => gl.getUniformLocation(programa, n));
    const aP = gl.getAttribLocation(programa, "p");
    const aN = gl.getAttribLocation(programa, "n");
    gl.enableVertexAttribArray(aP);
    gl.enableVertexAttribArray(aN);

    type Malla = { b: WebGLBuffer | null; n: number };
    const subir = (datos: Float32Array): Malla => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, datos, gl.STATIC_DRAW);
      return { b, n: datos.length / 6 };
    };
    const dibujar = ({ b, n }: Malla) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 24, 0);
      gl.vertexAttribPointer(aN, 3, gl.FLOAT, false, 24, 12);
      gl.drawArrays(gl.TRIANGLES, 0, n);
    };
    const q = (x: number, z: number) => [x, 0, z, 0, 1, 0];
    const piso = subir(new Float32Array([q(-40, -40), q(40, -40), q(40, 40), q(-40, -40), q(40, 40), q(-40, 40)].flat()));
    let mallas: Malla[] = [];

    // Valores que se acercan poco a poco a los de la escena.
    const e0 = estado.escena;
    const real = {
      abierta: e0.abierta ? 1 : 0,
      inclinacion: e0.inclinacion,
      giroCabeza: e0.giroCabeza,
      base: e0.ambiente ? e0.lumenes / 600 : 0,
      cabeza: e0.estudio ? e0.lumenes / 600 : 0,
    };

    let cuadro = 0;
    let visible = false;
    let antes = 0;

    const pintar = (ahora: number) => {
      cuadro = 0;
      const paso = Math.min((ahora - antes) / 1000 || 0, 0.05);
      antes = ahora;
      const e = estado.escena;
      let falta = false;
      const acercar = (clave: keyof typeof real, meta: number, rapidez: number) => {
        const d = meta - real[clave];
        if (reducido || Math.abs(d) < 0.002) real[clave] = meta;
        else {
          real[clave] += d * Math.min(paso * rapidez, 1);
          falta = true;
        }
      };
      // Para plegarse, primero se endereza el cabezal y después baja.
      const recto = Math.abs(real.inclinacion) < 3 && Math.abs(real.giroCabeza) < 3;
      acercar("abierta", e.abierta || !recto ? (e.abierta ? 1 : real.abierta) : 0, 4);
      acercar("inclinacion", e.abierta && real.abierta > 0.9 ? e.inclinacion : 0, 6);
      acercar("giroCabeza", e.abierta && real.abierta > 0.9 ? e.giroCabeza : 0, 6);
      acercar("base", e.ambiente ? e.lumenes / 600 : 0, 6);
      acercar("cabeza", e.estudio && real.abierta > 0.2 ? e.lumenes / 600 : 0, 6);

      if (estado.meta) {
        const [g, h] = estado.meta;
        const k = reducido ? 1 : Math.min(paso * 4, 1);
        const dif = Math.atan2(Math.sin(g - estado.giro), Math.cos(g - estado.giro));
        estado.giro += dif * k;
        estado.altura += (h - estado.altura) * k;
        if (Math.abs(dif) < 0.005 && Math.abs(h - estado.altura) < 0.005) estado.meta = null;
      }
      const gira = !estado.quieto && !estado.meta && !reducido;
      if (gira) estado.giro += paso * 0.22;

      const escala = Math.min(window.devicePixelRatio || 1, 2);
      const ancho = Math.round(canvas.clientWidth * escala);
      const alto = Math.round(canvas.clientHeight * escala);
      if (canvas.width !== ancho || canvas.height !== alto) {
        canvas.width = ancho;
        canvas.height = alto;
      }
      const aspecto = ancho / alto || 1;
      const lejania = (40 + 16 * real.abierta) / Math.min(1, aspecto * 1.1);
      const centro = [0, 4 + 5 * real.abierta, 0];
      const ojo = [
        centro[0] + lejania * Math.cos(estado.altura) * Math.cos(estado.giro),
        centro[1] + lejania * Math.sin(estado.altura),
        centro[2] + lejania * Math.cos(estado.altura) * Math.sin(estado.giro),
      ];

      // El brazo baja por tramos y el cabezal gira sobre el pivote.
      const baja = -RECORRIDO * (1 - real.abierta);
      const [px, py, pz] = EJE;
      const vuelta = girar([0, 1, 0], (real.giroCabeza * Math.PI) / 180);
      const sobreEje = (r: number[]) =>
        multiplicar(mover(px, py + baja, pz), multiplicar(r, mover(-px, -py, -pz)));
      // El cabezal apunta en diagonal (+x, +z); se inclina sobre la perpendicular.
      const inclinada = girar([-Math.SQRT1_2, 0, Math.SQRT1_2], (real.inclinacion * Math.PI) / 180);
      const quieta = mover(0, 0, 0);
      const pivote = sobreEje(vuelta);
      const cabeza = sobreEje(multiplicar(vuelta, inclinada));
      // base, paneles, pies, tramo1, tramo2, tramo3, pivote, cabeza, led
      const modelos = [quieta, quieta, quieta, quieta, mover(0, baja / 2, 0), mover(0, baja, 0), pivote, cabeza, cabeza];
      const navy = [0.17, 0.23, 0.44];
      const colores = [navy, [0.86, 0.86, 0.84], [0.8, 0.8, 0.78], navy, navy, navy, navy, navy, [0.86, 0.86, 0.84]];
      const emite = [0, real.base, 0, 0, 0, 0, 0, 0, real.cabeza];
      // Dónde cae la luz de estudio.
      const foco = [0, 0, 0].map((_, i) => cabeza[i] * 0.3 + cabeza[4 + i] * 16.3 + cabeza[8 + i] * 0.3 + cabeza[12 + i]);

      gl.viewport(0, 0, ancho, alto);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(uCamara, false, camara(ojo, centro, aspecto));
      gl.uniform3fv(uOjo, ojo);
      gl.uniform3fv(uFoco, foco);
      gl.uniform1f(uLuzBase, real.base);
      gl.uniform1f(uLuzCabeza, real.cabeza);

      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1f(uPiso, 1);
      gl.uniformMatrix4fv(uModelo, false, quieta);
      dibujar(piso);
      gl.disable(gl.BLEND);
      gl.enable(gl.DEPTH_TEST);
      gl.uniform1f(uPiso, 0);

      mallas.forEach((malla, i) => {
        gl.uniformMatrix4fv(uModelo, false, modelos[i]);
        gl.uniform3fv(uColor, colores[i]);
        gl.uniform1f(uEmite, Math.min(emite[i] * 1.25, 1));
        dibujar(malla);
      });

      if (visible && (falta || gira || estado.meta)) pedir();
    };

    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(pintar);
    };
    estado.pedir = pedir;

    let desmontado = false;
    fetch(ARCHIVO)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((archivo) => {
        if (desmontado) return;
        const vista = new DataView(archivo);
        const total = vista.getUint32(0, true);
        let desde = 4 * (total + 1);
        mallas = Array.from({ length: total }, (_, i) => {
          const flotantes = vista.getUint32(4 * (i + 1), true) * 6;
          const malla = subir(new Float32Array(archivo, desde, flotantes));
          desde += flotantes * 4;
          return malla;
        });
        pedir();
      })
      .catch(() => {
        if (!desmontado) setError(true);
      });

    const mirador = new IntersectionObserver(([v]) => {
      visible = v.isIntersecting;
      if (visible) pedir();
    });
    mirador.observe(canvas);
    const medidor = new ResizeObserver(pedir);
    medidor.observe(canvas);

    return () => {
      desmontado = true;
      mirador.disconnect();
      medidor.disconnect();
      cancelAnimationFrame(cuadro);
      estado.pedir = () => {};
      for (const m of [...mallas, piso]) gl.deleteBuffer(m.b);
      gl.deleteProgram(programa);
    };
  }, []);

  const elegir = (i: number) => {
    // Tocar otra vez «Se pliega» la vuelve a abrir.
    const reabrir = i === 0 && momento === 0 && !escena.abierta;
    setMomento(i);
    setEscena(reabrir ? { ...MOMENTOS[0].escena, abierta: true, estudio: true } : MOMENTOS[i].escena);
    vivo.current.meta = MOMENTOS[i].vista;
    vivo.current.quieto = true;
  };

  const arrastrar = (dGiro: number, dAltura: number) => {
    const e = vivo.current;
    e.quieto = true;
    e.meta = null;
    e.giro += dGiro;
    e.altura = Math.min(1.3, Math.max(0.08, e.altura + dAltura));
    e.pedir();
  };

  const interruptores = [
    { clave: "abierta", rotulo: "Brazo extendido" },
    { clave: "estudio", rotulo: "Luz de estudio" },
    { clave: "ambiente", rotulo: "Luz ambiental" },
  ] as const;

  return (
    <section className="flex flex-col gap-6">
      <h2 className="t-subtitulo text-burgundy">{titulo}</h2>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-4">
          {error ? (
            <p className="t-texto">No fue posible mostrar el modelo en 3D en este navegador.</p>
          ) : (
            <canvas
              ref={lienzo}
              tabIndex={0}
              role="img"
              aria-label="Modelo 3D de Lumina: arrastra o usa las flechas para girarlo"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                vivo.current.quieto = true;
                vivo.current.meta = null;
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture(e.pointerId)) arrastrar(e.movementX * 0.01, e.movementY * 0.006);
              }}
              onKeyDown={(e) => {
                const pasos: Record<string, [number, number]> = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] };
                const paso = pasos[e.key];
                if (!paso) return;
                e.preventDefault();
                arrastrar(...paso);
              }}
              className="aspect-[4/5] w-full cursor-grab rounded-sm bg-[radial-gradient(ellipse_at_50%_65%,#4a4a52,#1d1d22_75%)] [touch-action:pan-y] active:cursor-grabbing sm:aspect-[4/3]"
            />
          )}
          <div className="flex flex-wrap gap-2">
            {interruptores.map((b) => (
              <button
                key={b.clave}
                type="button"
                aria-pressed={escena[b.clave]}
                onClick={() => setEscena((e) => ({ ...e, [b.clave]: !e[b.clave] }))}
                className="t-etiqueta cursor-pointer rounded-full border border-ink px-5 py-3 transition-colors aria-pressed:border-burgundy aria-pressed:bg-burgundy aria-pressed:text-cream"
              >
                {b.rotulo}
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="t-aux flex flex-col gap-2">
              Intensidad: {escena.lumenes} lúmenes
              <input
                type="range"
                min={100}
                max={600}
                step={10}
                value={escena.lumenes}
                onChange={(e) => setEscena((a) => ({ ...a, lumenes: Number(e.target.value) }))}
                className="accent-burgundy"
              />
            </label>
            <label className="t-aux flex flex-col gap-2">
              Inclinación del cabezal: {escena.inclinacion}°
              <input
                type="range"
                min={-45}
                max={45}
                value={escena.inclinacion}
                onChange={(e) => setEscena((a) => ({ ...a, abierta: true, inclinacion: Number(e.target.value) }))}
                className="accent-burgundy"
              />
            </label>
          </div>
        </div>
        <div className="flex flex-col">
          {claves.map((c, i) => (
            <button
              key={c.titulo}
              type="button"
              aria-pressed={i === momento}
              onClick={() => elegir(i)}
              className="group flex flex-1 cursor-pointer flex-col justify-center gap-1 border-t border-ink/15 py-4 pl-4 text-left transition-colors last:border-b aria-pressed:bg-paper"
            >
              <span className="t-etiqueta group-aria-pressed:text-burgundy">{c.titulo}</span>
              <span className="t-texto">{c.texto}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
