# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro + Tailwind CSS (pinned by the user). Static site.

## Users

- **Aficionados del jaripeo ranchero** de Huitzuco (Guerrero) y la región: gente que sigue la página de Facebook "Huitzuco Jaripeyero" (+30 mil seguidores) y quiere saber cuándo y dónde es el próximo jaripeo. Llegan casi siempre desde el celular, desde un enlace compartido en Facebook o WhatsApp.
- **Organizadores de jaripeos** (comisarios, ganaderías, palenques, fiestas patronales) que quieren anunciar su evento ante esa audiencia.

## Product Purpose

Reunir en un solo lugar todos los jaripeos de Huitzuco y la región: fecha, hora, lugar y flyer de cada evento, siempre al día (los eventos pasados desaparecen solos). Éxito = que el visitante encuentre el próximo jaripeo en segundos y que los organizadores escriban por WhatsApp para anunciarse.

## Positioning

Es la cartelera de la página jaripeyera más seguida de Huitzuco: una fuente local, curada por alguien de la región, no un directorio genérico de eventos.

## Operating Context

- El contenido vive en Facebook (publicaciones, videos/reels de los jaripeos); el sitio es la cartelera ordenada y la puerta de entrada.
- Los organizadores contactan por WhatsApp.
- Los eventos se cargan como archivos en una Content Collection de Astro `eventos` (titulo, fecha, hora, lugar, flyer opcional, destacado).

## Capabilities and Constraints

- v1: solo la portada.
- Eventos pasados se ocultan automáticamente por fecha; filtro por mes.
- Sin flyer → imagen genérica.
- URL de Facebook y número de WhatsApp: **pendientes** (placeholders en `src/config.ts`).
- Botón de videos lleva a la pestaña de videos de la página de Facebook.

## Brand Commitments

- Nombre: **Huitzuco Jaripeyero**.
- Paleta fijada por el usuario: #000000, #CF0A0A, #DC5F00, #EEEEEE.
- Logo: aún no existe; se usa un logotipo tipográfico reemplazable.
- Referencia visual aportada por el usuario: `referencias/56dfccdbcb1cb1e4db98553a3c5f36f0.jpg` (cartel de evento con tipografía condensada enorme, cinta tipo ticker, contador con dígitos tipo flip, tarjetas con borde grueso).

## Evidence on Hand

- +30 mil seguidores en Facebook (dato del usuario).
- No hay flyers, fotos ni testimonios reales todavía; los eventos de ejemplo son datos de demostración y deben reemplazarse.

## Product Principles

1. El próximo jaripeo primero: fecha, lugar y hora antes que cualquier otra cosa.
2. Hecho para el celular y para compartir por WhatsApp/Facebook.
3. Siempre al día sin trabajo manual: lo vencido se va solo.
4. Voz ranchera y local, sin sonar a corporativo.
