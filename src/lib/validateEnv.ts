/**
 * Valida variables de entorno al iniciar la app.
 * Las variables de Supabase son opcionales: si faltan, se registra un warning
 * y la landing page sigue renderizando.
 */

interface EnvVars {
  VITE_SUPABASE_URL?: string;
  VITE_SUPABASE_ANON_KEY?: string;
  VITE_SENTRY_DSN?: string;
}

function isMissing(value?: string): boolean {
  return !value || value.trim() === '';
}

export function validateEnv(): void {
  const env: EnvVars = {
    VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
    VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY,
    VITE_SENTRY_DSN: import.meta.env.VITE_SENTRY_DSN,
  };

  // Supabase es opcional para que la landing page siempre pueda montar
  const optionalSupabase: (keyof EnvVars)[] = ['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY'];
  const missingSupabase = optionalSupabase.filter(key => isMissing(env[key]));

  if (missingSupabase.length > 0) {
    console.warn(
      `Missing optional environment variables: ${missingSupabase.join(', ')}. The landing page will render, but Supabase features are disabled.`
    );
  }

  // Variables opcionales (warning si no están)
  const optional: (keyof EnvVars)[] = ['VITE_SENTRY_DSN'];
  const missingOptional = optional.filter(key => isMissing(env[key]));

  if (missingOptional.length > 0 && import.meta.env.PROD) {
    console.warn(`
⚠️  ADVERTENCIA: Variables de entorno opcionales faltantes:
${missingOptional.map(v => `   - ${v}`).join('\n')}

Estas variables son opcionales pero recomendadas para producción.
    `);
  }

  // Log de confirmación en desarrollo
  if (import.meta.env.DEV && missingSupabase.length === 0) {
    console.log('✅ Variables de entorno validadas correctamente');
  }
}
