import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('supabase client', () => {
  let warnSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
    warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.stubEnv('VITE_SUPABASE_URL', 'https://test.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-anon-key');
  });

  it('does not throw and exports null when Supabase env vars are unset', async () => {
    const module = await import('../supabase');

    expect(module.supabase).toBeNull();
    expect(module.isSupabaseConfigured).toBe(false);
    expect(warnSpy).toHaveBeenCalled();
  });

  it('creates a client when Supabase env vars are present', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://test.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-anon-key');

    const module = await import('../supabase');

    expect(module.supabase).not.toBeNull();
    expect(module.isSupabaseConfigured).toBe(true);
  });
});
