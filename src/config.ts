// Datos del sitio.
export const SITIO = {
  nombre: "Huitzuco Jaripeyero",
  facebook: "https://www.facebook.com/HuitzucoJaripeyero",
  instagram: "https://www.instagram.com/huitzucojaripeyero",
  youtube: "https://www.youtube.com/@HuitzucoJaripeyero",
  // Número de WhatsApp con lada de país, sin espacios ni signos (52 + 10 dígitos)
  whatsapp: "525639316470",
  seguidores: "+30 mil",
};

// Estadísticas de visitas. Solo se cargan en el sitio publicado (no en tu computadora).
export const ANALITICA = {
  // Microsoft Clarity: mapas de calor y grabaciones de cómo se usa la página
  clarity: 'zkfyrlld0m',
  // Umami: visitas, de dónde llegan y clics importantes
  umami: '0622867b-b443-4b5a-ae8d-519c61e436ab',
};

// Crédito de quien hizo el sitio (aparece al final del footer)
export const CREDITO = {
  texto: 'Diseño y desarrollo web',
  nombre: 'Kodex Studio',
  url: 'https://kodexstudio.com.mx/',
};

export const VIDEOS_URL = `${SITIO.facebook}/videos`;

// Abre el chat con nuestro número (para contactarnos)
export const whatsappUrl = (texto: string) =>
  `https://wa.me/${SITIO.whatsapp}?text=${encodeURIComponent(texto)}`;

// Sin número: WhatsApp deja elegir a qué contacto o grupo mandarlo (para compartir)
export const compartirWhatsappUrl = (texto: string) =>
  `https://wa.me/?text=${encodeURIComponent(texto)}`;
