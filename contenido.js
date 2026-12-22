/* =========================================================
   TODOS los textos, links, fotos y videos del sitio están acá.

   - Cambiá solo lo que está entre comillas, a la derecha de los dos puntos.
   - Cuidado con las comas y las comillas: si falta una, el sitio avisa en pantalla.
   - Después de guardar, recargá la página con Ctrl + F5.
   - En LEEME.md está explicado cómo sumar fotos y videos.
   ========================================================= */
window.CONTENIDO = {
  cv: {
    archivo: "assets/cv.pdf",
    nombreAlDescargar: "CV-Maria-Eugenia-Leiva.pdf"
  },

  portada: {
    nombre: "María Eugenia",
    apellido: "Leiva",
    titulo: "Técnica Superior en Comunicación Social.",
    roles: ["Community Manager", "Fotógrafa", "Filmmaker."],
    texto: "Me especializo en comunicación digital, creación de contenidos y producción audiovisual para marcas, empresas e instituciones. Combino la creatividad, la estrategia y la comunicación para desarrollar contenidos con identidad propia.",
    lugar: "Concordia, Entre Ríos, Argentina.",
    // La foto del arco grande (vertical)
    foto: { src: "assets/img/eugenia.webp", alt: "Retrato de Eugenia Leiva" },
    // La franja que se mueve debajo de la portada
    cinta: ["Fotografía", "Filmmaking", "Community management", "Cobertura de eventos", "Reels", "Contenido para marcas"],
    // Las dos fotos chicas que acompañan a la del arco
    cuadros: [
      { src: "assets/img/trabajando-camara.webp", alt: "Eugenia sacando fotos en un local de zapatillas" },
      { src: "assets/img/trabajando-celular.webp", alt: "Eugenia filmando con el celular frente a un espejo" }
    ]
  },

  // Proyectos grandes: una pestaña cada uno.
  proyectos: [
    {
      id: "carnaval",
      corto: "Carnaval",
      nombre: "Carnaval de Concordia 2026",
      texto: "Cobertura audiovisual y fotográfica del Carnaval de Concordia para Cúpula Streaming, con registro de las distintas jornadas, entrevistas a protagonistas y producción de contenidos destinados a redes sociales.",
      ficha: [["Rol", "Fotógrafa y filmmaker."], ["Equipo", "Cúpula Streaming."], ["Año", "2026."], ["Tareas realizadas", "Producción, grabación y edición audiovisual."]],
      piezas: [
        { tipo: "video", src: "assets/trabajos/carnaval-1.mp4", poster: "assets/trabajos/carnaval-1.webp", duracion: "1:25", titulo: "A minutos de salir a la manga" },
        { tipo: "video", src: "assets/trabajos/carnaval-2.mp4", poster: "assets/trabajos/carnaval-2.webp", duracion: "1:34", titulo: "La preparación antes de desfilar" },
        { tipo: "video", src: "assets/trabajos/carnaval-3.mp4", poster: "assets/trabajos/carnaval-3.webp", duracion: "0:54", titulo: "La reina de la Citricultura en la primera noche" },
        { tipo: "video", src: "assets/trabajos/carnaval-4.mp4", poster: "assets/trabajos/carnaval-4.webp", duracion: "0:43", titulo: "El público en el corsódromo" }
      ]
    },
    {
      id: "ciclismo",
      corto: "Deporte",
      nombre: "Fotografía deportiva",
      texto: "Fotografía deportiva para dos equipos de ciclismo: entrenamientos, retratos y salidas en grupo.",
      ficha: [["Rol", "Fotógrafa."], ["Equipo", "Estudio Comunicacional R+L."], ["Año", "2026."]],
      // Cada fila es un renglón de la galería: las fotos quedan alineadas y sin recortes.
      grupos: [
        {
          nombre: "Palomo Team",
          filas: [
            [
              { tipo: "foto", src: "assets/trabajos/palomo-team-2.webp", ancho: 1067, alto: 1600, titulo: "Retrato de una ciclista en plena marcha" },
              { tipo: "foto", src: "assets/trabajos/palomo-team-1.webp", ancho: 1600, alto: 1067, titulo: "Palomo Team en fila por la curva del velódromo" },
              { tipo: "foto", src: "assets/trabajos/palomo-team-3.webp", ancho: 1067, alto: 1600, titulo: "Willy en la plaza" }
            ],
            [
              { tipo: "foto", src: "assets/trabajos/palomo-team-4.webp", ancho: 1067, alto: 1600, titulo: "Bajada en grupo por la barranca" },
              { tipo: "foto", src: "assets/trabajos/palomo-team-6.webp", ancho: 1600, alto: 1067, titulo: "El equipo completo en el velódromo" },
              { tipo: "foto", src: "assets/trabajos/palomo-team-5.webp", ancho: 1067, alto: 1600, titulo: "Detalle de zapatillas en carrera" }
            ]
          ]
        },
        {
          nombre: "Diego Ricagno Cycling",
          filas: [
            [
              { tipo: "foto", src: "assets/trabajos/diego-ricagno-1.webp", ancho: 1067, alto: 1600, titulo: "Ciclista de perfil contra el cielo" },
              { tipo: "foto", src: "assets/trabajos/diego-ricagno-2.webp", ancho: 1067, alto: 1600, titulo: "Salida en grupo bajo los árboles" },
              { tipo: "foto", src: "assets/trabajos/diego-ricagno-3.webp", ancho: 1067, alto: 1600, titulo: "Ciclista de frente en el camino" },
              { tipo: "foto", src: "assets/trabajos/diego-ricagno-4.webp", ancho: 1067, alto: 1600, titulo: "Ciclista de frente, a pleno sol" }
            ]
          ]
        }
      ]
    },
    {
      id: "lcf",
      corto: "Liga",
      nombre: "Liga Concordiense de Fútbol – Camino a los 100 años",
      texto: "Producción audiovisual de una serie de entrevistas y testimonios en el marco del centenario de la Liga Concordiense de Fútbol, recuperando historias, experiencias y recuerdos de sus protagonistas y poniendo en valor la identidad deportiva local.",
      ficha: [["Rol", "Filmmaker."], ["Equipo", "Estudio Comunicacional R+L."], ["Año", "2026."]],
      piezas: [
        { tipo: "video", src: "assets/trabajos/lcf-1.mp4", poster: "assets/trabajos/lcf-1.webp", duracion: "1:05", titulo: "Un árbitro y sus camisetas" },
        { tipo: "video", src: "assets/trabajos/lcf-2.mp4", poster: "assets/trabajos/lcf-2.webp", duracion: "0:34", titulo: "Hugo Costilla Pérez y Juventud Unida" },
        { tipo: "video", src: "assets/trabajos/lcf-3.mp4", poster: "assets/trabajos/lcf-3.webp", duracion: "0:51", titulo: "Sarmiento, lo más grande" }
      ]
    }
  ],

  // Cada marca tiene su propio enlace: la dirección de la página + #marca- + su "id".
  marcas: {
    nombre: "Creación de contenidos para marcas",
    texto: "Elegí una marca para ver todo el material producido.",
    clientes: [
      {
        id: "don-apple", nombre: "Don Apple", rubro: "Tecnología", con: "Punto PL",
        descripcion: "Producción de contenido audiovisual para redes sociales, orientado a la promoción de productos y la comunicación comercial.",
        tareas: "Elaboración de guiones, creación de reels, grabación y edición.",
        piezas: [
          { tipo: "video", src: "assets/trabajos/don-apple-1.mp4", poster: "assets/trabajos/don-apple-1.webp", duracion: "0:35", titulo: "Don Apple: ideas para regalar" },
          { tipo: "video", src: "assets/trabajos/don-apple-2.mp4", poster: "assets/trabajos/don-apple-2.webp", duracion: "1:04", titulo: "Don Apple: accesorios en promoción" },
          { tipo: "video", src: "assets/trabajos/don-apple-3.mp4", poster: "assets/trabajos/don-apple-3.webp", duracion: "0:46", titulo: "Don Apple: modelos de iPhone disponibles" }
        ]
      },
      {
        id: "lr-bikes", nombre: "LR Bikes", rubro: "Bicicletería", con: "Estudio Comunicacional R+L",
        descripcion: "Reels para redes sociales: el armado de una bicicleta paso a paso, promociones y campañas por el Día del Niño.",
        tareas: "Creación de reels, grabación y edición.",
        piezas: [
          { tipo: "video", src: "assets/trabajos/lr-bikes-1.mp4", poster: "assets/trabajos/lr-bikes-1.webp", duracion: "1:11", titulo: "LR Bikes: de la caja a la bici armada" },
          { tipo: "video", src: "assets/trabajos/lr-bikes-2.mp4", poster: "assets/trabajos/lr-bikes-2.webp", duracion: "0:13", titulo: "LR Bikes: regalo para el Día del Niño" },
          { tipo: "video", src: "assets/trabajos/lr-bikes-3.mp4", poster: "assets/trabajos/lr-bikes-3.webp", duracion: "0:19", titulo: "LR Bikes: seguridad y accesorios" },
          { tipo: "video", src: "assets/trabajos/lr-bikes-4.mp4", poster: "assets/trabajos/lr-bikes-4.webp", duracion: "0:10", titulo: "LR Bikes: opciones para chicos" }
        ]
      },
      {
        id: "pasta-rica", nombre: "Pasta Rica", rubro: "Pastas", con: "Estudio Comunicacional R+L",
        descripcion: "Reels breves y con humor para acercar la marca al público: un avión de papel que anuncia los ñoquis y un mensaje escondido en la caja.",
        tareas: "Creación de reels, grabación y edición.",
        piezas: [
          { tipo: "video", src: "assets/trabajos/pasta-rica-1.mp4", poster: "assets/trabajos/pasta-rica-1.webp", duracion: "0:10", titulo: "Pasta Rica: hoy se come ñoquis" },
          { tipo: "video", src: "assets/trabajos/pasta-rica-2.mp4", poster: "assets/trabajos/pasta-rica-2.webp", duracion: "0:07", titulo: "Pasta Rica: me debés unas pastas" }
        ]
      },
      {
        id: "campoy", nombre: "Campoy", rubro: "Carnicería", con: "Estudio Comunicacional R+L",
        descripcion: "Fotografía de producto y del local: elaborados, cortes y el trabajo detrás del mostrador.",
        tareas: "Producción fotográfica y edición.",
        piezas: [
          { tipo: "foto", src: "assets/trabajos/campoy-1.webp", ancho: 1067, alto: 1600, titulo: "Campoy: hamburguesas envasadas" },
          { tipo: "foto", src: "assets/trabajos/campoy-2.webp", ancho: 1067, alto: 1600, titulo: "Campoy: el mostrador" },
          { tipo: "foto", src: "assets/trabajos/campoy-3.webp", ancho: 1067, alto: 1600, titulo: "Campoy: corte en la sierra" },
          { tipo: "foto", src: "assets/trabajos/campoy-4.webp", ancho: 1067, alto: 1600, titulo: "Campoy: fotografía 4" },
          { tipo: "foto", src: "assets/trabajos/campoy-5.webp", ancho: 1067, alto: 1600, titulo: "Campoy: fotografía 5" },
          { tipo: "foto", src: "assets/trabajos/campoy-6.webp", ancho: 1067, alto: 1600, titulo: "Campoy: fotografía 6" }
        ]
      },
      {
        id: "cristaldo-salas", nombre: "Cristaldo & Salas", rubro: "Estudio de abogados", con: "Estudio Comunicacional R+L",
        descripcion: "Videos informativos en los que el estudio responde consultas frecuentes sobre salud, trabajo y ART en un lenguaje claro.",
        tareas: "Creación de reels, grabación y edición.",
        piezas: [
          { tipo: "video", src: "assets/trabajos/cristaldo-salas-1.mp4", poster: "assets/trabajos/cristaldo-salas-1.webp", duracion: "0:50", titulo: "Cristaldo & Salas: atención fuera de cartilla" },
          { tipo: "video", src: "assets/trabajos/cristaldo-salas-2.mp4", poster: "assets/trabajos/cristaldo-salas-2.webp", duracion: "1:03", titulo: "Cristaldo & Salas: demoras en los pagos" },
          { tipo: "video", src: "assets/trabajos/cristaldo-salas-3.mp4", poster: "assets/trabajos/cristaldo-salas-3.webp", duracion: "0:51", titulo: "Cristaldo & Salas: indemnización de la ART" }
        ]
      },
      {
        id: "estudio-mg", nombre: "MG", rubro: "Estudio contable", con: "Estudio Comunicacional R+L",
        descripcion: "Reel de presentación de los servicios del estudio, con textos en pantalla que explican cómo acompaña a sus clientes.",
        tareas: "Creación de reels, grabación y edición.",
        piezas: [
          { tipo: "video", src: "assets/trabajos/estudio-mg-1.mp4", poster: "assets/trabajos/estudio-mg-1.webp", duracion: "0:14", titulo: "Estudio contable MG: no cualquiera puede" }
        ]
      }
    ]
  },

  identidad: {
    titulo: "Programa Identidad",
    entidad: "Municipalidad de Concordia",
    texto: "Producción de contenidos audiovisuales orientados a la recuperación, difusión y puesta en valor del patrimonio histórico y cultural de la ciudad de Concordia.",
    anio: "2026",
    tareas: ["Investigación", "Elaboración de guiones", "Producción", "Grabación", "Edición audiovisual"],
    piezas: [
      { tipo: "video", src: "assets/trabajos/identidad-1.mp4", poster: "assets/trabajos/identidad-1.webp", duracion: "2:35", titulo: "Historia del Tiro Federal" },
      { tipo: "video", src: "assets/trabajos/identidad-2.mp4", poster: "assets/trabajos/identidad-2.webp", duracion: "2:24", titulo: "Historia de la Estación Concordia Central" },
      { tipo: "video", src: "assets/trabajos/identidad-3.mp4", poster: "assets/trabajos/identidad-3.webp", duracion: "2:23", titulo: "Edificios históricos de Concordia" }
    ]
  },

  sobreMi: {
    titulo: "Sobre mí",
    foto: { src: "assets/img/eugenia-2.webp", alt: "Eugenia Leiva apoyada en una pared, con camisa blanca y pantalón bordó" },
    nota: "Título en trámite",
    parrafos: [
      "Soy María Eugenia Leiva, Técnica Superior en Comunicación Social, con experiencia en comunicación digital, gestión de redes sociales, creación de contenidos y producción audiovisual.",
      "A lo largo de mi formación y trayectoria profesional, trabajé junto a marcas, empresas, comercios, instituciones y equipos de comunicación, participando en distintas etapas del proceso creativo: desde la planificación y el desarrollo de ideas hasta la producción, edición y difusión de contenidos.",
      "Me interesa la comunicación como herramienta para construir identidades, contar historias y generar conexiones. Disfruto de los desafíos creativos, el trabajo en equipo y el aprendizaje constante.",
      "Me considero una persona creativa, responsable, organizada y comprometida con cada proyecto que llevo adelante."
    ],
    listas: [
      { titulo: "Foto y video", items: ["Fotografía profesional y cobertura de eventos", "Filmación y producción audiovisual", "Edición de foto, audio y video", "Guiones audiovisuales"] },
      { titulo: "Comunicación y redes", items: ["Gestión de redes sociales", "Planificación de contenidos", "Comunicación institucional y digital", "Redacción periodística", "Diseño de piezas gráficas"] },
      { titulo: "Herramientas", items: ["Lightroom", "Canva y CapCut", "Microsoft Office", "Google Workspace", "Operación técnica de radio"] }
    ]
  },

  experiencia: {
    titulo: "Experiencia",
    trabajos: [
      {
        fecha: "Abril a octubre de 2026",
        lugar: "Estudio Comunicacional R+L",
        rol: "Fotógrafa y filmmaker",
        detalle: "Contenido fotográfico y audiovisual para marcas, comercios e instituciones, cobertura de eventos deportivos, y grabación y edición de videos para redes junto al equipo de comunicación."
      },
      {
        fecha: "Septiembre de 2025 a julio de 2026",
        lugar: "Punto PL, agencia de comunicación digital",
        rol: "Cofundadora, community manager, fotógrafa y filmmaker",
        detalle: "Gestión de redes y planificación de contenidos, reels y videos promocionales, cobertura de eventos, diseño de piezas gráficas, coordinación de producciones y trato directo con los clientes."
      },
      {
        fecha: "Febrero de 2026",
        lugar: "Cúpula Streaming",
        rol: "Filmmaker y fotógrafa",
        detalle: "Cobertura fotográfica y audiovisual del Carnaval de Concordia, coordinada con el equipo durante las jornadas del evento."
      },
      {
        fecha: "Diciembre de 2025",
        lugar: "Táctica Imagen y Diseño Publicitario, ZEP Group",
        rol: "Fotógrafa de eventos",
        detalle: "Cobertura fotográfica de recepciones y celebraciones de egresados, junto al equipo de fotografía y producción."
      }
    ],
    columnas: [
      {
        titulo: "Formación",
        items: [
          { fecha: "2024 a 2026", nombre: "Tecnicatura Superior en Comunicación Social", lugar: "Instituto de Profesorado Concordia (IPC). Graduada en noviembre de 2026, título en trámite." },
          { fecha: "2018 a 2023", nombre: "Bachiller en Ciencias Naturales", lugar: "Escuela Secundaria N.º 17 “Gral. M. M. de Güemes”." }
        ]
      },
      {
        titulo: "Prácticas profesionalizantes",
        items: [
          { fecha: "2026", nombre: "Programa Identidad", lugar: "Municipalidad de Concordia. Investigación, guion, grabación y edición de videos sobre el patrimonio local." },
          { fecha: "2025", nombre: "Radio Ciudadana y Radio Pop 93.1", lugar: "Operación técnica durante programas radiales." }
        ]
      },
      {
        titulo: "Cursos e idiomas",
        items: [
          { fecha: "2026, en curso", nombre: "Producción de Radio y Streaming", lugar: "UTN Concordia." },
          { fecha: "2025", nombre: "Community Manager", lugar: "Eddis Educativa Concordia." },
          { fecha: "2025", nombre: "Funcionalidad de los Centros de Monitoreo", lugar: "Ministerio de Justicia y Seguridad de Santa Fe y Municipalidad de Concordia." },
          { fecha: "2024", nombre: "Community Manager", lugar: "Dirección de Innovación y Economía del Conocimiento, Municipalidad de Concordia." },
          { fecha: "Idiomas", nombre: "Español nativo, inglés básico", lugar: "" }
        ]
      }
    ]
  },

  contacto: {
    // Foto de fondo: conviene que sea oscura del lado izquierdo, ahí va el texto
    fondo: { src: "assets/img/contacto-fondo.webp", alt: "Eugenia sacando una foto desde una tribuna, de noche" },
    lineaArriba: "¡Creemos algo",
    lineaAbajo: "juntos!",
    texto: "Estoy abierta a nuevas oportunidades laborales, colaboraciones y proyectos vinculados a la comunicación, la creatividad y la producción de contenidos.",
    canales: [
      { nombre: "WhatsApp", valor: "345 406-0870", url: "https://wa.me/5493454060870" },
      { nombre: "Email", valor: "leivameugenia06@gmail.com", url: "mailto:leivameugenia06@gmail.com" }
      // Para sumar Instagram: poné una coma después de la llave de arriba y agregá
      // { nombre: "Instagram", valor: "@usuario", url: "https://www.instagram.com/usuario/" }
    ]
  }
};