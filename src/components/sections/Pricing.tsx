import React from 'react';
import { DEMO_URL, WEB_DEV_WHATSAPP_MESSAGE, botPlans, whatsappUrl } from '../../data/botPricing';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="relative py-24 bg-transparent overflow-hidden font-manrope">
      {/* Sutiles resplandores de fondo */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold tracking-[0.2em] text-cyan-400 uppercase">
            <span className="w-1 h-1 rounded-full bg-cyan-400" />
            Inversión Inteligente
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white font-manrope">
            Planes de Bots 24/7 y Automatización
          </h2>
          <p className="text-sm text-white/40 max-w-2xl mx-auto tracking-wide leading-relaxed">
            Recepcionistas virtuales y automatización de procesos para clínicas y negocios. Precios
            claros, sin contratos forzosos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {botPlans.map(plan => (
            <div
              key={plan.id}
              className={`group relative flex flex-col h-full overflow-hidden rounded-[28px] border p-7 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 ${
                plan.featured
                  ? 'border-amber-500/30 bg-white/[0.04] shadow-[0_20px_40px_-15px_rgba(251,191,36,0.1)]'
                  : 'border-white/5 bg-white/[0.02] hover:border-white/10'
              }`}
            >
              {/* Efecto de luz interna en hover */}
              <div
                className="absolute -right-10 -top-10 w-40 h-40 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ backgroundColor: plan.accentColor }}
              />

              <div className="relative flex justify-between items-start gap-4 mb-4">
                <div
                  className={`flex items-center justify-center w-7 h-7 rounded-full border text-[10px] font-bold ${
                    plan.featured
                      ? 'border-amber-500/50 text-amber-400 bg-amber-500/10'
                      : 'border-white/20 text-white/60 bg-white/5'
                  }`}
                >
                  {plan.id}
                </div>

                <div className="text-right shrink-0">
                  <div className="text-3xl font-bold text-white tracking-tighter">
                    ${plan.monthlyPrice}
                  </div>
                  <div className="text-[10px] font-bold text-white/50 tracking-widest mt-0.5">
                    MXN/MES
                  </div>
                </div>
              </div>

              <h3
                className={`text-lg font-bold tracking-wide leading-snug mb-4 ${plan.featured ? 'text-amber-400' : 'text-white'}`}
              >
                {plan.name}
              </h3>

              <div className="flex flex-wrap gap-2 mb-5 content-start">
                {plan.badge && (
                  <span className="px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/20">
                    {plan.badge}
                  </span>
                )}
                <span
                  className={`px-2.5 py-1 rounded-2xl text-[9px] font-bold uppercase tracking-wider border leading-relaxed ${
                    plan.featured
                      ? 'border-amber-500/20 text-amber-500 bg-amber-500/5'
                      : 'border-white/10 text-white/55 bg-white/5'
                  }`}
                >
                  • {plan.audience}
                </span>
              </div>

              <div className="mb-6 space-y-2">
                <p className="text-xs text-white/60 leading-relaxed">
                  Instalación única:{' '}
                  <span className="text-white/90 font-semibold">${plan.setupPrice} MXN</span>
                </p>
                {plan.setupPromo && (
                  <p
                    className={`text-[11px] leading-relaxed ${
                      plan.featured ? 'text-amber-400/80' : 'text-cyan-400/80'
                    }`}
                  >
                    {plan.setupPromo}
                  </p>
                )}
                <p className="text-[11px] text-white/55 leading-relaxed">{plan.includes}</p>
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45 mb-4">
                Qué obtiene
              </p>

              <ul className="flex-1 space-y-3.5 mb-8">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-start gap-3">
                    <div
                      className={`mt-1 h-3.5 w-3.5 flex items-center justify-center shrink-0 ${
                        plan.featured ? 'text-amber-400' : 'text-cyan-400'
                      }`}
                    >
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-white/70 font-medium leading-snug">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 mt-auto">
                <a
                  href={whatsappUrl(plan.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full py-4 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 text-center ${
                    plan.featured
                      ? 'bg-amber-400 text-black hover:bg-amber-300 shadow-lg shadow-amber-500/20'
                      : 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  Cotizar por WhatsApp
                </a>
                <a
                  href={DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 text-center border border-white/10 text-white/70 hover:text-white hover:bg-white/5"
                >
                  Probar demo en vivo
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[28px] border border-white/10 bg-white/[0.03] p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400">
              Servicio complementario
            </p>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
              ¿Aún no tienes web o quieres renovar la tuya?
            </h3>
            <p className="text-sm text-white/60 leading-relaxed">
              También diseñamos landing pages y sitios a medida — cotiza por WhatsApp
            </p>
          </div>
          <a
            href={whatsappUrl(WEB_DEV_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white/90 transition-all duration-300 shrink-0"
          >
            WhatsApp +52 612 289 3294
          </a>
        </div>

        <div className="mt-20 text-center">
          <p className="text-[10px] text-white/10 uppercase tracking-[0.4em] font-black transition-all duration-500 hover:text-white/80 hover:tracking-[0.6em] cursor-default">
            NextWave IA • No hay cuotas ocultas • Facturación disponible
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
