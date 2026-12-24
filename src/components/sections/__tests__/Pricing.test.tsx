import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Pricing from '../Pricing';
import { DEMO_URL, botPlans, whatsappUrl } from '../../../data/botPricing';

describe('Pricing section', () => {
  it('renders the three AI bot and automation plans with exact prices', () => {
    render(<Pricing />);

    expect(
      screen.getByRole('heading', { name: /Planes de Bots 24\/7 y Automatización/i })
    ).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Recepcionista Web 24/7' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Omnicanal Web + WhatsApp' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Automatización Pro + Agenda' })
    ).toBeInTheDocument();

    expect(screen.getByText('$890')).toBeInTheDocument();
    expect(screen.getByText('$1,580')).toBeInTheDocument();
    expect(screen.getByText('$1,980')).toBeInTheDocument();
    expect(screen.getAllByText(/MXN\/MES/i)).toHaveLength(3);

    expect(screen.getByText('MÁS POPULAR')).toBeInTheDocument();
    expect(screen.getByText(/Para clínicas, consultorios y negocios locales/i)).toBeInTheDocument();
    expect(screen.getByText(/Para negocios que cierran por WhatsApp/i)).toBeInTheDocument();
    expect(screen.getByText(/Para clínicas multi-doctor o alto volumen/i)).toBeInTheDocument();
  });

  it('lists concrete deliverables for each plan', () => {
    render(<Pricing />);

    expect(
      screen.getByText(/Recepcionista virtual 24\/7 instalada en tu sitio web/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/nunca inventa precios/i)).toBeInTheDocument();
    expect(screen.getByText(/WhatsApp Business API/i)).toBeInTheDocument();
    expect(screen.getByText(/Google Calendar o Cal.com/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Soporte prioritario y optimización continua del embudo/i)
    ).toBeInTheDocument();
  });

  it('does not show the old web-only pricing tiers', () => {
    render(<Pricing />);

    expect(screen.queryByText('ECONÓMICO')).not.toBeInTheDocument();
    expect(screen.queryByText('NEGOCIOS')).not.toBeInTheDocument();
    expect(screen.queryByText('WEB PRO PLUS')).not.toBeInTheDocument();
    expect(screen.queryByText('$5,550')).not.toBeInTheDocument();
    expect(screen.queryByText('$8,800')).not.toBeInTheDocument();
    expect(screen.queryByText('$17,799')).not.toBeInTheDocument();
  });

  it('opens WhatsApp with a prefilled message naming each plan and links the live demo', () => {
    render(<Pricing />);

    botPlans.forEach(plan => {
      const cta = screen
        .getAllByRole('link', { name: /Cotizar por WhatsApp/i })
        .find(link => link.getAttribute('href')?.includes(encodeURIComponent(plan.name)));
      expect(cta).toBeTruthy();
      expect(cta).toHaveAttribute('href', whatsappUrl(plan.whatsappMessage));
      expect(cta?.getAttribute('href')).toContain('wa.me/526122893294');
    });

    const demoLinks = screen.getAllByRole('link', { name: /Probar demo en vivo/i });
    expect(demoLinks).toHaveLength(3);
    demoLinks.forEach(link => {
      expect(link).toHaveAttribute('href', DEMO_URL);
    });
  });

  it('keeps web development available as a complementary WhatsApp quote', () => {
    render(<Pricing />);

    expect(screen.getByText(/¿Aún no tienes web o quieres renovar la tuya\?/i)).toBeInTheDocument();
    expect(
      screen.getByText(/También diseñamos landing pages y sitios a medida — cotiza por WhatsApp/i)
    ).toBeInTheDocument();

    const webCta = screen.getByRole('link', { name: /WhatsApp \+52 612 289 3294/i });
    expect(webCta.getAttribute('href')).toContain('wa.me/526122893294');
    expect(webCta.getAttribute('href')).toContain(encodeURIComponent('landing page'));
  });
});
