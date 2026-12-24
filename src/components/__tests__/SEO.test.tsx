import { describe, it, expect } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import SEO from '../SEO';

describe('SEO Component', () => {
  it('should render with default values', () => {
    const { container } = render(
      <HelmetProvider>
        <SEO />
      </HelmetProvider>
    );

    expect(container).toBeTruthy();
  });

  it('should use custom title when provided', async () => {
    const customTitle = 'Custom Page Title';

    render(
      <HelmetProvider>
        <SEO title={customTitle} />
      </HelmetProvider>
    );

    await waitFor(() => {
      expect(document.title).toBe(customTitle);
    });
  });

  it('should accept custom description', async () => {
    const customDescription = 'Custom description text';

    render(
      <HelmetProvider>
        <SEO description={customDescription} />
      </HelmetProvider>
    );

    await waitFor(() => {
      const metaDescription = document.querySelector('meta[name="description"]');
      expect(metaDescription?.getAttribute('content')).toBe(customDescription);
    });
  });

  it('should set Open Graph meta tags', async () => {
    const ogTitle = 'OG Title';
    const ogDescription = 'OG Description';
    const ogUrl = 'https://example.com';

    render(
      <HelmetProvider>
        <SEO title={ogTitle} description={ogDescription} url={ogUrl} />
      </HelmetProvider>
    );

    await waitFor(() => {
      const ogTitleMeta = document.querySelector('meta[property="og:title"]');
      const ogDescMeta = document.querySelector('meta[property="og:description"]');
      const ogUrlMeta = document.querySelector('meta[property="og:url"]');

      expect(ogTitleMeta?.getAttribute('content')).toBe(ogTitle);
      expect(ogDescMeta?.getAttribute('content')).toBe(ogDescription);
      expect(ogUrlMeta?.getAttribute('content')).toBe(ogUrl);
    });
  });

  it('should set Twitter Card meta tags', async () => {
    const twitterTitle = 'Twitter Title';

    render(
      <HelmetProvider>
        <SEO title={twitterTitle} />
      </HelmetProvider>
    );

    await waitFor(() => {
      const twitterTitleMeta = document.querySelector('meta[name="twitter:title"]');
      const twitterCardMeta = document.querySelector('meta[name="twitter:card"]');

      expect(twitterTitleMeta?.getAttribute('content')).toBe(twitterTitle);
      expect(twitterCardMeta?.getAttribute('content')).toBe('summary_large_image');
    });
  });

  it('should set canonical URL', async () => {
    const canonicalUrl = 'https://example.com/page';

    render(
      <HelmetProvider>
        <SEO url={canonicalUrl} />
      </HelmetProvider>
    );

    await waitFor(() => {
      const canonicalLink = document.querySelector('link[rel="canonical"]');
      expect(canonicalLink?.getAttribute('href')).toBe(canonicalUrl);
    });
  });
});
