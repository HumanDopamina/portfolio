  import profileImg from '../assets/profile.png'
  import clinicaDashboard from '../assets/dentallclinic/dashboard.png'
  import clinicaPacientes from '../assets/dentallclinic/patient.png'
  import clinicaExpediente from '../assets/dentallclinic/expendiente.png'
  import clinicaCitas from '../assets/dentallclinic/citas.png'
  import clinicaRoles from '../assets/dentallclinic/roles.png'

  /**
   * Contenido centralizado del portfolio.
   * Cambia aquí tus datos en lugar de buscarlos por los componentes.
   */
  export const site = {
    name: 'Leonel Hernández',
    role: 'Ingeniero en Cibernética Electrónica',
    heroRoles: [
      'Cybernetic Engineer &',
      'Full Stack Developer',
    ],
    tagline:
      'Me dedico a diseñar y desarrollar soluciones tecnológicas que conecten software, sistemas y redes. Combino mis conocimientos de ingeniería cibernética con el desarrollo de aplicaciones web, explorando nuevas tecnologías y herramientas para resolver problemas mediante soluciones funcionales, innovadoras y eficientes.',
    email: 'leonelher0307@gmail.com',
    location: 'Chinandega, Nicaragua',
    avatar: profileImg,
    cv: '/Leonel_Hernandez_S.pdf',
    socials: {
      github: 'https://github.com/HumanDopamina',
      linkedin: 'https://www.linkedin.com/in/leonelhernandez07/',
    },
    nav: [
      { id: 'sobre-mi', num: '01', label: 'Sobre mí' },
      { id: 'enfoque', num: '02', label: 'Intereses' },
      { id: 'experiencia', num: '03', label: 'Experiencia' },
      { id: 'proyectos', num: '04', label: 'Proyectos' },
      { id: 'contacto', num: '05', label: 'Contacto' },
    ],
    // Paleta única (definida en src/styles/themes.css)
    sectionThemes: {
      inicio: 'palette',
      'sobre-mi': 'palette',
      enfoque: 'palette',
      experiencia: 'palette',
      proyectos: 'palette',
      contacto: 'palette',
    },
    about: {
      paragraphs: [
        'Egresado de Ingeniería en Cibernética Electrónica, con formación en desarrollo de software, sistemas computacionales, redes y tecnologías aplicadas. Mi formación me ha permitido adquirir una perspectiva amplia de la tecnología, desde el funcionamiento de los sistemas hasta el desarrollo de soluciones que integran diferentes herramientas y plataformas.',

        'Me enfoco en el desarrollo de aplicaciones web Full Stack, utilizando tecnologías como React, Next.js, JavaScript, TypeScript, Python y Django. También tengo conocimientos en bases de datos SQL, APIs REST, control de versiones e infraestructura. Mis intereses abarcan áreas como sistemas y redes, Machine Learning y análisis de datos, campos en los que busco seguir ampliando mis conocimientos.'
      ],
      facts: [
        {
          label: 'Formación',
          value: 'Ing. en Cibernética Electrónica',
        },
        { label: 'Ubicación', value: 'Nicaragua' },
        { label: 'Idiomas', value: 'Español (nativo) · Inglés (A2)' },
      ],
      capabilitiesTitle: 'Con qué trabajo',
      capabilities: [
        {
          title: 'Frontend & web',
          desc: 'Interfaces modernas y analítica web para experiencias claras y medibles.',
          tags: [
            'React',
            'Next.js',
            'JavaScript',
            'TypeScript',
            'Tailwind CSS',
            'Figma',
          ],
        },
        {
          title: 'Backend & datos',
          desc: 'APIs, lógica de negocio y persistencia para aplicaciones completas.',
          tags: ['Python', 'Django', 'FastApi', 'APIs REST', 'node.js', 'PostgreSQL'],
        },
        {
          title: 'Herramientas & infraestructura',
          desc: 'Flujos de trabajo, despliegue y ecosistema para entregar y mantener producto.',
          tags: ['Git', 'GitHub', 'docker', 'redis', 'celery'],
        },
      ],
    },
    /**
     * Para añadir las capturas reales:
     * 1. Guarda las imágenes en src/assets/<proyecto>/
     * 2. Impórtalas arriba del archivo.
     * 3. Asígnalas en el slide correspondiente: image: nombreDelImport
     *
     * También puedes usar archivos de public/assets/<proyecto>/ y pasar
     * la ruta: image: '/assets/<proyecto>/captura.png'
     *
     * Mientras `image` sea null, la página muestra un placeholder.
     */
    projects: [
      {
        slug: 'sistema-clinico-dental',
        name: 'Sistema Clínico Dental',
        kind: 'Aplicación web Full Stack',
        year: '2025',
        url: 'https://github.com/HumanDopamina/Aplicacion_web_Sistema_Clinico/tree/main',
        demo: '',
        description:
          'Aplicación para la gestión clínica y administrativa de una clínica odontológica: autenticación, roles y permisos, pacientes, expedientes, consultas, documentos, odontogramas y agenda de citas, con interfaz en React e API REST en Django.',
        tags: ['React', 'Vite', 'Tailwind CSS', 'Django', 'DRF'],
        caseStudy: {
          lead: 'Plataforma full stack para centralizar la operación clínica y administrativa de una clínica odontológica.',
          problem:
            'La información de una clínica suele vivir repartida entre agendas, hojas de cálculo y documentos sueltos. Eso vuelve lento el acceso al expediente, complica el control de permisos y facilita que se pierda el seguimiento de cada paciente.',
          solution:
            'La aplicación reúne en un solo flujo la operación diaria: desde el alta de pacientes y la apertura de su expediente hasta el registro de consultas, documentos, odontogramas y citas. El frontend en React consume una API REST construida con Django, y el acceso se organiza mediante roles para que cada usuario vea únicamente lo que necesita.',
          role: 'Full Stack Developer',
          roleSummary:
            'Responsable del desarrollo full stack: diseño de la interfaz, construcción de la API REST, modelo de datos y control de acceso por roles.',
          contributions: [
            'Diseñé y desarrollé la interfaz en React con Vite y Tailwind CSS, cubriendo autenticación, navegación y vistas de gestión.',
            'Construí la API REST con Django y Django REST Framework para pacientes, expedientes, consultas, documentos y citas.',
            'Implementé autenticación, roles y permisos para separar las capacidades de administradores, odontólogos y personal.',
            'Modelé la estructura de datos para mantener la relación entre pacientes, consultas, odontogramas y documentos.',
            'Integré la gestión de archivos y documentos dentro del expediente clínico.',
            'Centralicé la agenda de citas y el seguimiento de cada consulta en una sola aplicación.',
          ],
          stack: [
            { label: 'Frontend', items: ['React', 'Vite', 'Tailwind CSS'] },
            { label: 'Backend', items: ['Django', 'Django REST Framework'] },
            { label: 'Herramientas', items: ['Git', 'GitHub'] },
          ],
          gallery: [
            {
              label: 'Panel principal',
              caption:
                'Resumen de la actividad clínica y accesos rápidos a pacientes, consultas y agenda.',
              image: clinicaDashboard,
            },
            {
              label: 'Gestión de pacientes',
              caption:
                'Búsqueda, registro y acceso al expediente de cada paciente.',
              image: clinicaPacientes,
            },
            {
              label: 'Expediente y consultas',
              caption:
                'Historial clínico, documentos y odontograma en una sola vista.',
              image: clinicaExpediente,
            },
            {
              label: 'Agenda de citas',
              caption:
                'Programación y seguimiento de citas por profesional y fecha.',
              image: clinicaCitas,
            },
            {
              label: 'Roles y permisos',
              caption:
                'Control de acceso diferenciado para administradores, odontólogos y personal.',
              image: clinicaRoles,
            },
          ],
        },
      },
      {
        slug: 'groove-archive',
        name: 'Groove Archive',
        kind: 'E-commerce musical',
        year: '2025',
        url: 'https://github.com/HumanDopamina/Groove-Archive',
        demo: '',
        description:
          'E-commerce con storefront en Next.js y API en Django: catálogo con búsqueda y filtros, carrito persistente, cuentas de usuario, checkout, pedidos y reserva de inventario. Integración de PostgreSQL, Redis, Celery, MinIO y Docker.',
        tags: ['Next.js', 'Django', 'PostgreSQL', 'Redis', 'Celery', 'Docker'],
        caseStudy: {
          lead: 'E-commerce de música con storefront en Next.js y una API en Django para catálogo, cuentas, pedidos e inventario.',
          problem:
            'Vender música en línea implica coordinar catálogo, disponibilidad, cuentas, carrito y pedidos al mismo tiempo. Sin una fuente única de verdad, es fácil mostrar stock desactualizado, duplicar reservas o perder el rastro de una compra.',
          solution:
            'Groove Archive combina un storefront en Next.js con una API en Django para gestionar catálogo, cuentas, carrito, checkout, pedidos e inventario. La arquitectura separa la experiencia de compra de la lógica de negocio y se apoya en PostgreSQL, Redis, Celery, MinIO y Docker para cubrir persistencia, tareas asíncronas, archivos y despliegue.',
          role: 'Full Stack Developer',
          roleSummary:
            'Responsable del desarrollo full stack: storefront, API, integración de servicios, flujo de checkout y contenedores.',
          contributions: [
            'Desarrollé el storefront con Next.js: catálogo, búsqueda, filtros, páginas de producto y carrito persistente.',
            'Construí la API con Django para productos, cuentas, pedidos y control de inventario.',
            'Implementé un flujo de checkout con reserva de inventario para evitar sobreventa.',
            'Integré PostgreSQL como base de datos principal y Redis para caché y tareas en segundo plano.',
            'Usé Celery para procesar tareas asíncronas y MinIO para el almacenamiento de archivos.',
            'Contenericé los servicios con Docker para mantener un entorno de desarrollo reproducible.',
          ],
          stack: [
            { label: 'Frontend', items: ['Next.js'] },
            { label: 'Backend', items: ['Django'] },
            { label: 'Base de datos', items: ['PostgreSQL', 'Redis'] },
            { label: 'Infraestructura', items: ['Celery', 'MinIO', 'Docker'] },
          ],
          gallery: [
            {
              label: 'Storefront',
              caption:
                'Portada del catálogo con colecciones destacadas y navegación principal.',
              image: null,
            },
            {
              label: 'Catálogo',
              caption:
                'Búsqueda, filtros y ordenamiento sobre el inventario de música.',
              image: null,
            },
            {
              label: 'Detalle de producto',
              caption:
                'Información del artículo, disponibilidad y opciones de compra.',
              image: null,
            },
            {
              label: 'Carrito y checkout',
              caption:
                'Carrito persistente y flujo de compra con reserva de inventario.',
              image: null,
            },
            {
              label: 'Pedidos y administración',
              caption:
                'Gestión de pedidos, inventario y estado de cada compra.',
              image: null,
            },
          ],
        },
      },
    ],
    contact: {
      eyebrow: '05 — ¿Hablamos?',
      title: 'Construyamos algo juntos',
      lead: 'Estoy abierto a nuevas oportunidades, proyectos y colaboraciones en desarrollo web. Si buscas a alguien que pueda aportar en frontend, backend o en la mejora continua de un producto, escríbeme.',
      primaryCta: 'Escríbeme',
      secondaryCta: 'LinkedIn',
      footerNote: 'Todos los derechos reservados.',
    },
    approach: {

      titleLead: 'Áreas de ',
      titleAccent: 'interés',
      lead: 'Mi formación en Ingeniería Cibernética Electrónica y mi interés por el desarrollo de software me llevan a explorar distintas áreas de la tecnología, desde la creación de aplicaciones hasta el análisis de datos y los sistemas computacionales.',
      steps: [
        {
          label: '01',
          title: 'Desarrollo de software',
          desc: 'Creación de aplicaciones web, desarrollo frontend y backend, APIs e integración de servicios.',
        },
        {
          label: '02',
          title: 'Sistemas y redes',
          desc: 'Funcionamiento de sistemas computacionales, infraestructura, redes y comunicación entre dispositivos.',
        },
        {
          label: '03',
          title: 'Machine Learning',
          desc: 'Exploración de algoritmos de aprendizaje automático, modelos predictivos y aplicaciones de inteligencia artificial.',
        },
        {
          label: '04',
          title: 'Datos y análisis',
          desc: 'Gestión, procesamiento y análisis de datos para identificar patrones, extraer información y apoyar la toma de decisiones.',
        },
      ],
      quote: 'La tecnología ofrece distintas formas de comprender y resolver problemas.',
      cta: 'Conoce mis proyectos',
  },
    experience: [
      {
        company: 'Nara Consultores',
        role: 'Pasante de Desarrollador Odoo Jr.',
        period: '5 meses (pasantía remota)',
        url: '',
        bullets: [
          'Desarrollé un módulo personalizado para Odoo Point of Sale que extendió la funcionalidad nativa para aceptar pagos en dólares y córdobas dentro de una misma operación.',
          'Implementé en Python la lógica de negocio del flujo multimoneda y adapté el comportamiento estándar del POS.',
          'Modifiqué interfaces y formularios del sistema y desarrollé reportes mediante XML.',
          'Gestioné versiones y despliegues con Git y Odoo.sh en entornos de desarrollo, staging y SaaS, trabajando con autonomía como principal desarrollador del proyecto.',
        ],
      },
    ],
  }
