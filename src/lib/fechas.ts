import { getCollection, type CollectionEntry } from 'astro:content';

// Guerrero usa UTC-6 todo el año (sin horario de verano desde 2022).
const ZONA = '-06:00';

const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MESES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

export type Evento = CollectionEntry<'eventos'>['data'] & {
  id: string;
  inicio: string; // ISO con zona, para la cuenta regresiva
  orden: string; // para ordenar: sin hora va al final de su día
  fin: string; // fin del día del evento: a partir de aquí se oculta
  dia: string;
  diaSemana: string;
  diaSemanaCorto: string;
  mes: string;
  mesCorto: string;
  anio: number;
  mesClave: string; // "2026-12"
  hora12: string;
  feriaId?: string;
  feriaNombre?: string;
};

const ymd = (d: Date) => d.toISOString().slice(0, 10);

export function hora12(hora: string) {
  const [h, m] = hora.split(':').map(Number);
  const sufijo = h < 12 ? 'a. m.' : 'p. m.';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${sufijo}`;
}

function enriquecer(entrada: CollectionEntry<'eventos'>, ferias: Map<string, CollectionEntry<'ferias'>>): Evento {
  const { data } = entrada;
  const f = data.fecha;
  const fecha = ymd(f);
  const mes = MESES[f.getUTCMonth()];
  const diaSemana = DIAS[f.getUTCDay()];
  return {
    ...data,
    id: entrada.id,
    inicio: `${fecha}T${data.hora ?? '00:00'}:00${ZONA}`,
    orden: `${fecha}T${data.hora ?? '23:59'}:00${ZONA}`,
    fin: `${fecha}T23:59:59${ZONA}`,
    dia: String(f.getUTCDate()),
    diaSemana,
    diaSemanaCorto: diaSemana.slice(0, 3),
    mes,
    mesCorto: mes.slice(0, 3),
    anio: f.getUTCFullYear(),
    mesClave: fecha.slice(0, 7),
    hora12: data.hora ? hora12(data.hora) : 'Hora por confirmar',
    feriaId: data.feria?.id,
    feriaNombre: data.feria ? nombreCortoFeria(ferias.get(data.feria.id)) : undefined,
  };
}

const nombreCortoFeria = (f?: CollectionEntry<'ferias'>) => (f ? (f.data.nombreCorto ?? f.data.nombre) : undefined);

/**
 * Eventos que no han terminado al momento de construir el sitio, del más cercano al más lejano.
 * En el navegador se vuelve a filtrar con la fecha real, así lo vencido se oculta solo
 * aunque el sitio no se haya vuelto a publicar.
 */
export async function proximosEventos() {
  const ahora = Date.now();
  const ferias = new Map((await getCollection('ferias')).map((f) => [f.id, f]));
  return (await getCollection('eventos'))
    .map((e) => enriquecer(e, ferias))
    .filter((e) => Date.parse(e.fin) >= ahora)
    .sort((a, b) => Date.parse(a.orden) - Date.parse(b.orden));
}

export function agruparPorMes(eventos: Evento[]) {
  const grupos = new Map<string, { clave: string; mes: string; anio: number; eventos: Evento[] }>();
  for (const e of eventos) {
    if (!grupos.has(e.mesClave)) {
      grupos.set(e.mesClave, { clave: e.mesClave, mes: e.mes, anio: e.anio, eventos: [] });
    }
    grupos.get(e.mesClave)!.eventos.push(e);
  }
  return [...grupos.values()];
}

export type Feria = CollectionEntry<'ferias'>['data'] & {
  id: string;
  nombreCorto: string;
  inicioISO: string; // arranca el primer día
  finISO: string; // fin del último día: a partir de aquí se oculta
  rango: string; // "25–30 Dic" o "28 Dic – 3 Ene"
  rangoLargo: string; // "Del 25 al 30 de diciembre de 2026"
  dias: number;
  // Para el sello: mismo mes → ["25–30", "Dic"]; cruza de mes → ["27 Dic", "4 Ene"]
  sello: { cruzaMes: boolean; arriba: string; abajo: string };
};

function rangos(a: Date, b: Date) {
  const da = a.getUTCDate(), db = b.getUTCDate();
  const ma = MESES[a.getUTCMonth()], mb = MESES[b.getUTCMonth()];
  const ya = a.getUTCFullYear(), yb = b.getUTCFullYear();
  if (ymd(a) === ymd(b)) return { rango: `${da} ${ma.slice(0, 3)}`, rangoLargo: `${da} de ${ma.toLowerCase()} de ${ya}` };
  if (ma === mb && ya === yb) {
    return { rango: `${da}–${db} ${ma.slice(0, 3)}`, rangoLargo: `Del ${da} al ${db} de ${ma.toLowerCase()} de ${ya}` };
  }
  const largoA = ya === yb ? `${da} de ${ma.toLowerCase()}` : `${da} de ${ma.toLowerCase()} de ${ya}`;
  return { rango: `${da} ${ma.slice(0, 3)} – ${db} ${mb.slice(0, 3)}`, rangoLargo: `Del ${largoA} al ${db} de ${mb.toLowerCase()} de ${yb}` };
}

export function enriquecerFeria({ id, data }: CollectionEntry<'ferias'>): Feria {
  return {
    ...data,
    id,
    nombreCorto: data.nombreCorto ?? data.nombre,
    inicioISO: `${ymd(data.inicio)}T00:00:00${ZONA}`,
    finISO: `${ymd(data.fin)}T23:59:59${ZONA}`,
    dias: Math.round((data.fin.getTime() - data.inicio.getTime()) / 86400000) + 1,
    ...rangos(data.inicio, data.fin),
    sello: sello(data.inicio, data.fin),
  };
}

function sello(a: Date, b: Date) {
  const ma = MESES[a.getUTCMonth()].slice(0, 3), mb = MESES[b.getUTCMonth()].slice(0, 3);
  const cruzaMes = ma !== mb || a.getUTCFullYear() !== b.getUTCFullYear();
  if (cruzaMes) return { cruzaMes, arriba: `${a.getUTCDate()} ${ma}`, abajo: `${b.getUTCDate()} ${mb}` };
  const dias = ymd(a) === ymd(b) ? `${a.getUTCDate()}` : `${a.getUTCDate()}–${b.getUTCDate()}`;
  return { cruzaMes, arriba: dias, abajo: ma };
}

export const urlFeria = (id: string) => `/ferias/${id}/`;

/** Jaripeos ligados a una feria que no han pasado, del más cercano al más lejano. */
export async function eventosDeFeria(id: string) {
  return (await proximosEventos()).filter((e) => e.feriaId === id);
}

/** Ferias que no han terminado al construir el sitio, de la más cercana a la más lejana. */
export async function proximasFerias(): Promise<Feria[]> {
  const ahora = Date.now();
  return (await getCollection('ferias'))
    .map(enriquecerFeria)
    .filter((f) => Date.parse(f.finISO) >= ahora)
    .sort((a, b) => Date.parse(a.inicioISO) - Date.parse(b.inicioISO));
}

/** Jaripeos y ferias en una sola fila, ordenados por cuándo empiezan (para la cinta y "Próximos eventos"). */
export type Proximo =
  | { tipo: 'evento'; id: string; inicio: string; fin: string; fecha: string; texto: string; detalle: string; enlace: string }
  | { tipo: 'feria'; id: string; inicio: string; fin: string; fecha: string; texto: string; detalle: string; enlace: string };

export function mezclar(eventos: Evento[], ferias: Feria[]): Proximo[] {
  return [
    ...eventos.map((e) => ({
      tipo: 'evento' as const,
      id: e.id,
      inicio: e.orden,
      fin: e.fin,
      fecha: `${e.diaSemanaCorto} ${e.dia} ${e.mesCorto}`,
      texto: e.titulo,
      detalle: e.lugar,
      enlace: `#${e.id}`,
    })),
    ...ferias.map((f) => ({
      tipo: 'feria' as const,
      id: f.id,
      inicio: f.inicioISO,
      fin: f.finISO,
      fecha: f.rango,
      texto: f.nombreCorto,
      detalle: f.nombreCorto,
      enlace: urlFeria(f.id),
    })),
  ].sort((a, b) => Date.parse(a.inicio) - Date.parse(b.inicio));
}
