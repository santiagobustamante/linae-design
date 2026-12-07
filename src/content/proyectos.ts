// Fichas de proyecto.
// Todo el texto y las imágenes salen de los documentos originales de cada
// proyecto en Recursos/ — se excluyó todo lo que era referente, moodboard o
// fotografía de terceros, para no mostrar como propio el trabajo de otra
// persona o marca. Ver la nota "origen" de cada ficha.

export type Imagen = {
  src: string;
  alt: string;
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

export type Proyecto = {
  slug: string;
  nombre: string;
  resumenCorto: string;
  categoria: "Branding" | "Producto" | "Investigación";
  curso: string;
  anio: string;
  equipo: string[];
  rolDeYuliana: string;
  contexto: string;
  reto: string;
  proceso: string[];
  clavesTitulo: string;
  claves: { titulo: string; texto: string }[];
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
  /** Mockups conceptuales de la marca aplicada (solo proyectos de identidad). */
  aplicaciones?: Imagen[];
  origen: string; // nota de transparencia sobre qué es autoría verificada
};

export const proyectos: Proyecto[] = [
  {
    slug: "el-cometa",
    nombre: "El Cometa",
    resumenCorto: "Rebranding de una panadería y bizcochería bogotana fundada en 1948.",
    categoria: "Branding",
    curso: "Observatorio de Diseño II — Experiencia de Marca, Universidad Nacional de Colombia",
    anio: "2025-1",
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
      { titulo: "Atraer", texto: "Vitrinas efímeras por temporada, cabina de fotos, foodtruck y puntos de venta cerca de universidades." },
      { titulo: "Mantener", texto: "Cup sleeves con frases coleccionables, tarjeta de puntos, vajilla de marca y rediseño interior." },
      { titulo: "Concluir", texto: "Display de menús, pedidos por WhatsApp, empaques para llevar y productos reutilizables." },
      { titulo: "Extender", texto: "“TardeCITA de onces”, souvenirs, talleres en el punto de venta y alianzas para eventos." },
    ],
    resultado: "Una identidad con un logotipo nuevo en el que la estrella traza su estela como un cometa, una paleta de seis colores y un sistema de experiencia que lleva la marca a la vajilla, los uniformes, los empaques, el local y las redes. La propuesta se presenta junto al logo original para mostrar la evolución sin borrar la historia.",
    imagenes: [
      { src: "/assets/proyectos/cometa/01-portada-logotipo.png", alt: "Logotipo nuevo de El Cometa junto al logo histórico de la panadería desde 1948", panorama: true, proporcion: 16 / 9 },
      { src: "/assets/proyectos/cometa/02-isotipo.png", alt: "Isotipo del cometa, símbolo de la nueva identidad de marca" },
      { src: "/assets/proyectos/cometa/03-paleta-color.png", alt: "Paleta de color oficial de la marca El Cometa con códigos HEX y RGB", proporcion: 16 / 9 },
    ],
    imagenPortada: { src: "/assets/proyectos/cometa/02-isotipo.png", alt: "Isotipo del cometa, símbolo de la nueva identidad de marca" },
    medidasPortada: [2400, 1350],
    portadaCompleta: true,
    aplicaciones: [
      { src: "/assets/proyectos/cometa/app-vajilla.jpg", alt: "Mockup de pocillo, plato y cuchara con la identidad de El Cometa" },
      { src: "/assets/proyectos/cometa/app-uniformes.jpg", alt: "Mockup de camiseta y delantal de uniforme con la marca El Cometa" },
      { src: "/assets/proyectos/cometa/app-interior.jpg", alt: "Visualización del interior del punto de venta con la nueva identidad" },
      { src: "/assets/proyectos/cometa/app-souvenirs.jpg", alt: "Mockup de souvenirs: tazas, termos, pines y parches de El Cometa" },
    ],
    origen: "Logotipo, isotipo, paleta y mockups de aplicación: material de la cartilla del equipo (los mockups son visualizaciones conceptuales, no piezas producidas). Se dejó fuera la lámina con la misión y la visión del negocio.",
  },
  {
    slug: "bogotana-records",
    nombre: "Bogotana Records",
    resumenCorto: "Sistema de identidad para un sello discográfico experimental bogotano.",
    categoria: "Branding",
    curso: "Observatorio de Diseño II — Experiencia de Marca, Universidad Nacional de Colombia",
    anio: "2025-1",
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
      { titulo: "Atraer", texto: "Puestas sonoras nómadas en la calle, mosaicos con QR que esconden grabaciones y una serie audiovisual." },
      { titulo: "Mantener", texto: "Estudio móvil, Pabellón Multisentir, pasaporte coleccionable y prendas para artistas del sello." },
      { titulo: "Concluir", texto: "Postales con audio oculto, disco intervenido por la comunidad y ediciones análogas conmemorativas." },
      { titulo: "Extender", texto: "Módulo de intercambio sonoro, exposición inmersiva, “Bogotana en Frecuencia” y desfile performático." },
    ],
    resultado: "Una identidad completa —logo, color y tipografía— y un ecosistema de experiencias que sostiene la marca en la calle, en vivo, en redes y en objetos coleccionables.",
    imagenes: [
      { src: "/assets/proyectos/bogotana/01-logo.png", alt: "Isotipo circular 'Experimental Bogotana Records' y explicación del diagrama DEM", proporcion: 1 },
      { src: "/assets/proyectos/bogotana/02-diagrama-dem.png", alt: "Diagrama DEM en forma de radar de 13 ejes para Bogotana Records", proporcion: 1 },
      { src: "/assets/proyectos/bogotana/03-paleta-color.png", alt: "Paleta de color de Bogotana Records con 6 tonos y sus códigos HEX", proporcion: 1 },
      { src: "/assets/proyectos/bogotana/04-tipografia.png", alt: "Sistema tipográfico de Bogotana Records: Cleancut, Horizon e Inter", proporcion: 1 },
      { src: "/assets/proyectos/bogotana/05-aplicacion-vinilo.png", alt: "Mockup de portada de vinilo aplicando el patrón tipográfico de la marca", proporcion: 1 },
    ],
    imagenPortada: { src: "/assets/proyectos/bogotana/06-portada-vinilo.png", alt: "Mockup de portada de vinilo aplicando el patrón tipográfico de la marca" },
    medidasPortada: [1472, 944],
    portadaCompleta: true,
    aplicaciones: [
      { src: "/assets/proyectos/bogotana/app-mosaico.jpg", alt: "Visualización de 'Descubre lo oculto': mosaico urbano con espectrograma y código QR" },
      { src: "/assets/proyectos/bogotana/app-chaqueta.jpg", alt: "Mockup de chaqueta numerada para artistas de Bogotana Records" },
      { src: "/assets/proyectos/bogotana/app-postales.jpg", alt: "Mockup de postales coleccionables de Bogotana Records" },
      { src: "/assets/proyectos/bogotana/app-edicion-analoga.jpg", alt: "Mockup de edición análoga conmemorativa con cassette y piezas sonoras" },
    ],
    origen: "Logo, diagrama DEM, paleta, tipografía y mockups: material de la sección de identidad y línea de experiencia del equipo (los mockups de aplicación son visualizaciones conceptuales). Se excluyó la sección de moodboard y referentes por ser fotografías de terceros.",
  },
  {
    slug: "luxa",
    nombre: "Luxa",
    resumenCorto: "Mesa auxiliar para computador portátil, entre el Art Déco y el minimalismo.",
    categoria: "Producto",
    curso: "Práctica Proyectual VI, Universidad Nacional de Colombia",
    anio: "2024",
    equipo: [
      "Yuliana Salazar",
    ],
    rolDeYuliana: "Diseño individual del producto",
    contexto: "Con el auge del teletrabajo y los espacios multifuncionales, Luxa nace como una mesa auxiliar de sala diseñada específicamente para usar el computador. Cruza la geometría del Art Déco y las líneas fluidas del Art Nouveau en un cuerpo minimalista y compacto.",
    reto: "Crear una pieza práctica, fácil de ensamblar y ergonómica, que aproveche espacios reducidos sin renunciar a una identidad formal propia. Pensada para quien trabaja desde casa o busca una mesa auxiliar funcional y elegante.",
    proceso: [
      "Investigación de usuario y de referentes estilísticos: Art Déco, Art Nouveau y minimalismo.",
      "Bocetos preliminares para probar distintas configuraciones estructurales y estilísticas.",
      "Comparación de sistemas de fijación y ensamblaje para ganar estabilidad y durabilidad.",
      "Selección de materiales por resistencia, impacto ambiental y disponibilidad en el mercado.",
      "Modelado 3D con medidas exactas y texturas para evaluar la apariencia final.",
      "Render de producto para la presentación de entrega.",
    ],
    clavesTitulo: "Ficha técnica",
    claves: [
      { titulo: "Tablero", texto: "Madera aglomerada de 56 × 40 cm como superficie principal." },
      { titulo: "Estructura", texto: "Tubo de ¾″ en acero de agua negra calibre 16." },
      { titulo: "Ensamblaje", texto: "Tornillos estándar, soportes en L de acero inoxidable para el cajón y refuerzo con pegante." },
      { titulo: "Detalles", texto: "Topes de caucho entre la madera y el metal para evitar el desgaste." },
    ],
    resultado: "Una mesa auxiliar estable y visualmente ligera, con un compartimento colgante para objetos personales y un ensamblaje sencillo. El proyecto se alinea con los ODS 12 (producción y consumo responsables) y 13 (acción por el clima).",
    imagenes: [
      { src: "/assets/proyectos/luxa/03-detalle.jpeg", alt: "Render final de la mesa auxiliar Luxa con laptop, base metálica y compartimento colgante" },
      { src: "/assets/proyectos/luxa/01-producto-foto.jpg", alt: "Boceto digital de Luxa sobre fondo oscuro", llenar: true },
      { src: "/assets/proyectos/luxa/02-render-entrega.png", alt: "Render de líneas de entrega final de Luxa", fondo: "#1e222b" },
      { src: "/assets/proyectos/luxa/04-boceto-fondo-oscuro.webp", alt: "Boceto de Luxa de perfil sobre fondo oscuro" },
      { src: "/assets/proyectos/luxa/05-resultado-fondo-oscuro.webp", alt: "Render final de Luxa de perfil sobre fondo oscuro" },
    ],
    medidasPortada: [711, 1024],
    // La mesa está en la mitad de abajo del archivo: centrado se cortaba la base.
    posicionPortada: "50% 70%",
    proporcionHero: 0.9,
    origen: "Proyecto individual de Yuliana Salazar; las imágenes y la ficha técnica son material de entrega propio.",
  },
  {
    slug: "lumina",
    nombre: "Lumina — Oficina Spectro",
    resumenCorto: "Luminaria de escritorio plegable para estudiantes universitarios, pensada para el portafolio de IKEA.",
    categoria: "Producto",
    curso: "Práctica Proyectual I, Universidad Nacional de Colombia",
    anio: "2024",
    equipo: [
      "Lashmi Sheccid Bedoya Corredor",
      "Paula Andrea Cuchimaque Lugo",
      "Sebastián Velásquez",
      "Yuliana Salazar",
    ],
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
    ],
    clavesTitulo: "Cómo funciona",
    claves: [
      { titulo: "Se pliega", texto: "El cabezal triangular baja sobre la base y la lámpara queda como un volumen compacto." },
      { titulo: "Se orienta", texto: "Brazo extensible en altura y cabezal de ángulo graduable para dirigir la luz." },
      { titulo: "Dos luces en una", texto: "Luz focalizada para estudiar y paredes translúcidas en la base para luz ambiental." },
      { titulo: "Conectada", texto: "La luz se controla desde la aplicación Smart Home de IKEA." },
    ],
    resultado: "Una luminaria de base triangular que cambia según el momento: abierta, da una luz focalizada y orientable; guardada, ilumina el espacio a través de sus paredes y ocupa mucho menos en el escritorio o en la maleta.",
    imagenes: [
      { src: "/assets/proyectos/lumina/06-render-plegada.jpg", alt: "Render de la luminaria plegada, con las paredes de la base encendidas", llenar: true },
      { src: "/assets/proyectos/lumina/07-render-frontal.jpg", alt: "Render frontal de la luminaria con el brazo extendido y el cabezal encendido", llenar: true },
      { src: "/assets/proyectos/lumina/08-en-uso-plegada.jpg", alt: "Render de la luminaria plegada junto a un computador en un escritorio de noche", llenar: true },
      { src: "/assets/proyectos/lumina/09-en-uso-extendida.jpg", alt: "Render de la luminaria extendida en un escritorio de estudio", llenar: true },
      { src: "/assets/proyectos/lumina/10-bocetos-funcionamiento.jpg", alt: "Bocetos anotados: graduación del ángulo, extensión del brazo y sistema de guardado", panorama: true, proporcion: 1552 / 601 },
    ],
    imagenPortada: { src: "/assets/proyectos/lumina/05-render-final.jpg", alt: "Render final de la luminaria de escritorio Lumina: base triangular iluminada y brazo extendido" },
    medidasPortada: [1060, 796],
    portadaCompleta: true,
    origen: "Renders y bocetos de funcionamiento de la bitácora final del equipo. Se excluyeron las imágenes de exploración generadas con IA, las fotografías de referencia y las láminas de bocetación fotografiada.",
  },
  {
    slug: "oasis",
    nombre: "Oasis",
    resumenCorto: "Matera-fuente modular en cerámica para suculentas, inspirada en Caño Cristales.",
    categoria: "Investigación",
    curso: "Laboratorio de Diseño 3, Universidad Nacional de Colombia",
    anio: "2023",
    equipo: [
      "Daniel Vargas",
      "Yuliana Salazar",
      "Mateo Méndez",
      "David Parra",
      "Cristian Rodríguez",
      "Daniel Ávila",
    ],
    rolDeYuliana: "Investigación y desarrollo conceptual (equipo de 6)",
    contexto: "Un proyecto con el Meta como contexto, el agua como tema y la cerámica como material. El referente es Caño Cristales, el río de los cinco colores: una maravilla natural que guarda un pasado marcado por el conflicto armado.",
    reto: "Llevar la esencia del río a un objeto para el hogar: hablar de la belleza en medio del conflicto e invitar a cuidar una planta mientras se observa —y se escucha— el recorrido del agua.",
    proceso: [
      "Investigación del Meta: usos del agua, cosmovisión indígena y problemáticas del territorio.",
      "Mapa de signos y no negociables: Macarenia clavigera, recorrido, moyas (vórtices) y fluidez.",
      "Narrativa del proyecto: belleza en medio del conflicto, conmemoración y memoria.",
      "Exploración formal con bocetos a mano y modelos en arcilla.",
      "Unificación en equipo: niveles, piezas independientes, textura irregular y sistema de riego.",
      "Prototipos en arcilla, planimetría de la pieza final y exposición.",
    ],
    clavesTitulo: "Cómo funciona",
    claves: [
      { titulo: "Cascada", texto: "Una bomba lleva el agua por un ducto interno hasta la moya más alta, y desde allí baja de nivel en nivel." },
      { titulo: "Modular", texto: "La curvatura y la gradación de las piezas permiten varias disposiciones: ciclo independiente o flujo compartido." },
      { titulo: "Riego", texto: "Pensada para suculentas del género Echeveria, con riego directo o por capilaridad para no inundarlas." },
      { titulo: "Kintsugi", texto: "El acabado propuesto remienda con líneas doradas: un lugar fracturado por la violencia que se cura." },
    ],
    resultado: "Una matera-fuente que convierte el cuidado de una planta en un ritual: el agua recorre las moyas como en el río y su goteo genera un sonido sutil que invita a observar en silencio. Se presentó con prototipos en arcilla, planos y la visualización del acabado en kintsugi.",
    imagenes: [
      // En el orden del proceso: bocetos, modelos en arcilla y planos.
      { src: "/assets/proyectos/oasis/07-boceto-modulos.jpg", alt: "Boceto a color de módulos curvos encadenados con cavidades para plantas" },
      { src: "/assets/proyectos/oasis/08-boceto-niveles.jpg", alt: "Boceto de una pieza por niveles con varias cavidades", llenar: true },
      { src: "/assets/proyectos/oasis/06-exploracion-arcilla.jpg", alt: "Modelos en arcilla de la exploración formal", llenar: true },
      { src: "/assets/proyectos/oasis/11-planimetria.jpg", alt: "Planimetría de la pieza final de Oasis con vistas y medidas" },
    ],
    imagenPortada: { src: "/assets/proyectos/oasis/10-portada-pieza.jpg", alt: "Pieza final de Oasis en terracota: cuencas en distintos niveles sobre una base circular" },
    medidasPortada: [1600, 1360],
    portadaCompleta: true,
    origen: "Fotografías de prototipos, bocetos y planos (elaborados por Mateo Méndez): material propio del equipo. Se excluyeron las fotografías de Caño Cristales, las capturas de video de terceros usadas como referencia y las fotografías de tableros y carteleras de exposición.",
  },
];

// PENDIENTE: Avanti (servicio de movilidad), Sabaneando (plan turístico) y
// SynttCBE (proyecto con Ingeniería/hospital) quedan fuera del grid principal
// por falta de material visual propio verificable en Recursos/ — son solo
// documentos de texto académico. Se pueden sumar más adelante si Yuliana
// aporta fotos, renders o mockups nuevos de esos proyectos.
