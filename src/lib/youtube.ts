// Shorts del canal de YouTube, leídos del feed público (sin API ni claves).
// Lo usan la sección del sitio (al compilar) y la función de Cloudflare /api/shorts (en vivo).

export const CANAL_ID = 'UCydUNjFj2IhqJNdaj-_Heeg';
// YouTube guarda los Shorts de cada canal en una lista aparte: "UUSH" + el id del canal sin "UC"
const FEED_SHORTS = `https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH${CANAL_ID.slice(2)}`;

export interface Short {
  id: string;
  titulo: string;
  fecha: string; // ISO, para ordenar del más nuevo al más viejo
  miniatura: string;
}

const entidades: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'" };
const decodificar = (t: string) => t.replace(/&(amp|lt|gt|quot|apos|#39);/g, (e) => entidades[e]);

// Los títulos traen hashtags (#jaripeo…); en el sitio se muestran sin ellos
const limpiarTitulo = (t: string) => decodificar(t).replace(/#[\p{L}\p{N}_]+/gu, '').replace(/\s+/g, ' ').trim();

const campo = (xml: string, etiqueta: string) => xml.match(new RegExp(`<${etiqueta}>([^<]*)</${etiqueta}>`))?.[1] ?? '';

export function leerFeed(xml: string): Short[] {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map(([, e]) => {
      const id = campo(e, 'yt:videoId');
      return {
        id,
        titulo: limpiarTitulo(campo(e, 'title')),
        fecha: campo(e, 'published'),
        miniatura: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      };
    })
    .filter((s) => s.id)
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
}

// Si YouTube no responde, regresa una lista vacía en lugar de romper la página
export async function ultimosShorts(cuantos: number, opciones?: RequestInit): Promise<Short[]> {
  try {
    const r = await fetch(FEED_SHORTS, opciones);
    if (!r.ok) return [];
    return leerFeed(await r.text()).slice(0, cuantos);
  } catch {
    return [];
  }
}
