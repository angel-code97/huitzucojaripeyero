// Función de Cloudflare Pages: GET /api/shorts → los Shorts más recientes del canal, en JSON.
// Cloudflare guarda el feed de YouTube una hora, así que un Short nuevo aparece en el sitio a más tardar en ~1 hora.
// (En `npm run dev` esta ruta no existe; la sección usa los Shorts que se leyeron al compilar.)
import { ultimosShorts } from '../../src/lib/youtube';

const CUANTOS = 6;
const UNA_HORA = 3600;

export const onRequestGet = async () => {
  const shorts = await ultimosShorts(CUANTOS, { cf: { cacheTtl: UNA_HORA, cacheEverything: true } } as RequestInit);
  return new Response(JSON.stringify(shorts), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      // Si falla, que el navegador no guarde la lista vacía
      'cache-control': shorts.length ? 'public, max-age=600' : 'no-store',
    },
  });
};
