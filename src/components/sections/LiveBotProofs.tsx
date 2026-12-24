import React from 'react';

type ChatLine = {
  from: 'user' | 'bot';
  text: string;
};

type DemoCase = {
  id: string;
  label: string;
  title: string;
  summary: string;
  href: string;
  lines: ChatLine[];
};

const demoCases: DemoCase[] = [
  {
    id: 'marina',
    label: 'Caso Demo 1',
    title: 'Clínica Dental Bilingüe (Turismo Dental)',
    summary:
      'Prueba real: horario en español, atención en inglés, precio publicado de implante y captura de solicitud de cita.',
    href: 'https://recepcionista-dental.apps.grok.bot/c/marina_dental_mazatlan',
    lines: [
      { from: 'user', text: '¿Cuál es su horario?' },
      {
        from: 'bot',
        text: 'Nuestro horario es:\n• Lunes a Sábado: 9:00 - 19:00\n• Domingo: Cerrado',
      },
      { from: 'user', text: 'Do you speak English?' },
      {
        from: 'bot',
        text: 'Yes! We assist international patients and visitors in English. / Sí, atendemos en inglés a pacientes internacionales y visitantes.',
      },
      { from: 'user', text: '¿Cuánto cuesta un implante dental de titanio?' },
      {
        from: 'bot',
        text: "Implante dental de titanio: $900 USD por implante (precio publicado en su web).\n\n¿Quieres que te agende una cita? Escribe 'agendar'.",
      },
      { from: 'user', text: 'Quiero agendar una cita' },
      { from: 'bot', text: '¡Con gusto te ayudo a agendar! 📅 ¿Cuál es tu nombre?' },
      {
        from: 'bot',
        text: '¡Listo, Prueba Landing NextWave! ✅ Registré tu solicitud de cita para Implante dental de titanio (Mañana por la mañana). La clínica te confirmará por WhatsApp al 6120000000.',
      },
    ],
  },
  {
    id: 'gavito',
    label: 'Caso Demo 2',
    title: 'Clínica Dental Local (Captura Fuera de Horario)',
    summary:
      'Prueba real: ubicación, horario, precios solo según valoración y captura de un lead de prueba.',
    href: 'https://recepcionista-dental.apps.grok.bot/c/gavito_jaime_dental',
    lines: [
      { from: 'user', text: '¿Dónde están ubicados?' },
      {
        from: 'bot',
        text: 'Estamos en Av. Camarón Sábalo 51-Local 10, 82110 Mazatlán, Sinaloa.',
      },
      { from: 'user', text: '¿Cuál es su horario?' },
      {
        from: 'bot',
        text: 'Nuestro horario es:\n• Lunes a Viernes: 8:30 - 19:00\n• Sábado: 9:00 - 13:00\n• Domingo: Cerrado',
      },
      { from: 'user', text: '¿Qué precios tienen?' },
      {
        from: 'bot',
        text: 'Estos son nuestros servicios y precios de referencia:\n• Limpieza dental: Precio según valoración (no publicado en su web); pide tu cotización\n• Blanqueamiento dental: Precio según valoración (no publicado en su web); pide tu cotización\n• Coronas y puentes: Precio según valoración (no publicado en su web); pide tu cotización\n• Implante dental: Precio según valoración (no publicado en su web); pide tu cotización\n• Carillas dentales (E-max y porcelana): Precio según valoración (no publicado en su web); pide tu cotización\n• Diseño digital de sonrisa: Precio según valoración (no publicado en su web); pide tu cotización\n\n¿Te gustaría agendar una cita?',
      },
      { from: 'user', text: 'Quiero agendar una cita' },
      {
        from: 'bot',
        text: '¡Listo, Prueba Landing NextWave! ✅ Registré tu solicitud de cita para Limpieza dental (Sábado por la mañana). La clínica te confirmará por WhatsApp al 6120000001.',
      },
    ],
  },
  {
    id: 'pacifika',
    label: 'Caso Demo 3',
    title: 'Clínica Especializada / Multi-servicio',
    summary:
      'Prueba real: FAQ bilingüe, catálogo multi-servicio sin precios inventados y captura inmediata de cita.',
    href: 'https://recepcionista-dental.apps.grok.bot/c/pacifika_clinica_dental',
    lines: [
      { from: 'user', text: 'Do you speak English? What are your hours and location?' },
      {
        from: 'bot',
        text: 'Yes! We assist international patients and visitors in English. / Sí, atendemos en inglés a pacientes internacionales y visitantes.',
      },
      { from: 'user', text: 'Precios' },
      {
        from: 'bot',
        text: 'Estos son nuestros servicios y precios de referencia:\n• Valoración: Precio según valoración (no publicado en su web); pide tu cotización\n• Limpieza dental: Precio según valoración (no publicado en su web); pide tu cotización\n• Blanqueamiento dental: Precio según valoración (no publicado en su web); pide tu cotización\n• Endodoncia: Precio según valoración (no publicado en su web); pide tu cotización\n• Implantes dentales: Precio según valoración (no publicado en su web); pide tu cotización\n• All-in-four / All-on-six: Precio según valoración (no publicado en su web); pide tu cotización\n• Ortodoncia / brackets estéticos: Precio según valoración (no publicado en su web); pide tu cotización\n• Diseño de sonrisa y carillas: Precio según valoración (no publicado en su web); pide tu cotización\n• Corona de zirconia: Precio según valoración (no publicado en su web); pide tu cotización\n• Odontopediatría: Precio según valoración (no publicado en su web); pide tu cotización\n\n¿Te gustaría agendar una cita?',
      },
      { from: 'user', text: 'Quiero agendar una cita' },
      { from: 'bot', text: '¡Con gusto te ayudo a agendar! 📅 ¿Cuál es tu nombre?' },
      {
        from: 'bot',
        text: '¡Listo, Prueba Landing NextWave! ✅ Registré tu solicitud de cita para Valoración (Viernes por la tarde). La clínica te confirmará por WhatsApp al 6120000002.',
      },
    ],
  },
];

const LiveBotProofs: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32 relative bg-transparent z-10 font-manrope">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl font-light text-white/20 uppercase">04</span>
            <div className="w-px h-8 bg-white/10"></div>
            <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-white/50">
              Pruebas Reales en Vivo
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Pruebas Reales de Nuestros Bots en Acción
          </h2>
          <p className="text-base text-white/50 leading-relaxed max-w-2xl mb-4">
            Demos verificables. Estas tarjetas muestran transcripciones de pruebas interactivas en
            vivo, no testimonios de clientes.
          </p>
          <p className="text-sm font-semibold text-white/70">
            Javier Inguerzon — CEO de NextWave IA
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {demoCases.map(demo => (
            <article
              key={demo.id}
              className="glass-card rounded-[32px] p-6 md:p-8 border-white/10 flex flex-col bg-white/[0.01] group hover:bg-white/[0.03] transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                  {demo.label}
                </span>
                <span className="text-[9px] font-bold px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 uppercase">
                  Prueba interactiva en vivo
                </span>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight mb-3">{demo.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed mb-6">{demo.summary}</p>

              <div className="flex-1 rounded-[24px] border border-white/10 bg-[#010a09] p-4 space-y-3 mb-6">
                {demo.lines.map((line, idx) => (
                  <div
                    key={`${demo.id}-${idx}`}
                    className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      line.from === 'user'
                        ? 'ml-auto bg-white text-black font-medium rounded-br-md'
                        : 'bg-white/[0.06] border border-white/10 text-white/80 rounded-bl-md'
                    }`}
                  >
                    {line.text}
                  </div>
                ))}
              </div>

              <a
                href={demo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-cta-primary group inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-black rounded-full text-sm font-semibold transition-all duration-500"
              >
                <span>Probar esta demo</span>
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveBotProofs;
