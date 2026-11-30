export const SITE_ORIGIN = 'https://iestiozihuatl.com.mx';
export const INSTITUTE_NAME = 'Instituto de Estudios Superiores Tiozihuatl';
export const SITE_NAME = 'IEST Tiozihuatl';
export const HOME_TITLE = `IEST | ${INSTITUTE_NAME}`;

export const PUBLIC_SEO = {
  '/': {
    title: HOME_TITLE,
    description: 'El Instituto de Estudios Superiores Tiozihuatl (IEST) forma profesionales de enfermería en Huejutla de Reyes, Hidalgo. Consulta noticias, eventos y contacto.',
  },
  '/about': {
    title: 'Quiénes somos | IEST Tiozihuatl',
    description: 'Conoce al Instituto de Estudios Superiores Tiozihuatl, su misión, visión y valores en Huejutla de Reyes, Hidalgo.',
  },
  '/contactanos': {
    title: 'Contacto y ubicación | IEST Tiozihuatl',
    description: 'Consulta los canales de contacto y la ubicación del Instituto de Estudios Superiores Tiozihuatl en Huejutla de Reyes, Hidalgo.',
  },
  '/noticias': {
    title: 'Noticias institucionales | IEST Tiozihuatl',
    description: 'Consulta avisos, logros y novedades del Instituto de Estudios Superiores Tiozihuatl.',
  },
  '/eventos': {
    title: 'Eventos institucionales | IEST Tiozihuatl',
    description: 'Consulta actividades y eventos del Instituto de Estudios Superiores Tiozihuatl.',
  },
  '/calendario': {
    title: 'Calendario institucional | IEST Tiozihuatl',
    description: 'Consulta el calendario y las fechas institucionales del Instituto de Estudios Superiores Tiozihuatl.',
  },
  '/privacidad': {
    title: 'Aviso de privacidad | IEST Tiozihuatl',
    description: 'Consulta el aviso de privacidad del Instituto de Estudios Superiores Tiozihuatl.',
  },
  '/terminos': {
    title: 'Términos de uso | IEST Tiozihuatl',
    description: 'Consulta las condiciones de uso del portal del Instituto de Estudios Superiores Tiozihuatl.',
  },
  '/seguridad': {
    title: 'Seguridad del portal | IEST Tiozihuatl',
    description: 'Consulta información sobre la seguridad del portal del Instituto de Estudios Superiores Tiozihuatl.',
  },
} as const;

export const PRERENDER_PATHS = ['/', '/about', '/contactanos', '/noticias', '/eventos'] as const;
