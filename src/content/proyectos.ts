// Fichas de proyecto.
// Todo el texto y las imágenes salen de los documentos originales de cada
// proyecto en Recursos/ — salvo los mood boards de El Cometa y Bogotana (pedidos por
// Yuliana y marcados como referentes), se excluyó la fotografía de terceros para no
// mostrar como propio el trabajo de otra persona o marca. Ver la nota "origen" de cada ficha.

export type Imagen = {
  /** Nombre de la pieza; con él, la descripción se lee sin señalarla. */
  titulo?: string;
  src: string;
  alt: string;
  /** Qué se propone: aparece al posarse sobre la imagen. */
  propuesta?: string;
  /** Fotos y renders llenan la celda de la galería; los diagramas no. */
  llenar?: boolean;
  /** Ocupa las dos columnas de la galería. */
  panorama?: boolean;
  /** Proporción (ancho/alto) de la celda cuando la pieza no es 4:3: con la suya
   * se ve entera y sin franjas. */
  proporcion?: number;
  /** Color de la celda, para piezas transparentes de trazo claro: sobre el
   * blanco no se verían. */
  fondo?: string;
};

export type Usuario = {
  nombre: string;
  foto: Imagen;
  datos: string[];
  descripcion: string;
  rasgos: { titulo: string; lista: string[] }[];
};

/** El logo (o antes y después, o sus versiones) y la paleta. */
export type Identidad = {
  /** La marca del producto, grande, antes de la de la oficina. */
  marca?: { titulo: string; texto: string; imagen: Imagen };
  titulo: string;
  logos: { rotulo: string; imagen: Imagen; entero?: boolean; redondo?: boolean }[];
  paleta: string[];
};

export type Diagnostico = {
  imagen: Imagen;
  explicacion: string;
  niveles: { titulo: string; puntos: string }[];
};

/** Registro de cómo se presentó: una foto y un clip corto sin sonido. */
export type Presentacion = {
  foto: Imagen;
  video?: { src: string; portada: string; alt: string };
  /** Más fotos; sin video van junto a la primera. */
  fotos?: Imagen[];
};

export type Folleto = {
  nombre: string;
  carpeta: string;
  paginas: number;
  titulo?: string;
  /** Ancho entre alto de una página; sin él, es cuadrada. */
  proporcion?: number;
};

export type Proyecto = {
  slug: string;
  nombre: string;
  resumenCorto: string;
  categoria: "Branding" | "Producto" | "Investigación";
  /** Lo que dice la píldora cuando la categoría (la del filtro) se queda corta. */
  etiqueta?: string;
  curso: string;
  anio: string;
  /** Segunda foto que se descubre en la tarjeta al señalarla. */
  asomo?: string;
  equipo: string[];
  rolDeYuliana: string;
  contexto: string;
  reto: string;
  proceso: string[];
  clavesTitulo: string;
  /** Con `imagenes`, las claves se muestran como pestañas con galería. */
  claves: { titulo: string; texto: string; imagenes?: Imagen[] }[];
  /** Con varios perfiles, se elige cuál ver. */
  usuario?: Usuario | Usuario[];
  valores?: { titulo: string; texto: string; color: string }[];
  /** Piezas impresas: la primera es el pendón y la segunda la cenefa. */
  impresos?: Imagen[];
  identidad?: Identidad;
  diagnostico?: Diagnostico;
  presentacion?: Presentacion;
  /** La primera pieza va grande; las demás, en una tira que se desplaza. */
  moodboard?: Imagen[];
  /** Fotos propias del lugar; cada una en su proporción. */
  visita?: Imagen[];
  /** Qué parte del objeto responde a cada estilo. */
  desglose?: { estilo: string; parte: string; texto: string; apagadas: string[]; vista: [number, number] }[];
  /** Pasos del manual de uso sobre el modelo 3D. */
  manual?: { titulo: string; texto: string; separada?: boolean; apagadas?: string[]; ocultas: string[]; vista: [number, number] }[];
  bocetos?: Imagen[];
  textoPiezas?: { titulo: string; descripcion: string };
  textoBocetos?: string;
  /** No muestra rol ni equipo junto al resultado. */
  sinCreditos?: boolean;
  /** Vistas y medidas del plano: con ellas la ficha se arma como lámina. */
  planos?: {
    completo: string;
    enlace?: string;
    /** Si la ficha es distinta de «claves», trae su título y sus datos. */
    titulo?: string;
    claves?: { titulo: string; texto: string }[];
    vistas: { rotulo: string; src: string; alt: string }[];
    medidas: { rotulo: string; valor: string }[];
  };
  /** La agencia bajo la que se presentó el proyecto. */
  agencia?: {
    nombre: string;
    texto: string;
    logo: { src: string; proporcion: number };
    isotipo: { src: string; proporcion: number };
    combinaciones: { fondo: string; tinta: string; apoyo: string }[];
  };
  /** Clips verticales sin sonido, cada uno con su foto de portada. */
  videos?: { titulo: string; src: string; portada: string; alt: string }[];
  /** Revista que se hojea: páginas p001.jpg… cuadradas dentro de `carpeta`. */
  revista?: Folleto;
  /** Las claves se muestran sobre el modelo 3D que se mueve. */
  modelo?: "lumina";
  /** El manual de uso impreso, que se hojea junto a la ficha. */
  folleto?: Folleto;
  /** Las piezas que se fabricaron, fotografiadas. */
  piezas?: Imagen[];
  /** Troqueles del empaque. */
  empaques?: Imagen[];
  resultado: string;
  imagenes: Imagen[];
  /** Imagen para la tarjeta del grid y el hero de la página de detalle. Por
   * defecto es `imagenes[0]`; se sobreescribe cuando esa imagen es un
   * diagrama o comparación de logos (recorta mal en formato tarjeta) y
   * conviene mostrar en su lugar una pieza más limpia del mismo set. */
  imagenPortada?: Imagen;
  /** Ancho y alto en píxeles del archivo de portada. El hero lo muestra entero
   * en esa proporción: de ahí que la imagen que viaja desde la tarjeta coincida
   * en cada fotograma. Si cambia el archivo, actualizar estas medidas. */
  medidasPortada: [ancho: number, alto: number];
  /** Encuadre de la tarjeta y del hero (`object-position`) cuando la pieza no
   * está en el centro del archivo y el recorte la cortaba. */
  posicionPortada?: string;
  /** Proporción (ancho/alto) del hero si no es la del archivo, para recortar
   * margen vacío. Debe quedar entre la del archivo y la de la tarjeta: así la
   * imagen que viaja sigue coincidiendo. */
  proporcionHero?: number;
  /** El hero toma la proporción de la portada, centrado y sin franjas a los
   * lados. Sin esto va en una banda blanca de media pantalla, pensada para
   * piezas sobre fondo blanco. */
  portadaCompleta?: boolean;
  /** La portada es un recorte sin fondo: se ve entera y sin recuadro. */
  tarjetaContenida?: boolean;
  /** Color del fondo de la tarjeta para una portada sin fondo. */
  escenario?: string;
  /** La portada (un objeto sin fondo) va al lado del título, el contexto y
   * el reto, y se ve entera sin bajar. */
  portadaAlLado?: boolean;
  /** Mockups conceptuales de la marca aplicada (solo proyectos de identidad). */
  aplicaciones?: Imagen[];
  origen: string; // nota de transparencia sobre qué es autoría verificada
};

export const proyectos: Proyecto[] = [
  {
    slug: "el-cometa",
    nombre: "El Cometa",
    resumenCorto: "Línea de experiencia de marca para una panadería y bizcochería bogotana fundada en 1948.",
    categoria: "Branding",
    etiqueta: "Línea de experiencia",
    curso: "Observatorio de Diseño II — Experiencia de Marca, Universidad Nacional de Colombia",
    anio: "2025-1",
    asomo: "/assets/proyectos/cometa/app-souvenirs.jpg",
    equipo: [
      "Juan Triana",
      "Laura Silvera",
      "Sebastián Velásquez",
      "Yuliana Salazar",
    ],
    rolDeYuliana: "Diseño de identidad visual (equipo de 4)",
    contexto: "El Cometa es una panadería y bizcochería real de Bogotá, fundada en enero de 1948 y adquirida unos años después por Isidoro Katz y Tania Stein de Katz. Es reconocida por su calidad y tradición, y además de sus puntos de venta atiende clientes institucionales.",
    reto: "Traducir más de siete décadas de tradición en una identidad contemporánea que conecte con un público joven y creativo —estudiantes que viven entre la universidad, los cafés y la ciudad— sin perder la calidez del negocio original.",
    proceso: [
      "Historia, misión y visión del negocio como punto de partida de la marca.",
      "Diagnóstico de los puntos de contacto con la matriz DEM (Diseño de Experiencia de Marca).",
      "Construcción del usuario: Nicolás, 22 años, estudiante de diseño gráfico que vive en Chapinero.",
      "Conceptos de marca —tradición, practicidad y autenticidad—, moodboard y dirección de arte.",
      "Identidad: logo con variantes, paleta de seis colores, tipografías y tono de voz cercano y juvenil.",
      "Línea de experiencia en cuatro momentos: atraer, mantener, concluir y extender.",
    ],
    clavesTitulo: "La experiencia en cuatro momentos",
    claves: [
      { titulo: "Atraer", texto: "Vitrinas efímeras por temporada, cabina de fotos, foodtruck y puntos de venta cerca de universidades.", imagenes: [
          { src: "/assets/proyectos/cometa/experiencia/e44.jpg", alt: "Vitrina de temporada con el logo de El Cometa", propuesta: "Vitrinas efímeras que cambian cada temporada, como los productos." },
          { src: "/assets/proyectos/cometa/experiencia/e45.jpg", alt: "Activación con megáfono de El Cometa cerca de una universidad", propuesta: "Perifoneo con megáfono cerca de universidades para anunciar promociones." },
          { src: "/assets/proyectos/cometa/experiencia/e46.jpg", alt: "Sticker de descuento en forma de cometa", propuesta: "Búsqueda de stickers escondidos en el campus para ganar descuentos." },
          { src: "/assets/proyectos/cometa/experiencia/e47.jpg", alt: "Galleta de El Cometa entregada con el periódico", propuesta: "Regalar una galleta con el periódico en estaciones y paraderos." },
          { src: "/assets/proyectos/cometa/experiencia/e50.jpg", alt: "Cabina de fotos de El Cometa", propuesta: "Cabina de fotos instantáneas que viaja junto al foodtruck." },
          { src: "/assets/proyectos/cometa/experiencia/e51.jpg", alt: "Camión de insumos con la nueva identidad", propuesta: "Camiones de insumos con la nueva identidad recorriendo la ciudad." },
          { src: "/assets/proyectos/cometa/experiencia/e54.jpg", alt: "Puesto de venta en una zona cultural", propuesta: "Puntos de venta en zonas culturales para que lo tradicional se vea actual." },
      ] },
      { titulo: "Mantener", texto: "Cup sleeves con frases coleccionables, tarjeta de puntos, vajilla de marca y rediseño interior.", imagenes: [
          { src: "/assets/proyectos/cometa/experiencia/e56.jpg", alt: "Vaso con funda coleccionable", propuesta: "Fundas para vasos con frases coleccionables." },
          { src: "/assets/proyectos/cometa/experiencia/e59.jpg", alt: "Vajilla con la identidad de la marca", propuesta: "Vajilla del local con la identidad de la marca." },
          { src: "/assets/proyectos/cometa/experiencia/e62.jpg", alt: "Tocadiscos del local conectado a una lista de reproducción", propuesta: "Reproductor en el local donde los clientes suman canciones a una playlist." },
          { src: "/assets/proyectos/cometa/experiencia/e64.jpg", alt: "Bolsa de pan con la frase Sabe a hogar", propuesta: "La ñapa o vendaje: un extra por la compra." },
          { src: "/assets/proyectos/cometa/experiencia/e65.jpg", alt: "Tarjeta de puntos", propuesta: "Tarjeta de puntos que premia a quienes vuelven." },
          { src: "/assets/proyectos/cometa/experiencia/e69.jpg", alt: "Uniformes nuevos", propuesta: "Uniformes nuevos para el equipo." },
          { src: "/assets/proyectos/cometa/experiencia/e70.jpg", alt: "Rediseño interior del punto de venta", propuesta: "Rediseño de iluminación, mobiliario, vitrina y decoración." },
          { src: "/assets/proyectos/cometa/experiencia/e71.jpg", alt: "Pan de edición limitada para la semana de parciales", propuesta: "Pan de edición limitada para temporadas como la semana de parciales." },
      ] },
      { titulo: "Concluir", texto: "Display de menús, pedidos por WhatsApp, empaques para llevar y productos reutilizables.", imagenes: [
          { src: "/assets/proyectos/cometa/experiencia/e74.jpg", alt: "Pantalla de menú y pago", propuesta: "Pantalla con menús destacados y punto de pago." },
          { src: "/assets/proyectos/cometa/experiencia/e75.jpg", alt: "Catálogo de pedidos por WhatsApp", propuesta: "Catálogo para hacer pedidos rápidos por WhatsApp." },
          { src: "/assets/proyectos/cometa/experiencia/e77.jpg", alt: "Foto instantánea de recuerdo", propuesta: "Con el combo de amigos, una foto instantánea de regalo." },
          { src: "/assets/proyectos/cometa/experiencia/e78.jpg", alt: "Empaque para llevar", propuesta: "Empaque para llevar los productos." },
          { src: "/assets/proyectos/cometa/experiencia/e79.jpg", alt: "Vaso para llevar con mensaje personalizado", propuesta: "Etiquetas personalizadas: «Hecho para ti, que no has dormido esta semana»." },
          { src: "/assets/proyectos/cometa/experiencia/e80.jpg", alt: "Termo y canasta reutilizables", propuesta: "Termo y canasta reutilizables para comida y bebidas." },
      ] },
      { titulo: "Extender", texto: "“TardeCITA de onces”, souvenirs, talleres en el punto de venta y alianzas para eventos.", imagenes: [
          { src: "/assets/proyectos/cometa/experiencia/e82.jpg", alt: "TardeCITA de onces en el punto de venta", propuesta: "«TardeCITA de onces»: un espacio y un menú especial para tener citas." },
          { src: "/assets/proyectos/cometa/experiencia/e85.jpg", alt: "Souvenirs: tazas, pines, parches y termos", propuesta: "Souvenirs: pines, parches, tazas y termos." },
          { src: "/assets/proyectos/cometa/experiencia/e86.jpg", alt: "Puesto de El Cometa en la Feria del Libro", propuesta: "Puesto en la Feria del Libro con amasijos en bolsas que luego cargan libros." },
          { src: "/assets/proyectos/cometa/experiencia/e90.jpg", alt: "Postre inspirado en obras de los museos del centro", propuesta: "Postres con obras de los museos del centro histórico." },
          { src: "/assets/proyectos/cometa/experiencia/e91.jpg", alt: "Pan de El Cometa en un concurso de hamburguesas", propuesta: "Alianza para poner el pan en el Burger Master." },
      ] },
    ],
    identidad: {
      titulo: "Antes y después",
      logos: [
        { rotulo: "Logo anterior", imagen: { src: "/assets/proyectos/cometa/logo-anterior.jpg", alt: "Logo anterior de El Cometa: estrella roja con un panadero y el nombre en azul, desde 1948" }, entero: true },
        { rotulo: "Logo propuesto", imagen: { src: "/assets/proyectos/cometa/00-portada-logo.jpg", alt: "Logo propuesto: El Cometa sobre la estela de una estrella roja" } },
      ],
      paleta: ["#f7f1e9", "#b2dfdb", "#129490", "#103e57", "#ffbf00", "#a71b1d"],
    },
    visita: [
      { src: "/assets/proyectos/cometa/visita/fachada.jpg", alt: "Fachada de la panadería El Cometa en Bogotá, con su aviso actual", proporcion: 1200 / 1600 },
      { src: "/assets/proyectos/cometa/visita/salon.jpg", alt: "Salón del segundo piso con sillas rojas y tres cafés en una bandeja", proporcion: 1392 / 1200 },
      { src: "/assets/proyectos/cometa/visita/mostrador.jpg", alt: "Atención en el mostrador, con el pan empacado y la bolsa de la marca", proporcion: 720 / 1280 },
      { src: "/assets/proyectos/cometa/visita/vitrina.jpg", alt: "Vitrina de tortas, postres y bebidas junto a la entrada", proporcion: 1400 / 1050 },
      { src: "/assets/proyectos/cometa/visita/vitrina-calle.jpg", alt: "Vitrina a la calle con tortas y dos muñecos", proporcion: 720 / 1280 },
      { src: "/assets/proyectos/cometa/visita/avisos.jpg", alt: "Avisos para clientes en la caja", proporcion: 1400 / 1050 },
      { src: "/assets/proyectos/cometa/visita/tortas.jpg", alt: "Tortas y milhojas en la vitrina del mostrador", proporcion: 720 / 1280 },
      { src: "/assets/proyectos/cometa/visita/sillas.jpg", alt: "Sillas rojas del local", proporcion: 640 / 684 },
    ],
    empaques: [
      { src: "/assets/proyectos/cometa/empaque/rojo.jpg", alt: "Troquel de la caja con manija, en rojo", proporcion: 730 / 522 },
      { src: "/assets/proyectos/cometa/empaque/rojo-cuadros.jpg", alt: "Troquel de la caja en rojo con cuadrícula", proporcion: 639 / 448 },
      { src: "/assets/proyectos/cometa/empaque/verde.jpg", alt: "Troquel de la caja en verde", proporcion: 644 / 455 },
      { src: "/assets/proyectos/cometa/empaque/verde-cuadros.jpg", alt: "Troquel de la caja en verde con cuadrícula", proporcion: 651 / 450 },
      { src: "/assets/proyectos/cometa/empaque/azul-cuadros.jpg", alt: "Troquel de la caja en azul con cuadrícula", proporcion: 628 / 445 },
    ],
    presentacion: {
      foto: { src: "/assets/proyectos/cometa/presentacion.jpg", alt: "El equipo presentando la línea de experiencia de El Cometa en clase" },
      video: { src: "/assets/proyectos/cometa/proceso-moodboard.mp4", portada: "/assets/proyectos/cometa/proceso-moodboard.jpg", alt: "El mood board en físico, con forma de televisor, y el usuario en una tableta" },
    },
    diagnostico: {
      imagen: { src: "/assets/proyectos/cometa/diagrama-dem.jpg", alt: "Diagrama DEM de El Cometa: gráfico de radar con 14 puntos de contacto calificados de 0 a 6" },
      explicacion: "DEM significa Diseño de Experiencia de Marca. El diagrama es un radar donde se califica de 0 a 6 cada punto en el que una persona se encuentra con la marca: entre más lejos del centro, mejor funciona. Sirvió para ver, antes de diseñar, qué había que fortalecer.",
      niveles: [
        { titulo: "Bien (5 y 6)", puntos: "Diseño web, vestuario y redes sociales." },
        { titulo: "Regular (3)", puntos: "Vitrina, empaque y servicio." },
        { titulo: "Por mejorar (1 y 2)", puntos: "Relato, identidad corporativa, publicidad, diseño interior, exposición de producto, experiencia en el punto de venta y contenidos." },
      ],
    },
    usuario: {
      nombre: "Nicolás Morales",
      foto: { src: "/assets/proyectos/cometa/usuario-nicolas.jpg", alt: "Retrato de Nicolás Morales, el usuario de El Cometa" },
      datos: ["22 años", "Estudiante de diseño gráfico", "Vive en Chapinero", "Ingreso medio-bajo"],
      descripcion: "Creativo, curioso y expresivo. Combina la practicidad con un toque de rebeldía, busca inspiración en cada detalle de la ciudad y mezcla tradición y modernidad sin esfuerzo.",
      rasgos: [
        { titulo: "Estilo de vida", lista: ["Vive conectado al diseño, la música y el arte urbano", "Le gusta lo auténtico, lo visual y lo funcional", "Valora marcas con propósito y lenguaje cercano"] },
        { titulo: "Hábitos", lista: ["Se mueve en moto por aplicación o caminando", "Toma café todos los días", "Siempre lleva una libreta para bocetar"] },
        { titulo: "Lugares", lista: ["La universidad, en el centro", "Cafeterías pequeñas, ferias de diseño y librerías", "Cinemateca Distrital"] },
      ],
    },
    moodboard: [
      { src: "/assets/proyectos/cometa/moodboard/mood-tv.jpg", alt: "Mood board de El Cometa: dinamismo, tradición, autenticidad y practicidad dentro de un televisor antiguo" },
      { src: "/assets/proyectos/cometa/moodboard/ref-17.jpg", alt: "Referentes visuales: empaque" },
      { src: "/assets/proyectos/cometa/moodboard/ref-20.jpg", alt: "Referentes visuales: arquitectura interior" },
      { src: "/assets/proyectos/cometa/moodboard/ref-23.jpg", alt: "Referentes visuales: vestuario" },
      { src: "/assets/proyectos/cometa/moodboard/ref-25.jpg", alt: "Referentes visuales: página web" },
      { src: "/assets/proyectos/cometa/moodboard/ref-26.jpg", alt: "Referentes visuales: texturas" },
      { src: "/assets/proyectos/cometa/moodboard/ref-31.jpg", alt: "Referentes visuales: publicidad impresa" },
      { src: "/assets/proyectos/cometa/moodboard/ref-32.jpg", alt: "Referentes visuales: carteles" },
      { src: "/assets/proyectos/cometa/moodboard/ref-37.jpg", alt: "Referentes visuales: dirección de arte" },
    ],
    resultado: "Una identidad con un logotipo nuevo en el que la estrella traza su estela como un cometa, una paleta de seis colores y un sistema de experiencia que lleva la marca a la vajilla, los uniformes, los empaques, el local y las redes. La propuesta se presenta junto al logo original para mostrar la evolución sin borrar la historia.",
    imagenes: [
      { src: "/assets/proyectos/cometa/01-portada-logotipo.png", alt: "Logotipo nuevo de El Cometa junto al logo histórico de la panadería desde 1948", panorama: true, proporcion: 16 / 9 },
      { src: "/assets/proyectos/cometa/02-isotipo.png", alt: "Isotipo del cometa, símbolo de la nueva identidad de marca", panorama: true, proporcion: 16 / 9 },
    ],
    imagenPortada: { src: "/assets/proyectos/cometa/00-portada-logo.jpg", alt: "Logotipo de El Cometa: el nombre sobre la estela de una estrella roja" },
    medidasPortada: [1600, 947],
    portadaCompleta: true,
    aplicaciones: [
      { src: "/assets/proyectos/cometa/app-vajilla.jpg", alt: "Mockup de pocillo, plato y cuchara con la identidad de El Cometa" },
      { src: "/assets/proyectos/cometa/app-uniformes.jpg", alt: "Mockup de camiseta y delantal de uniforme con la marca El Cometa" },
      { src: "/assets/proyectos/cometa/app-interior.jpg", alt: "Visualización del interior del punto de venta con la nueva identidad" },
      { src: "/assets/proyectos/cometa/app-souvenirs.jpg", alt: "Mockup de souvenirs: tazas, termos, pines y parches de El Cometa" },
    ],
    origen: "Logotipo, isotipo, paleta y mockups de aplicación: material de la cartilla del equipo (los mockups son visualizaciones conceptuales, no piezas producidas). Se dejó fuera la lámina con la misión y la visión del negocio. Las imágenes de la línea de experiencia son visualizaciones conceptuales; el mood board incluye referentes con imágenes de terceros.",
  },
  {
    slug: "bogotana-records",
    nombre: "Bogotana Records",
    resumenCorto: "Línea de experiencia de marca para un sello discográfico experimental bogotano.",
    categoria: "Branding",
    etiqueta: "Línea de experiencia",
    curso: "Observatorio de Diseño II — Experiencia de Marca, Universidad Nacional de Colombia",
    anio: "2025-1",
    asomo: "/assets/proyectos/bogotana/piezas/kit.jpg",
    equipo: [
      "Esteban Sierra",
      "Yuliana Salazar",
      "Juanse Salazar",
      "Andrés Triana",
      "David Parra",
      "Santiago Díaz",
      "Sebastián Velásquez",
    ],
    rolDeYuliana: "Diseño de identidad visual (equipo de 7)",
    contexto: "Bogotana Records es un sello discográfico conceptual que nace como plataforma de resistencia sonora: da voz a artistas independientes que abandonan la escena musical convencional. Lo impulsan artistas y gestores del drone, el noise, la improvisación libre y la electrónica experimental.",
    reto: "Convertir un sello pequeño y radical en una marca reconocible y coherente, que funcione como red y comunidad sin perder su carácter experimental ni perseguir audiencias masivas.",
    proceso: [
      "Esencia de marca y cuatro valores: ser local, diversidad, experticia e irreverencia.",
      "Diagnóstico con la matriz DEM: un radar de 13 ejes que mide la coherencia en cada punto de contacto.",
      "Perfiles de usuario: un artista sonoro de 29 años y una estudiante de artes de 24.",
      "Sistema visual: paleta de seis tonos y tipografías Cleancut, Horizon e Inter.",
      "Isotipo circular “Experimental Bogotana Records” y su aplicación a una portada de vinilo.",
      "Línea de experiencia —atraer, mantener, concluir y extender— con propuestas para cada momento.",
    ],
    clavesTitulo: "La experiencia en cuatro momentos",
    claves: [
      { titulo: "Atraer", texto: "Puestas sonoras nómadas en la calle, mosaicos con QR que esconden grabaciones y una serie audiovisual.", imagenes: [
          { src: "/assets/proyectos/bogotana/experiencia/e54.jpg", alt: "Puestas sonoras nómadas en una calle de Bogotá", propuesta: "Puestas sonoras nómadas: calles y plazas convertidas en escenarios efímeros." },
          { src: "/assets/proyectos/bogotana/experiencia/e55.jpg", alt: "Reel La voz de lo irrepetible", propuesta: "Reel «La voz de lo irrepetible»: el manifiesto audiovisual del sello." },
          { src: "/assets/proyectos/bogotana/experiencia/e56.jpg", alt: "Mosaico urbano con espectrograma y código QR", propuesta: "«Descubre lo oculto»: mosaicos en la ciudad con códigos QR que llevan a grabaciones escondidas." },
          { src: "/assets/proyectos/bogotana/experiencia/e57.jpg", alt: "Artistas conversando en un estudio", propuesta: "Serie audiovisual de conversaciones sobre autogestión y creatividad." },
        ] },
      { titulo: "Mantener", texto: "Estudio móvil, Pabellón Multisentir, pasaporte coleccionable y prendas para artistas del sello.", imagenes: [
          { src: "/assets/proyectos/bogotana/experiencia/e60.jpg", alt: "Estudio móvil de Bogotana en la calle", propuesta: "Estudio móvil para crear con instrumentos folclóricos y tradicionales." },
          { src: "/assets/proyectos/bogotana/experiencia/e61.jpg", alt: "Pabellón inmersivo con instrumentos y proyecciones", propuesta: "Pabellón Multisentir: sonidos nativos, tecnología y proyecciones." },
          { src: "/assets/proyectos/bogotana/experiencia/e62.jpg", alt: "Pasaporte coleccionable de Bogotana Records", propuesta: "Pasaporte coleccionable con un sello por cada fecha." },
          { src: "/assets/proyectos/bogotana/experiencia/e63.jpg", alt: "Chaqueta numerada de Bogotana", propuesta: "Prendas numeradas para los artistas que colaboran con el sello." },
        ] },
      { titulo: "Concluir", texto: "Postales con audio oculto, disco intervenido por la comunidad y ediciones análogas conmemorativas.", imagenes: [
          { src: "/assets/proyectos/bogotana/experiencia/e66.jpg", alt: "Postales coleccionables con códigos QR", propuesta: "Postales coleccionables con audio oculto." },
          { src: "/assets/proyectos/bogotana/experiencia/e67.jpg", alt: "Disco firmado y objetos de la comunidad", propuesta: "Disco firmado e intervenido por quienes asistieron, de regalo para el artista." },
          { src: "/assets/proyectos/bogotana/experiencia/e68.jpg", alt: "Edición análoga con cassette y piezas sonoras", propuesta: "Edición análoga conmemorativa, no comercial, con grabaciones inéditas." },
          { src: "/assets/proyectos/bogotana/experiencia/e69.jpg", alt: "Documental Sonido y Territorio en tableta y teléfono", propuesta: "Microdocumental «Sonido & Territorio» sobre el proceso de cada artista." },
        ] },
      { titulo: "Extender", texto: "Módulo de intercambio sonoro, exposición inmersiva, “Bogotana en Frecuencia” y desfile performático.", imagenes: [
          { src: "/assets/proyectos/bogotana/experiencia/e72.jpg", alt: "Módulo de intercambio sonoro con código QR", propuesta: "Módulo de intercambio sonoro con piezas inéditas por QR o NFC." },
          { src: "/assets/proyectos/bogotana/experiencia/e73.jpg", alt: "Exposición inmersiva en un museo", propuesta: "Exposición inmersiva que presenta la música experimental como patrimonio de Bogotá." },
          { src: "/assets/proyectos/bogotana/experiencia/e74.jpg", alt: "Publicación impresa con la programación", propuesta: "«Bogotana en Frecuencia»: programación impresa y digital de fechas y escenarios." },
          { src: "/assets/proyectos/bogotana/experiencia/e75.jpg", alt: "Desfile performático con música en vivo", propuesta: "Desfile performático de moda emergente y música en vivo." },
        ] },
    ],
    identidad: {
      titulo: "El logo",
      logos: [
        { rotulo: "Isotipo con el disco sobre la ciudad", imagen: { src: "/assets/proyectos/bogotana/logo-vinilo.jpg", alt: "Logo de Bogotana: un disco de vinilo que se levanta sobre la silueta de la ciudad" } },
        { rotulo: "Versión circular", imagen: { src: "/assets/proyectos/bogotana/logo-circular.jpg", alt: "Logo circular Experimental Bogotana Records" } },
        { rotulo: "Logotipo, como en la etiqueta del vinilo", imagen: { src: "/assets/proyectos/bogotana/logo-etiqueta.jpg", alt: "Logotipo Bogotana en blanco sobre la etiqueta circular morada", proporcion: 1 / 1 }, redondo: true },
      ],
      paleta: ["#b21076", "#f56c10", "#431339", "#657b8f", "#000000", "#ffffff"],
    },
    valores: [
      { titulo: "Ser local", texto: "Bogotá, con sus contrastes y tensiones, define el sonido.", color: "#f56c10" },
      { titulo: "Diversidad", texto: "Géneros híbridos, formatos no convencionales y colaboraciones inesperadas.", color: "#b21076" },
      { titulo: "Experticia", texto: "Oficio y cuidado técnico: la experimentación como dominio, no descuido.", color: "#657b8f" },
      { titulo: "Irreverencia", texto: "El riesgo como principio creativo: sonar distinto para existir distinto.", color: "#431339" },
    ],
    diagnostico: {
      imagen: { src: "/assets/proyectos/bogotana/diagrama-dem.jpg", alt: "Diagrama DEM de Bogotana Records: radar con la calificación de cada punto de contacto", proporcion: 1 },
      explicacion: "El DEM (Diseño de Experiencia de Marca) es un método de diagnóstico: un radar donde se califica de 0 a 6 cada punto de contacto de la marca con su público. Entre más lejos del centro, mejor funciona.",
      niveles: [
        { titulo: "Más fuerte (4 y 5)", puntos: "Redes sociales, marketing de contenidos e identidad corporativa." },
        { titulo: "Intermedio (2 y 3)", puntos: "Relato, publicidad BTL y diseño web." },
        { titulo: "Sin presencia (0)", puntos: "Publicidad ATL, espacio físico, vestuario, empaque y servicio." },
      ],
    },
    usuario: [
      {
        nombre: "Tomás Guerrero",
        foto: { src: "/assets/proyectos/bogotana/usuario-tomas.jpg", alt: "Retrato de referencia de Tomás, perfil de usuario ficticio" },
        datos: ["29 años", "Músico y artista sonoro independiente"],
        descripcion: "Introspectivo y reflexivo, con gran fuerza expresiva en su trabajo creativo. Busca nuevas formas de expresión, disfruta los procesos artesanales y prefiere espacios alternativos e íntimos donde conectar con otros creadores.",
        rasgos: [
          { titulo: "Personalidad", lista: ["Introvertido pero muy expresivo en sus obras", "Idealista y crítico, busca romper formatos", "Apasionado por procesos manuales y analógicos"] },
          { titulo: "Hábitos", lista: ["Participa en residencias y talleres autogestionados", "Usa redes para documentar procesos", "Busca colaboraciones interdisciplinarias"] },
          { titulo: "Dónde se mueve", lista: ["Matik-Matik", "Espacio Odeón y Flora Ars+Natura", "Wilborada y Casa Tomada", "Cine del MAMBO"] },
        ],
      },
      {
        nombre: "Camila Londoño",
        foto: { src: "/assets/proyectos/bogotana/usuario-camila.jpg", alt: "Retrato de referencia de Camila, perfil de usuario ficticio" },
        datos: ["24 años", "Estudiante de artes plásticas y performer"],
        descripcion: "Curiosa, empática y sociable, apasionada por conectar con otros a través del arte y crear comunidades culturales. Busca propuestas auténticas y accesibles que rompan con lo convencional.",
        rasgos: [
          { titulo: "Personalidad", lista: ["Extrovertida y abierta a nuevas experiencias", "Estratégica y visionaria", "Cuestiona estructuras sociales y estéticas"] },
          { titulo: "Estilo de vida", lista: ["Vive en Chapinero, en un ambiente creativo", "Visita espacios culturales y eventos independientes", "Participa en proyectos colaborativos"] },
          { titulo: "Dónde se mueve", lista: ["Planetario y Teatro Jorge Eliécer Gaitán", "Universidad Nacional", "Espacio KB, El Matorral y El Anónimo"] },
        ],
      },
    ],
    moodboard: [
      { src: "/assets/proyectos/bogotana/moodboard/disco.jpg", alt: "Mood board en forma de disco: ser local, diversidad, experticia e irreverencia", proporcion: 1400 / 1505 },
      { src: "/assets/proyectos/bogotana/moodboard/tablero-26.jpg", alt: "Referentes de arquitectura interior" },
      { src: "/assets/proyectos/bogotana/moodboard/tablero-28.jpg", alt: "Referentes de mobiliario" },
      { src: "/assets/proyectos/bogotana/moodboard/tablero-29.jpg", alt: "Referentes de página web" },
      { src: "/assets/proyectos/bogotana/moodboard/tablero-31.jpg", alt: "Referentes de papelería impresa" },
      { src: "/assets/proyectos/bogotana/moodboard/tablero-32.jpg", alt: "Referentes de etiquetas" },
      { src: "/assets/proyectos/bogotana/moodboard/tablero-33.jpg", alt: "Referentes de iluminación" },
      { src: "/assets/proyectos/bogotana/moodboard/tablero-35.jpg", alt: "Referentes de empaque" },
      { src: "/assets/proyectos/bogotana/moodboard/tablero-37.jpg", alt: "Referentes de arquitectura exterior" },
      { src: "/assets/proyectos/bogotana/moodboard/tablero-38.jpg", alt: "Referentes de cartel" },
      { src: "/assets/proyectos/bogotana/moodboard/tablero-39.jpg", alt: "Referentes de vestuario" },
      { src: "/assets/proyectos/bogotana/moodboard/tablero-40.jpg", alt: "Referentes de alimentos" },
      { src: "/assets/proyectos/bogotana/moodboard/tablero-41.jpg", alt: "Referentes de texturas" },
    ],
    impresos: [
      { src: "/assets/proyectos/bogotana/impresos/pendon.jpg", alt: "Pendón de presentación del proyecto, de 50 x 160 cm", proporcion: 799 / 2559 },
      { src: "/assets/proyectos/bogotana/impresos/cenefa.jpg", alt: "Cenefa con el nombre Bogotana y la silueta de la ciudad como onda de sonido", proporcion: 5 },
    ],
    revista: { nombre: "Revista de Bogotana Records", carpeta: "/assets/proyectos/bogotana/revista", paginas: 78 },
    piezas: [
      { src: "/assets/proyectos/bogotana/piezas/vinilo.jpg", alt: "Vinilo de Bogotana firmado por el equipo, sobre su carátula", proporcion: 1400 / 1050, propuesta: "Vinilo con la etiqueta de la marca, firmado por el equipo." },
      { src: "/assets/proyectos/bogotana/piezas/kit.jpg", alt: "Paquete con la carátula, el vinilo, la cartilla y los adhesivos", proporcion: 1100 / 946, propuesta: "El paquete completo: carátula, disco, cartilla y adhesivos." },
      { src: "/assets/proyectos/bogotana/piezas/cartilla.jpg", alt: "Cartilla impresa de Bogotana Records", proporcion: 1100 / 1085, propuesta: "La cartilla de marca impresa, con forma de carátula de disco." },
      { src: "/assets/proyectos/bogotana/piezas/viaje-sonoro.jpg", alt: "Cuadernillo Viaje sonoro abierto en abanico, con cadena", proporcion: 1400 / 1050, propuesta: "«Viaje sonoro»: cuadernillo con mapas y cadena para llevarlo." },
      { src: "/assets/proyectos/bogotana/piezas/viaje-muestras.jpg", alt: "Cuadernillo Viaje sonoro junto a muestras de papel y adhesivos", proporcion: 1100 / 1100, propuesta: "El cuadernillo cerrado, sus papeles y los adhesivos." },
      { src: "/assets/proyectos/bogotana/piezas/stickers.jpg", alt: "Adhesivos de Bogotana sobre la mesa", proporcion: 1100 / 988, propuesta: "Adhesivos de lugares de Bogotá: Torres del Parque, Planetario, San Felipe." },
      { src: "/assets/proyectos/bogotana/piezas/mapa.jpg", alt: "Lámina con el mapa de Bogotá y un texto sobre la música", proporcion: 1000 / 1758, propuesta: "Lámina con el mapa de Bogotá y un texto sobre la música." },
      { src: "/assets/proyectos/bogotana/piezas/vinilo-cartilla.jpg", alt: "Vinilo firmado, cartilla y piezas del mood board", proporcion: 1000 / 1777, propuesta: "El disco, la cartilla y las piezas del mood board." },
    ],
    presentacion: {
      foto: { src: "/assets/proyectos/bogotana/presentacion/stand.jpg", alt: "El equipo junto al stand de Bogotana Records en la muestra de diseño", proporcion: 1400 / 854 },
      fotos: [
        { src: "/assets/proyectos/bogotana/presentacion/sustentacion.jpg", alt: "El equipo en la sustentación, con la frase de la marca en pantalla", proporcion: 1280 / 644 },
      ],
    },
    resultado: "Una identidad completa —logo, color y tipografía— y un ecosistema de experiencias que sostiene la marca en la calle, en vivo, en redes y en objetos coleccionables.",
    imagenes: [],
    imagenPortada: { src: "/assets/proyectos/bogotana/06-portada-vinilo.png", alt: "Mockup de portada de vinilo aplicando el patrón tipográfico de la marca" },
    medidasPortada: [1472, 944],
    portadaCompleta: true,
    origen: "Logo, diagrama DEM, paleta, tipografía, usuarios, mood board, propuestas y piezas impresas: material del equipo. Las imágenes de la línea de experiencia son visualizaciones conceptuales; los retratos y los referentes del mood board son imágenes de terceros.",
  },
  {
    slug: "luxa",
    nombre: "Luxa",
    resumenCorto: "Diseño de una mesa auxiliar para trabajar con el portátil en espacios pequeños: ligera, fácil de armar y con un cajón para tener lo necesario a mano.",
    categoria: "Producto",
    curso: "Práctica Proyectual VI, Universidad Nacional de Colombia",
    anio: "2024-2",
    asomo: "/assets/proyectos/luxa/real/frente.jpg",
    equipo: [
      "Yuliana Salazar",
    ],
    rolDeYuliana: "Diseño individual del producto",
    contexto: "Con el auge del teletrabajo y los espacios multifuncionales, Luxa nace como una mesa auxiliar de sala diseñada específicamente para usar el computador. Es un proyecto individual, presentado bajo Guainía.",
    desglose: [
      { estilo: "Art Déco", parte: "La estructura y el material", texto: "El tubo de acero negro, de líneas geométricas, y el canto dorado sobre la madera.", apagadas: ["tablero", "cajon", "computador"], vista: [0.15, 0.15] },
      { estilo: "Art Nouveau", parte: "El tablero", texto: "Los bordes curvos y orgánicos de la tabla de madera, tomados de las formas de la naturaleza.", apagadas: ["base", "marco", "pata1", "pata2", "cajon", "computador"], vista: [0, 1.35] },
      { estilo: "Minimalismo", parte: "La forma en general", texto: "Una silueta ligera y compacta, con pocas piezas y solo lo necesario.", apagadas: [], vista: [1.45, 0.12] },
    ],
    agencia: {
      nombre: "Guainía",
      texto: "La agencia creada para la asignatura. Su isotipo une la G, un corazón y una flor en un solo trazo.",
      logo: { src: "/assets/proyectos/luxa/guainia/logo.png", proporcion: 3.268 },
      isotipo: { src: "/assets/proyectos/luxa/guainia/isotipo.png", proporcion: 0.921 },
      combinaciones: [
        { fondo: "#ffffff", tinta: "#176b80", apoyo: "#b2defb" },
        { fondo: "#176b80", tinta: "#ffffff", apoyo: "#69e5eb" },
        { fondo: "#b2defb", tinta: "#176b80", apoyo: "#ffffff" },
        { fondo: "#69e5eb", tinta: "#000000", apoyo: "#ffffff" },
        { fondo: "#000000", tinta: "#69e5eb", apoyo: "#176b80" },
      ],
    },
    textoBocetos: "Dos momentos del dibujo: la exploración con la que se probó la forma y la línea final que explica la mesa en su manual.",
    bocetos: [
      { src: "/assets/proyectos/luxa/04-boceto-fondo-oscuro.webp", alt: "Boceto de Luxa de perfil sobre fondo oscuro", titulo: "Exploración", propuesta: "Una primera propuesta con ruedas y el portátil inclinado. La mesa construida dejó las ruedas y ganó una base fija.", proporcion: 0.78 },
      { src: "/assets/proyectos/luxa/real/boceto-manual.png", alt: "Dibujo de línea de la mesa Luxa para el manual de uso", titulo: "Dibujo del manual", propuesta: "En pocos trazos quedan el tablero, la estructura y el cajón. Es la imagen que acompaña el manual de uso y la caja.", proporcion: 0.78 },
    ],
    manual: [
      { titulo: "Revisa las piezas", texto: "Tablero, base, dos parales, marco, cajón con sus soportes, topes de caucho y tornillos.", separada: true, ocultas: ["computador"], vista: [0.6, 0.35] },
      { titulo: "Arma la estructura", texto: "Une los dos parales a la base, en esquinas opuestas.", ocultas: ["computador", "tablero", "canto", "marco", "cajon"], vista: [0.6, 0.35] },
      { titulo: "Fija el marco", texto: "Asienta el marco sobre los parales y asegura con los tornillos.", ocultas: ["computador", "tablero", "canto", "cajon"], vista: [0.5, 0.45] },
      { titulo: "Pon el tablero", texto: "Coloca los topes de caucho entre la madera y el metal, y atornilla el tablero al marco.", ocultas: ["computador", "cajon"], vista: [0.5, 0.65] },
      { titulo: "Cuelga el cajón", texto: "Fija el cajón bajo el frente con sus soportes metálicos.", ocultas: ["computador"], vista: [0.25, 0.2] },
      { titulo: "Úsala", texto: "Pon el computador centrado sobre el tablero y guarda en el cajón tus objetos pequeños.", ocultas: [], vista: [0.7, 0.4] },
    ],
    reto: "Crear una pieza práctica, fácil de ensamblar y ergonómica, que aproveche espacios reducidos sin renunciar a una identidad formal propia. Pensada para quien trabaja desde casa o busca una mesa auxiliar funcional y elegante.",
    proceso: [
      "Investigación de usuario y de referentes estilísticos: Art Déco, Art Nouveau y minimalismo.",
      "Bocetos preliminares para probar distintas configuraciones estructurales y estilísticas.",
      "Comparación de sistemas de fijación y ensamblaje para ganar estabilidad y durabilidad.",
      "Selección de materiales por resistencia, impacto ambiental y disponibilidad en el mercado.",
      "Modelado 3D con medidas exactas y texturas para evaluar la apariencia final.",
      "Render de producto para la presentación de entrega.",
      "Construcción de la mesa, con su empaque y manual de uso.",
    ],
    clavesTitulo: "Ficha técnica",
    planos: {
      completo: "/assets/proyectos/luxa/planos.jpg",
      vistas: [
        { rotulo: "Frontal", src: "/assets/proyectos/luxa/planos/frontal.png", alt: "Vista frontal de la estructura con el cajón" },
        { rotulo: "Lateral", src: "/assets/proyectos/luxa/planos/lateral.png", alt: "Vista lateral de la estructura con el cajón" },
        { rotulo: "Superior", src: "/assets/proyectos/luxa/planos/superior.png", alt: "Vista superior de la base y el marco" },
        { rotulo: "Isométrica", src: "/assets/proyectos/luxa/planos/isometrica.png", alt: "Vista isométrica de la estructura" },
      ],
      medidas: [
        { rotulo: "Ancho", valor: "56 cm" },
        { rotulo: "Fondo", valor: "40 cm" },
        { rotulo: "Alto", valor: "65 cm" },
      ],
    },
    claves: [
      { titulo: "Tablero", texto: "Madera aglomerada con contorno ondulado y canto dorado." },
      { titulo: "Estructura", texto: "Tubo de ¾″ en acero de agua negra calibre 16, pintado de negro." },
      { titulo: "Cajón", texto: "Compartimento abierto que cuelga bajo el tablero, para objetos personales." },
      { titulo: "Ensamblaje", texto: "Tornillos estándar, soportes metálicos para el cajón y refuerzo con pegante." },
      { titulo: "Empaque", texto: "La mesa viaja desarmada en una caja plana, con manual de uso." },
    ],
    resultado: "Una mesa auxiliar estable y visualmente ligera, con un compartimento colgante para objetos personales y un ensamblaje sencillo. El proyecto se alinea con los ODS 12 (producción y consumo responsables) y 13 (acción por el clima).",
    imagenes: [
      { src: "/assets/proyectos/luxa/real/portada-render.png", alt: "Render de la mesa auxiliar Luxa, con tablero de madera, cajón colgante y base de tubo negro" },
    ],
    textoPiezas: { titulo: "La mesa construida", descripcion: "Luxa se fabricó a escala real y se entregó con su empaque y su manual de uso, firmados por Guainía." },
    piezas: [
      { src: "/assets/proyectos/luxa/real/frente.jpg", alt: "La mesa Luxa de frente, con el cajón colgante", titulo: "La mesa terminada", propuesta: "Tablero de contorno ondulado con canto dorado, cajón centrado bajo el frente y base de tubo negro.", proporcion: 0.956 },
      { src: "/assets/proyectos/luxa/real/empaque.jpg", alt: "La mesa armada junto a su caja abierta", titulo: "El empaque", propuesta: "La mesa viaja desarmada en una caja plana, fácil de cargar y de guardar.", proporcion: 1.410 },
      { src: "/assets/proyectos/luxa/real/caja-manual.jpg", alt: "La mesa con el manual de uso y la caja plana de Guainía Home", titulo: "La entrega completa", propuesta: "Mesa, manual de uso y caja marcada como Guainía Home, con el dibujo de la pieza en la etiqueta.", proporcion: 1.263 },
    ],
    videos: [
      { titulo: "La mesa terminada", src: "/assets/proyectos/luxa/real/mesa.mp4", portada: "/assets/proyectos/luxa/real/mesa.jpg", alt: "Recorrido alrededor de la mesa Luxa construida" },
      { titulo: "El ensamblaje", src: "/assets/proyectos/luxa/real/armado.mp4", portada: "/assets/proyectos/luxa/real/armado.jpg", alt: "Armado de la mesa Luxa" },
      { titulo: "El empaque", src: "/assets/proyectos/luxa/real/empaque.mp4", portada: "/assets/proyectos/luxa/real/empaque-video.jpg", alt: "La caja de Luxa con las piezas desarmadas" },
    ],
    portadaAlLado: true,
    portadaCompleta: true,
    sinCreditos: true,
    escenario: "#e8dcc8",
    tarjetaContenida: true,
    imagenPortada: { src: "/assets/proyectos/luxa/real/portada-render.png", alt: "Render de la mesa auxiliar Luxa, con tablero de madera, cajón colgante y base de tubo negro" },
    medidasPortada: [1334, 1636],
    origen: "Proyecto individual de Yuliana Salazar; las fotos, los videos, los renders y la ficha técnica son material de entrega propio.",
  },
  {
    slug: "lumina",
    nombre: "Lumina",
    resumenCorto: "Luminaria de escritorio plegable para estudiantes universitarios, pensada para el portafolio de IKEA.",
    categoria: "Producto",
    curso: "Práctica Proyectual I y II, Universidad Nacional de Colombia",
    anio: "2024-1",
    asomo: "/assets/proyectos/lumina/prototipo/uso-noche.jpg",
    equipo: ["Lashmi Sheccid Bedoya Corredor", "Yuliana Salazar", "Diana Muñoz", "Catalina Sánchez"],
    rolDeYuliana: "Bocetación y renders de propuestas propias; desarrollo en equipo de la propuesta final",
    contexto: "La oficina de diseño Spectro —de “espectro luminoso”— desarrolló una propuesta conceptual de luminaria de escritorio portátil con las condiciones para entrar al portafolio de IKEA en Colombia. El usuario de partida: estudiantes universitarios en Bogotá, representados por Laura, estudiante de arquitectura de 25 años.",
    reto: "Mejorar las largas sesiones de estudio: reducir la fatiga visual con luz regulable, poder llevarse a distintos lugares y ordenarse en el escritorio sin generar ruido visual.",
    proceso: [
      "Identidad de la oficina Spectro: símbolo a partir de figuras geométricas y paleta propia.",
      "Vigilancia comercial y social, normativa (RETILAP), mapa de empatía y perfil de usuario.",
      "Prueba de concepto con encuesta: el 90 % consideró importante que la lámpara sea portátil.",
      "Bocetación individual y modelado 3D de las propuestas de cada integrante.",
      "Matriz de selección y nuevas alternativas a partir de las dos propuestas mejor puntuadas.",
      "Propuesta final: forma triangular, brazo ajustable en altura y ángulo, renders y video.",
      "Comprobaciones funcionales y dimensionales, y un prototipo impreso en 3D con su circuito.",
    ],
    clavesTitulo: "Cómo funciona",
    claves: [
      { titulo: "Se pliega", texto: "El cabezal triangular baja sobre la base y la lámpara queda como un volumen compacto." },
      { titulo: "Se orienta", texto: "Brazo extensible en altura y cabezal de ángulo graduable para dirigir la luz." },
      { titulo: "Dos luces en una", texto: "Luz focalizada para estudiar y paredes translúcidas en la base para luz ambiental." },
      { titulo: "Conectada", texto: "La luz se controla desde la aplicación Smart Home de IKEA." },
    ],
    modelo: "lumina",
    identidad: {
      marca: {
        titulo: "El logo de Lumina",
        texto: "El nombre termina en la propia lámpara: la base triangular encendida hace de letra A.",
        imagen: { src: "/assets/proyectos/lumina/identidad/lumina.png", alt: "Logo de Lumina Studio: el nombre en azul, con la lámpara triangular en lugar de la letra A" },
      },
      titulo: "Spectro, la oficina",
      logos: [
        { rotulo: "Símbolo y logotipo, hechos a partir de figuras geométricas", imagen: { src: "/assets/proyectos/lumina/identidad/spectro.png", alt: "Logo de Spectro: anillo en degradado de coral a azul sobre el nombre" }, entero: true },
        { rotulo: "Versión en escala de grises", imagen: { src: "/assets/proyectos/lumina/identidad/spectro-gris.png", alt: "Logo de Spectro en escala de grises" }, entero: true },
      ],
      paleta: ["#4a7286", "#fe5251", "#fe8350", "#92ddea", "#1a2636"],
    },
    usuario: {
      nombre: "Laura Gómez",
      foto: { src: "/assets/proyectos/lumina/identidad/laura.jpg", alt: "Retrato de referencia de Laura, estudiante, dibujando planos en su escritorio" },
      datos: ["25 años", "Estudia arquitectura", "Bogotá, localidad de Kennedy", "Vive con sus padres"],
      descripcion: "Estudiante universitaria que pasa largas horas dibujando y frente al computador, y necesita adaptar su escritorio sin llenarlo de cosas.",
      rasgos: [
        { titulo: "Siente", lista: ["Fatiga visual con luz muy directa", "Sueño cuando la luz es muy baja", "Que necesita concentrarse mejor"] },
        { titulo: "Le incomoda", lista: ["El ruido visual en el escritorio", "Un espacio mal iluminado"] },
        { titulo: "Busca", lista: ["Una luz regulable y de bajo consumo", "Algo duradero, accesible y fácil de usar"] },
      ],
    },
    textoBocetos: "Mis propuestas individuales: de las primeras líneas a tinta a las versiones a color que llevé a la selección del equipo.",
    bocetos: [
      { src: "/assets/proyectos/lumina/bocetos/trazos-1.jpg", alt: "Bocetos a tinta de lámparas con brazo curvo y quebrado", titulo: "Primeras líneas", propuesta: "Brazos curvos y quebrados para explorar cómo dirigir la luz.", proporcion: 0.713 },
      { src: "/assets/proyectos/lumina/bocetos/trazos-2.jpg", alt: "Bocetos a tinta de una lámpara con brazo triangulado", titulo: "Mecanismos", propuesta: "Un brazo triangulado y un cuerpo que se parte para guardarse.", proporcion: 0.714 },
      { src: "/assets/proyectos/lumina/bocetos/color-1.jpg", alt: "Boceto a color de una lámpara articulada con pantalla esférica", titulo: "Pantalla esférica", propuesta: "Brazo articulado y una pantalla que gira dentro de un aro.", proporcion: 0.725 },
      { src: "/assets/proyectos/lumina/bocetos/color-2.jpg", alt: "Boceto a color de una lámpara de brazo en forma de triángulo", titulo: "Brazo geométrico", propuesta: "Tramos articulados que forman un triángulo y sostienen la luz.", proporcion: 0.775 },
      { src: "/assets/proyectos/lumina/10-bocetos-funcionamiento.jpg", alt: "Bocetos anotados: graduación del ángulo, extensión del brazo y sistema de guardado", titulo: "Propuesta final del equipo", propuesta: "El cabezal que gradúa el ángulo, el brazo que cambia de altura y la lámpara guardada en su base.", panorama: true, proporcion: 1552 / 601 },
    ],
    planos: {
      titulo: "Ficha técnica",
      completo: "/assets/proyectos/lumina/manual/p003.jpg",
      enlace: "Ver los parámetros del manual",
      vistas: [
        { rotulo: "Reloj", src: "/assets/proyectos/lumina/plano/reloj.png", alt: "Una mano ajusta la hora en el reloj de la base" },
        { rotulo: "Despiece", src: "/assets/proyectos/lumina/plano/despiece.png", alt: "Despiece numerado de Lumina" },
        { rotulo: "Abierta", src: "/assets/proyectos/lumina/plano/abierta.png", alt: "Lumina abierta, con la tapa elevada sobre la base" },
        { rotulo: "Cómo se abre", src: "/assets/proyectos/lumina/plano/pliegue.png", alt: "Una mano levanta la tapa para extender el brazo" },
      ],
      medidas: [
        { rotulo: "Abierta", valor: "30 cm" },
        { rotulo: "Cerrada", valor: "10 cm" },
        { rotulo: "Peso", valor: "300 g" },
      ],
      claves: [
        { titulo: "Cuerpo", texto: "Polipropileno copolímero de bloque (PPB)." },
        { titulo: "Luz", texto: "LED 5050 blanco de 10 W, regulable entre 100 y 600 lúmenes." },
        { titulo: "Energía", texto: "Batería de iones de litio, con carga USB-C." },
        { titulo: "Brazo", texto: "Telescópico, con 90° de rotación." },
        { titulo: "Reloj", texto: "Pantalla digital en formato de 24 horas, integrada en la base." },
      ],
    },
    folleto: { titulo: "Manual de uso", nombre: "Manual de uso de Lumina", carpeta: "/assets/proyectos/lumina/manual", paginas: 5, proporcion: 0.431 },
    textoPiezas: { titulo: "El prototipo", descripcion: "Lo construimos y lo probamos: comprobaciones en cartón y en protoboard, piezas impresas en 3D y el circuito dentro de la base." },
    piezas: [
      { src: "/assets/proyectos/lumina/prototipo/carton.jpg", alt: "El primer modelo para revisar forma y medidas.", titulo: "Maqueta de cartón", propuesta: "El primer modelo para revisar forma y medidas.", proporcion: 1.002 },
      { src: "/assets/proyectos/lumina/prototipo/leds.jpg", alt: "Prueba de LEDs: la luz era muy baja y se cambiaron.", titulo: "Primer circuito", propuesta: "Prueba de LEDs: la luz era muy baja y se cambiaron.", proporcion: 1.009 },
      { src: "/assets/proyectos/lumina/prototipo/pivote.jpg", alt: "La pieza que permite graduar el cabezal.", titulo: "Pivote impreso", propuesta: "La pieza que permite graduar el cabezal.", proporcion: 1.031 },
      { src: "/assets/proyectos/lumina/prototipo/brazo.jpg", alt: "El brazo de aluminio ensamblado con las piezas impresas.", titulo: "Brazo telescópico", propuesta: "El brazo de aluminio ensamblado con las piezas impresas.", proporcion: 0.645 },
      { src: "/assets/proyectos/lumina/prototipo/impresion.jpg", alt: "La base triangular saliendo de la impresora 3D.", titulo: "Base en impresión", propuesta: "La base triangular saliendo de la impresora 3D.", proporcion: 1.04 },
      { src: "/assets/proyectos/lumina/prototipo/circuito.jpg", alt: "LEDs, batería y cableado dentro del cabezal.", titulo: "Circuito en la tapa", propuesta: "LEDs, batería y cableado dentro del cabezal.", proporcion: 0.858 },
      { src: "/assets/proyectos/lumina/prototipo/uso-cabezal.jpg", alt: "El cabezal se mueve con una mano.", titulo: "Se orienta", propuesta: "El cabezal se mueve con una mano.", proporcion: 0.751 },
      { src: "/assets/proyectos/lumina/prototipo/uso-noche.jpg", alt: "La luz de estudio sobre el teclado y la base encendida.", titulo: "De noche", propuesta: "La luz de estudio sobre el teclado y la base encendida.", proporcion: 0.894 },
      { src: "/assets/proyectos/lumina/prototipo/uso-ajuste.jpg", alt: "Prueba de uso en una sala de estudio.", titulo: "En el escritorio", propuesta: "Prueba de uso en una sala de estudio.", proporcion: 0.75 },
      { src: "/assets/proyectos/lumina/prototipo/resultado.png", alt: "Extendido, de frente y de lado, con el reloj en la base.", titulo: "El prototipo terminado", propuesta: "Extendido, de frente y de lado, con el reloj en la base.", proporcion: 2.619, panorama: true },
    ],
    resultado: "Una luminaria de base triangular que cambia según el momento: abierta, da una luz focalizada y orientable; guardada, ilumina el espacio a través de sus paredes y ocupa mucho menos en el escritorio o en la maleta.",
    imagenes: [
      { src: "/assets/proyectos/lumina/renders/plegada.jpg", alt: "Render de Lumina plegada, con las paredes de la base encendidas", llenar: true },
      { src: "/assets/proyectos/lumina/renders/extendida.jpg", alt: "Render de Lumina con el brazo extendido y el cabezal encendido", llenar: true },
      { src: "/assets/proyectos/lumina/renders/escritorio-plegada.jpg", alt: "Render de Lumina plegada junto a un computador, de noche", llenar: true },
      { src: "/assets/proyectos/lumina/renders/escritorio-extendida.jpg", alt: "Render de Lumina extendida en un escritorio de estudio", llenar: true },
    ],
    imagenPortada: { src: "/assets/proyectos/lumina/renders/lampara-portada.png", alt: "La luminaria Lumina con el brazo extendido y la base encendida" },
    medidasPortada: [1213, 1636],
    portadaAlLado: true,
    portadaCompleta: true,
    escenario: "#d9deec",
    tarjetaContenida: true,
    origen: "Renders, bocetos, dibujos técnicos y fotos del prototipo tomados de la bitácora, la entrega de la fase III y el manual de uso del equipo. El retrato de Laura es una imagen de referencia para el perfil de usuario.",
  },
];

// PENDIENTE: Avanti (servicio de movilidad), Sabaneando (plan turístico) y
// SynttCBE (proyecto con Ingeniería/hospital) quedan fuera del grid principal
// por falta de material visual propio verificable en Recursos/ — son solo
// documentos de texto académico. Se pueden sumar más adelante si Yuliana
// aporta fotos, renders o mockups nuevos de esos proyectos.
