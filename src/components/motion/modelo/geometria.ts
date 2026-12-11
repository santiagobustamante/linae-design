// La mesa Luxa en centímetros: x = fondo (el frente en +x), y = altura,
// z = ancho. La mesa sale del modelo de Fusion («MEsa hongo.obj»), guardado en
// public/assets/proyectos/luxa/mesa.bin; el computador se dibuja aquí.

export type Vec = [number, number, number];

export type Pieza = {
  nombre: string;
  /** x, y, z, nx, ny, nz por vértice, en triángulos sueltos. */
  datos: Float32Array;
  color: Vec;
  brillo: number;
  madera?: boolean;
  /** Hacia dónde se separa en la vista de ensamblaje. */
  explota: Vec;
  grupo?: "computador";
};

const MADERA: Vec = [0.56, 0.42, 0.29];
const DORADO: Vec = [0.8, 0.6, 0.18];
const ACERO: Vec = [0.06, 0.06, 0.07];
const ALUMINIO: Vec = [0.55, 0.56, 0.58];
const PANTALLA: Vec = [0.05, 0.07, 0.1];
const TECLA: Vec = [0.14, 0.15, 0.17];
const TACTIL: Vec = [0.45, 0.46, 0.48];

const resta = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const suma = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const por = (a: Vec, k: number): Vec => [a[0] * k, a[1] * k, a[2] * k];
const cruz = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unidad = (a: Vec): Vec => por(a, 1 / (Math.hypot(...a) || 1));

function vertice(salida: number[], p: Vec, n: Vec) {
  salida.push(...p, ...n);
}

/** Cuadrilátero plano a-b-c-d. */
function cara(s: number[], a: Vec, b: Vec, c: Vec, d: Vec) {
  const n = unidad(cruz(resta(b, a), resta(d, a)));
  for (const p of [a, b, c, a, c, d]) vertice(s, p, n);
}

/** Caja centrada, opcionalmente girada alrededor del eje z (la pantalla). */
function caja(centro: Vec, [x, y, z]: Vec, giro = 0): number[] {
  const s: number[] = [];
  const c = Math.cos(giro);
  const n = Math.sin(giro);
  const p = (i: number, j: number, k: number): Vec => {
    const q: Vec = [(i * x) / 2, (j * y) / 2, (k * z) / 2];
    return suma(centro, [q[0] * c - q[1] * n, q[0] * n + q[1] * c, q[2]]);
  };
  cara(s, p(1, -1, 1), p(1, -1, -1), p(1, 1, -1), p(1, 1, 1));
  cara(s, p(-1, -1, -1), p(-1, -1, 1), p(-1, 1, 1), p(-1, 1, -1));
  cara(s, p(-1, 1, 1), p(1, 1, 1), p(1, 1, -1), p(-1, 1, -1));
  cara(s, p(-1, -1, -1), p(1, -1, -1), p(1, -1, 1), p(-1, -1, 1));
  cara(s, p(-1, -1, 1), p(1, -1, 1), p(1, 1, 1), p(-1, 1, 1));
  cara(s, p(1, -1, -1), p(-1, -1, -1), p(-1, 1, -1), p(1, 1, -1));
  return s;
}

/** Color y despiece de cada parte, en el orden en que vienen en el archivo. */
const PARTES: Omit<Pieza, "datos">[] = [
  { nombre: "tablero", color: MADERA, brillo: 0.12, madera: true, explota: [0, 18, 0] }, // tablero
  { nombre: "canto", color: DORADO, brillo: 0.8, explota: [0, 18, 0] }, // canto
  { nombre: "base", color: ACERO, brillo: 0.7, explota: [0, -5, 0] }, // base
  { nombre: "marco", color: ACERO, brillo: 0.7, explota: [0, 6, 0] }, // marco y soportes
  { nombre: "cajon", color: MADERA, brillo: 0.12, madera: true, explota: [16, -3, 0] }, // cajón
  { nombre: "pata1", color: ACERO, brillo: 0.7, explota: [0, 0, -6] }, // paral
  { nombre: "pata2", color: ACERO, brillo: 0.7, explota: [0, 0, 6] }, // paral
];

/** El archivo: cuántas partes, cuántos vértices tiene cada una y los vértices. */
export function leerMesa(archivo: ArrayBuffer): Pieza[] {
  const vista = new DataView(archivo);
  const total = vista.getUint32(0, true);
  let desde = 4 * (total + 1);
  return PARTES.slice(0, total).map((parte, i) => {
    const flotantes = vista.getUint32(4 * (i + 1), true) * 6;
    const datos = new Float32Array(archivo, desde, flotantes);
    desde += flotantes * 4;
return { ...parte, datos };
  });
}

export function computador(): Pieza[] {
  const piezas: Pieza[] = [];
  const pieza = (v: number[], color: Vec, brillo: number, explota: Vec, extra?: Partial<Pieza>) =>
    piezas.push({ nombre: "computador", datos: new Float32Array(v), color, brillo, explota, ...extra });

  // El computador: base, teclado y pantalla inclinada hacia atrás.
  const computador = { grupo: "computador" as const };
  pieza(caja([-4, 65.6, 0], [22, 1.2, 33]), ALUMINIO, 0.6, [0, 32, 0], computador);
  const teclas: number[] = [];
  for (let fila = 0; fila < 5; fila++) {
    for (let col = 0; col < 12; col++) {
      teclas.push(...caja([4.2 - fila * 2.15, 66.28, -13.75 + col * 2.5], [1.7, 0.18, 2]));
    }
  }
  pieza(teclas, TECLA, 0.15, [0, 32, 0], computador);
  pieza(caja([-10.5, 66.24, 0], [6.5, 0.1, 12]), TACTIL, 0.35, [0, 32, 0], computador);
  const giro = -0.38;
  const alto = 22;
  const eje: Vec = [6.8, 66.2, 0];
  const centro = suma(eje, [(alto / 2) * -Math.sin(giro), (alto / 2) * Math.cos(giro), 0]);
  pieza(caja(centro, [0.7, alto, 33], giro), ALUMINIO, 0.6, [4, 36, 0], computador);
  pieza(
    caja(suma(centro, [-0.42 * Math.cos(giro), -0.42 * Math.sin(giro), 0]), [0.1, alto - 2, 31], giro),
    PANTALLA, 0.9, [4, 36, 0], computador,
  );

  return piezas;
}
