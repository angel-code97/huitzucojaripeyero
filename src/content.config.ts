import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const ferias = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml,yml}', base: './src/content/ferias' }),
  schema: ({ image }) =>
    z
      .object({
        nombre: z.string(),
        // Versión corta para la cinta y las etiquetas, por ejemplo "Feria de Escuchapa"
        nombreCorto: z.string().optional(),
        enHonor: z.string().optional(),
        lugar: z.string(),
        inicio: z.coerce.date(),
        fin: z.coerce.date(),
        imagen: image().optional(),
        // Cuántos espacios de flyer reservar en su página mientras llegan los flyers
        flyersEsperados: z.number().int().min(0).default(4),
        // Lo que trae la feria: misa, derby, cabalgata, jaripeos…
        actividades: z.array(z.string()).default([]),
      })
      .refine((f) => f.fin >= f.inicio, { message: 'La fecha "fin" no puede ser antes de "inicio"', path: ['fin'] }),
});

const eventos = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml,yml}', base: './src/content/eventos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      fecha: z.coerce.date(),
      // Opcional: si el flyer no dice la hora, déjala fuera y se mostrará "Hora por confirmar"
      hora: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Usa formato 24 h, por ejemplo "17:00"').optional(),
      lugar: z.string(),
      flyer: image().optional(),
      destacado: z.boolean().default(false),
      // Opcional: el nombre del archivo de la feria a la que pertenece, sin .md
      feria: reference('ferias').optional(),
    }),
});

export const collections = { eventos, ferias };
