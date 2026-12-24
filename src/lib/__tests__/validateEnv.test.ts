import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { validateEnv } from '../validateEnv';

describe('validateEnv', () => {
  let warnSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.unstubAllEnvs();
    warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.stubEnv('VITE_SUPABASE_URL', 'https://test.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-anon-key');
  });

  it('should pass validation with all required variables', () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://test.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-key');

    expect(() => validateEnv()).not.toThrow();
  });

  it('should not throw when VITE_SUPABASE_URL is missing', () => {
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-key');

    expect(() => validateEnv()).not.toThrow();
    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('VITE_SUPABASE_URL'));
  });

  it('should not throw when VITE_SUPABASE_ANON_KEY is missing', () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://test.supabase.co');

    expect(() => validateEnv()).not.toThrow();
    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('VITE_SUPABASE_ANON_KEY'));
  });

  it('should not throw when both Supabase variables are unset', () => {
    expect(() => validateEnv()).not.toThrow();
    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining('VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY')
    );
  });

  it('should not throw when optional variables are missing', () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://test.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-key');

    expect(() => validateEnv()).not.toThrow();
  });
});
