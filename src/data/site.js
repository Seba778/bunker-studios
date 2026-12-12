// Contenido central del sitio.
// Las listas vacías ocultan su sección en la página hasta que se cargue material
// autorizado (logos, testimonios, equipo, proyectos, fichas de estudio, capturas).

export const contacto = {
  email: 'hello@bunkervisuals.com',
  whatsapp: '14695629878',
  telefonoVisible: '+1 (469) 562-9878',
  // Oficina central (Downtown Dallas)
  direccion: ['1700 Pacific Ave, Suite 1870', 'Dallas, TX 75201'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=1700+Pacific+Ave+Suite+1870+Dallas+TX+75201',
  // Estudios (Harry Hines Blvd, no es Downtown)
  direccionEstudios: ['11117 Harry Hines Blvd, Suite 140', 'Dallas, TX 75229'],
  mapsEstudiosUrl: 'https://www.google.com/maps/search/?api=1&query=11117+Harry+Hines+Blvd+Suite+140+Dallas+TX+75229',
  // Endpoint que recibe el formulario (POST JSON). Por defecto FormSubmit, que reenvía cada
  // mensaje a hello@bunkervisuals.com (la primera vez pide activar el formulario desde ese correo).
  // VITE_CONTACT_ENDPOINT lo reemplaza (p. ej. un formulario de Formspree).
  formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || 'https://formsubmit.co/ajax/hello@bunkervisuals.com',
}

// { nombre: 'Instagram', url: 'https://instagram.com/...' }
export const redes = []

// URL del sistema de reservaciones de estudios. Vacío = botón "Consulta disponibilidad".
export const reservasUrl = ''

export const servicios = [
  {
    slug: 'social-media',
    path: '/social-media',
    nombre: 'Social Media',
    frase: 'Tu marca tiene mucho que contar. Hagamos que conecte.',
    imagen: '/img/social-vaquera-rosa.webp',
  },
  {
    slug: 'content-creation',
    path: '/content-creation',
    nombre: 'Content Creation',
    frase: 'Eso que imaginas, vamos a crearlo.',
    imagen: '/img/studio-camera.webp',
  },
  {
    slug: 'influencers-collabs',
    path: '/influencers-collabs',
    nombre: 'Influencers & Collabs',
    frase: 'Tu marca, con personas que conectan. Creamos colaboraciones, campañas y experiencias en vivo con influencers y creadores.',
    imagen: '/img/studio-real.webp',
  },
  {
    slug: 'tiktok-shop',
    path: '/tiktok-shop',
    nombre: 'TikTok Shop',
    frase: 'De tu primera tienda a tu próximo gran LIVE.',
    imagen: '/img/studio-gold.webp',
  },
  {
    slug: 'estudios',
    path: '/estudios',
    nombre: 'Estudios',
    frase: 'El espacio ya está. Trae tu idea.',
    imagen: '/img/studio-gold.webp',
  },
  {
    slug: 'academy',
    path: '/academy',
    nombre: 'Academy',
    frase: 'Tú traes las ganas. Aquí aprendemos haciendo.',
    imagen: '/img/studio-camera.webp',
  },
  {
    slug: 'bunker-vip',
    path: '/bunker-vip',
    nombre: 'Bunker VIP',
    frase: 'Tus conversaciones, tu equipo y tus ventas en un solo lugar.',
    imagen: '/img/hero-bg.webp',
  },
]

export const servicioPorSlug = Object.fromEntries(servicios.map((s) => [s.slug, s]))

// Opciones del formulario de contacto (orden del documento de contenido).
export const opcionesServicio = [
  ...servicios.map((s) => ({ value: s.slug, label: s.nombre })),
  { value: 'orientacion', label: 'Quiero orientación' },
]

// Ruta al formulario con el servicio preseleccionado.
export const contactoPath = (slug) => (slug ? `/contacto?servicio=${slug}` : '/contacto')

export const menu = [
  { label: 'Home', path: '/' },
  { label: 'Quiénes somos', path: '/quienes-somos' },
  ...servicios.map((s) => ({ label: s.nombre, path: s.path })),
]

// --- 3D ---

// Tarjetas de membresía en 3D (Estudios). `id` = ancla del plan en MembershipCards.
export const tarjetasMembresia = [
  { id: 'silver', nombre: 'Silver Access', textura: '/img/card-silver.webp', canto: '#b9bcc2' },
  { id: 'gold', nombre: 'Gold Performance', textura: '/img/card-gold.webp', canto: '#c9a84c' },
  { id: 'diamond', nombre: 'Diamond Authority', textura: '/img/card-diamond.webp', canto: '#9aa9bb' },
]

// Video que se ve en la pantalla del teléfono 3D (TikTok Shop).
// Provisional: el video horizontal actual, recortado al centro. Reemplazar por un clip
// vertical real de un LIVE (MP4 H.264, 9:16, idealmente < 5 MB).
export const clipLive = '/kirk-video.mp4'

// Escaneo 3D del estudio (Estudios › "Conoce el espacio antes de llegar").
// Exportar desde Polycam como .glb o desde Luma como .splat, subirlo a /public y poner la ruta,
// p. ej. '/3d/estudio.glb'. Vacío = se muestra la galería de fotos.
export const escaneoEstudio = import.meta.env.VITE_ESTUDIO_3D_URL || ''

// Fotos de oficinas y estudios en Dallas (Home "Aquí es donde sucede" y Estudios).
// Fotos con nombre, para repartir en las filas de cada página.
// Reemplazar por fotos reales de cada servicio en cuanto existan.
export const fotos = {
  estudio: { src: '/img/studio-real.webp', alt: 'Estudio principal de Bunker en Dallas' },
  set: { src: '/img/studio-dark.webp', alt: 'Set para transmisiones en vivo' },
  camara: { src: '/img/studio-camera.webp', alt: 'Cámara de cine en el estudio' },
  luces: { src: '/img/studio-gold.webp', alt: 'Estudio de fotografía y video con iluminación profesional' },
  entrada: { src: '/img/hero-bg.webp', alt: 'Entrada de Bunker' },
  dallas: { src: '/img/dallas-skyline.webp', alt: 'Vista de Downtown Dallas al atardecer' },
}

// Fotos de contenido para redes entregadas por Bunker (página Social Media).
export const fotosSocial = [
  { src: '/img/social-vaquera-rosa.webp', alt: 'Modelo con sombrero vaquero y una rosa en un set rojo' },
  { src: '/img/social-bife.webp', alt: 'Corte de carne servido sobre tabla de madera ante un telón rojo' },
  { src: '/img/social-postre.webp', alt: 'Barra de chocolate con chispas bañada en chocolate sobre fondo azul' },
  { src: '/img/social-vaquera-bolos.webp', alt: 'Modelo con sombrero vaquero sentada en una máquina de bolos' },
  { src: '/img/social-hamburguesa.webp', alt: 'Hamburguesa de pan negro con cebolla crujiente y romero' },
  { src: '/img/social-lahmacun.webp', alt: 'Mesa servida con lahmacun, hummus de remolacha y ensalada' },
  { src: '/img/social-bata.webp', alt: 'Modelo en bata sentada en un banco sobre fondo terracota' },
  { src: '/img/social-tacos.webp', alt: 'Manos sirviendo salsa roja sobre un taco' },
]

// Fotos de archivos abiertos usadas en el sitio (licencias que exigen crédito; se muestran en el pie).
export const creditosFotos = [
  {
    titulo: 'Downtown Dallas Skyline',
    autor: 'Gattacal',
    licencia: 'CC BY-SA 4.0',
    licenciaUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    url: 'https://commons.wikimedia.org/w/index.php?curid=74169739',
  },
]

export const galeriaEstudios = [
  { src: '/img/studio-real.webp', alt: 'Estudio principal de Bunker en Dallas' },
  { src: '/img/studio-dark.webp', alt: 'Set para transmisiones en vivo' },
  { src: '/img/studio-camera.webp', alt: 'Equipo de producción en el estudio' },
  { src: '/img/studio-gold.webp', alt: 'Estudio de fotografía y video con iluminación profesional' },
]

// --- Material pendiente de autorización: dejar vacío hasta tenerlo confirmado ---

// { nombre: 'Marca', logo: '/img/clientes/marca.webp' }
export const clientes = []

// { texto: '...', autor: 'Nombre', marca: 'Marca' }
export const testimonios = []

// { titulo, descripcion, resultado, imagen | video }
export const proyectos = []

// { nombre, rol, bio, foto }
export const equipo = []

// { nombre, foto, colaboraciones: ['...'] }  (foto vacía = tarjeta con iniciales)
export const influencers = [
  { nombre: 'Mayra Alejandra', foto: '', colaboraciones: [] },
  { nombre: 'Yara “La Preciosa”', foto: '', colaboraciones: [] },
  { nombre: 'El Compa Camarón', foto: '', colaboraciones: [] },
]

// Fichas de estudio. Se muestran solo los campos con contenido.
// { nombre, descripcion, fotos: [], video, capacidad, caracteristicas: [], equipo: [],
//   adicionales: [], tarifas: [], disponibilidad }
export const estudios = []

// Programas de Academy. Solo se publican los que tengan confirmado: true.
// fecha / url opcionales: con url el botón lleva al programa; sin url, al formulario de interés.
export const programasAcademy = [
  { titulo: 'TikTok Shop desde cero', texto: 'Conoce los pasos para abrir tu tienda y aprende a manejar sus funciones principales.', confirmado: true },
  { titulo: 'Formación de hosts', texto: 'Gana confianza frente a cámara y aprende a presentar productos, responder preguntas y mantener una conversación con tu audiencia.', confirmado: true },
  { titulo: 'Operación de LIVE Shopping', texto: 'Aprende a preparar una transmisión, utilizar la consola y coordinar lo que sucede detrás de cámaras.', confirmado: true },
  { titulo: 'Creación de contenido', texto: 'Convierte tus ideas en guiones y aprende a grabar y editar piezas para tus redes.', confirmado: true },
  { titulo: 'Social Media para negocios', texto: 'Encuentra qué compartir, cómo organizarte y qué resultados observar.', confirmado: true },
  { titulo: 'Publicidad digital', texto: 'Entiende cómo funcionan las campañas, cómo se organiza un presupuesto y qué te dicen las métricas.', confirmado: true },
  { titulo: 'Buenas prácticas de plataforma', texto: 'Conoce los lineamientos y aprende a identificar prácticas que pueden poner en riesgo tus publicaciones o transmisiones.', confirmado: true },
  { titulo: 'Entrenamientos para equipos', texto: 'Creamos sesiones enfocadas en lo que tu equipo necesita aprender y aplicar.', confirmado: true },
]

// Capturas del CRM con datos de demostración: { src, alt }
export const capturasVip = []
