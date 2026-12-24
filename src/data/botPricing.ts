export const WHATSAPP_NUMBER = '526122893294';
export const WHATSAPP_DISPLAY = '+52 612 289 3294';
export const DEMO_URL = 'https://recepcionista-dental.apps.grok.bot';

export const WEB_DEV_WHATSAPP_MESSAGE =
  'Hola, quiero cotizar una landing page o sitio web a medida con NextWave IA.';

export type BotPlan = {
  id: string;
  name: string;
  monthlyPrice: string;
  setupPrice: string;
  setupPromo?: string;
  audience: string;
  includes: string;
  features: string[];
  featured: boolean;
  badge?: string;
  accentColor: string;
  whatsappMessage: string;
};

export const botPlans: BotPlan[] = [
  {
    id: '1',
    name: 'Recepcionista Web 24/7',
    monthlyPrice: '890',
    setupPrice: '2,490',
    setupPromo:
      'Promo lanzamiento: $0 instalación para los primeros 3 negocios a cambio de testimonio real',
    audience: 'Para clínicas, consultorios y negocios locales',
    includes: 'Sin contratos forzosos.',
    features: [
      'Recepcionista virtual 24/7 instalada en tu sitio web (1 línea de código, lista en 48 h)',
      'Entrenada al 100% con tus datos reales (servicios, horarios, ubicación, doctores y políticas; nunca inventa precios)',
      'Atención bilingüe automática (Español e Inglés)',
      'Captura automática de prospectos fuera de horario (nombre, servicio, horario preferido y WhatsApp)',
      'Alertas inmediatas y panel privado de leads',
    ],
    featured: false,
    accentColor: 'rgba(92,225,230,0.1)',
    whatsappMessage:
      'Hola, me interesa el plan Recepcionista Web 24/7 de NextWave IA. Quiero más información para mi negocio.',
  },
  {
    id: '2',
    name: 'Omnicanal Web + WhatsApp',
    monthlyPrice: '1,580',
    setupPrice: '2,490',
    setupPromo: 'Aplica promo lanzamiento: $0 instalación en los primeros 3 lugares',
    audience: 'Para negocios que cierran por WhatsApp',
    includes: 'Incluye Recepcionista Web + Add-on WhatsApp API. Sin contratos forzosos.',
    features: [
      'Todo lo incluido en el Plan Recepcionista Web 24/7',
      'Respuesta automática 24/7 también en WhatsApp Business API (calificación y filtros antes de pasar a recepción)',
      'Flujo de seguimiento para prospectos que no agendaron al primer mensaje',
      'Etiquetado por servicio y prioridad para tu equipo comercial',
      'Ajustes mensuales de textos, promociones y horarios incluidos',
    ],
    featured: true,
    badge: 'MÁS POPULAR',
    accentColor: 'rgba(251,191,36,0.15)',
    whatsappMessage:
      'Hola, me interesa el plan Omnicanal Web + WhatsApp de NextWave IA. Quiero más información para mi negocio.',
  },
  {
    id: '3',
    name: 'Automatización Pro + Agenda',
    monthlyPrice: '1,980',
    setupPrice: '3,490',
    audience: 'Para clínicas multi-doctor o alto volumen',
    includes:
      'Incluye Web + WhatsApp + Integración de Agenda Google Calendar / Cal.com. Sin contratos forzosos.',
    features: [
      'Todo lo incluido en el Plan Omnicanal Web + WhatsApp',
      'Integración con agenda en tiempo real (Google Calendar o Cal.com) con confirmación y recordatorios automáticos',
      'Múltiples sucursales o especialistas con reglas propias',
      'Reporte mensual de conversaciones, leads captados y preguntas frecuentes',
      'Soporte prioritario y optimización continua del embudo',
    ],
    featured: false,
    accentColor: 'rgba(129,140,248,0.1)',
    whatsappMessage:
      'Hola, me interesa el plan Automatización Pro + Agenda de NextWave IA. Quiero más información para mi negocio.',
  },
];

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
