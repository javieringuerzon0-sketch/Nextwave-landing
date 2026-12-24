import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
  keywords?: string;
}

const SEO: React.FC<SEOProps> = ({
  title = 'NextWave IA - Bots 24/7 y Automatización de Procesos en México',
  description = 'NextWave IA automatiza procesos de negocio con bots y recepcionistas virtuales 24/7 en español e inglés. Desarrollo web disponible como servicio complementario.',
  image = 'https://nextwave-ia-landing.vercel.app/og-image.png',
  url = 'https://nextwave-ia-landing.vercel.app',
  type = 'website',
  keywords = 'automatización digital, bots 24/7, recepcionista virtual, inteligencia artificial, NextWave IA, México, desarrollo web, transformación digital',
}) => {
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <html lang="es" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph Meta Tags (Facebook, LinkedIn) */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="NextWave IA" />
      <meta property="og:locale" content="es_MX" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content="@nextwaveia" />

      {/* Additional SEO Meta Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="NextWave IA" />
      <meta name="language" content="Spanish" />
      <meta name="geo.region" content="MX" />
      <meta name="geo.placename" content="México" />

      {/* Canonical URL */}
      <link rel="canonical" href={url} />

      {/* Favicon */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

      {/* Theme Color */}
      <meta name="theme-color" content="#000000" />
    </Helmet>
  );
};

export default SEO;
