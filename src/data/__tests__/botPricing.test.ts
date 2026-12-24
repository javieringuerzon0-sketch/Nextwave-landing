import { describe, it, expect } from 'vitest';
import { DEMO_URL, WHATSAPP_NUMBER, botPlans, whatsappUrl } from '../botPricing';

describe('botPricing data', () => {
  it('defines the three NextWave IA bot plans with monthly prices', () => {
    expect(botPlans).toHaveLength(3);
    expect(botPlans.map(plan => plan.name)).toEqual([
      'Recepcionista Web 24/7',
      'Omnicanal Web + WhatsApp',
      'Automatización Pro + Agenda',
    ]);
    expect(botPlans.map(plan => plan.monthlyPrice)).toEqual(['890', '1,580', '1,980']);
    expect(botPlans[1].featured).toBe(true);
    expect(botPlans[1].badge).toBe('MÁS POPULAR');
  });

  it('builds WhatsApp links that name the selected plan', () => {
    botPlans.forEach(plan => {
      const url = whatsappUrl(plan.whatsappMessage);
      expect(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`)).toBe(true);
      expect(decodeURIComponent(url)).toContain(plan.name);
    });
  });

  it('points the live demo to the public receptionist app', () => {
    expect(DEMO_URL).toBe('https://recepcionista-dental.apps.grok.bot');
  });
});
