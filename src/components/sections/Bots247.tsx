import React from 'react';

const DEMO_URL = 'https://recepcionista-dental.apps.grok.bot';

const strengths = [
  {
    title: 'Bilingüe en menos de 2 segundos',
    desc: 'Responde en español e inglés, de día y de noche, en menos de 2 segundos.',
  },
  {
    title: 'Citas y leads fuera de horario',
    desc: 'Captura solicitudes de cita y datos de contacto cuando el negocio ya cerró.',
  },
  {
    title: 'Cero alucinaciones',
    desc: 'Contesta solo con los datos oficiales verificados de cada negocio. Si un precio no está publicado, no lo inventa.',
  },
];

const Bots247: React.FC = () => {
  return (
    <section
      id="bots-247"
      className="py-20 md:py-32 relative bg-transparent z-10 font-manrope overflow-hidden"
    >
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl font-light text-white/20 uppercase">02</span>
            <div className="w-px h-8 bg-white/10"></div>
            <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-white/50">
              Bots y Recepcionista Virtual 24/7
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Bots y Recepcionista Virtual 24/7
          </h2>
          <p className="text-base text-white/50 leading-relaxed max-w-2xl">
            Automatizamos la atención de clínicas y negocios con un recepcionista virtual que
            responde, califica y captura citas mientras tu equipo descansa o atiende pacientes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 items-stretch mb-6">
          <div className="space-y-6">
            <div className="grid gap-4">
              {strengths.map(item => (
                <div
                  key={item.title}
                  className="glass-card rounded-[32px] p-8 border-white/10 bg-white/[0.01] group hover:bg-white/[0.03] transition-all duration-300"
                >
                  <h3 className="text-lg font-bold text-white tracking-tight mb-2">{item.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="glass-card rounded-[40px] p-8 md:p-10 border-white/10 bg-white/[0.01] relative overflow-hidden">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-[10px] font-bold tracking-[0.2em] text-amber-400 uppercase mb-6">
                Instalación gratis para las primeras 3 clínicas / negocios
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end gap-6 mb-8">
                <div>
                  <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">
                    Instalación única
                  </div>
                  <div className="text-3xl font-bold text-white tracking-tighter">$2,490 MXN</div>
                </div>
                <div className="hidden sm:block w-px h-12 bg-white/10"></div>
                <div>
                  <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">
                    Mensualidad
                  </div>
                  <div className="text-3xl font-bold text-white tracking-tighter">
                    $890 MXN
                    <span className="text-base text-white/40 font-semibold">/mes</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-white/50 mb-8">
                Precio transparente, sin contrato forzoso. El desarrollo web permanece disponible
                como servicio complementario.
              </p>
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-cta-primary group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-black rounded-full text-sm font-semibold transition-all duration-500"
              >
                <span>Abrir demo interactiva</span>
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
            </div>
          </div>

          {/* Mockup del widget en acción */}
          <div className="glass-card rounded-[40px] border-white/10 bg-white/[0.01] p-6 md:p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
                  Vista previa del chat
                </div>
                <div className="text-lg font-bold text-white mt-1">Recepcionista virtual 24/7</div>
              </div>
              <span className="text-[9px] font-bold px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                En línea
              </span>
            </div>

            <div className="flex-1 rounded-[28px] border border-white/10 bg-[#010a09] overflow-hidden flex flex-col min-h-[420px]">
              <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3 bg-white/[0.03]">
                <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-xs font-bold text-white">
                  RV
                </div>
                <div>
                  <div className="text-sm font-bold text-white">
                    Asistente de Marina Dental Mazatlan
                  </div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest">
                    Español e inglés · demo en vivo
                  </div>
                </div>
              </div>

              <div className="flex-1 p-5 space-y-3">
                <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white/[0.06] border border-white/10 px-4 py-3 text-sm text-white/80 leading-relaxed">
                  ¡Hola! Soy el asistente virtual de Marina Dental Mazatlan. Puedo darte información
                  de servicios, horarios y ubicación, o ayudarte a agendar tu cita.
                </div>
                <div className="max-w-[80%] ml-auto rounded-2xl rounded-br-md bg-white text-black px-4 py-3 text-sm font-medium">
                  ¿Cuál es su horario?
                </div>
                <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white/[0.06] border border-white/10 px-4 py-3 text-sm text-white/80 leading-relaxed whitespace-pre-line">
                  {`Nuestro horario es:
• Lunes a Sábado: 9:00 - 19:00
• Domingo: Cerrado`}
                </div>
                <div className="max-w-[80%] ml-auto rounded-2xl rounded-br-md bg-white text-black px-4 py-3 text-sm font-medium">
                  Do you speak English?
                </div>
                <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white/[0.06] border border-white/10 px-4 py-3 text-sm text-white/80 leading-relaxed">
                  Yes! We assist international patients and visitors in English. / Sí, atendemos en
                  inglés a pacientes internacionales y visitantes.
                </div>
              </div>

              <div className="px-4 py-3 border-t border-white/10 flex items-center gap-3">
                <div className="flex-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs text-white/30">
                  Escribe en español o inglés…
                </div>
                <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center text-sm">
                  ➤
                </div>
              </div>
            </div>

            <p className="text-[10px] text-white/30 uppercase tracking-widest mt-4">
              Transcripción real de la demo Marina Dental Mazatlan
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bots247;
