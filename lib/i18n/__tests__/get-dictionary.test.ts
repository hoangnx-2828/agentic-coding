import { describe, it, expect } from 'vitest';
import { getDictionary } from '../get-dictionary';

describe('i18n/getDictionary', () => {
  it('loads Vietnamese dictionary for "vi"', async () => {
    const dict = await getDictionary('vi');
    expect(dict.login.title).toBe('ROOT FURTHER');
    expect(dict.login.subtitle).toContain('SAA 2025');
  });

  it('loads English dictionary for "en"', async () => {
    const dict = await getDictionary('en');
    expect(dict.login.title).toBe('ROOT FURTHER');
    expect(dict.login.subtitle).toContain('SAA 2025');
  });

  it('Vietnamese dict has all required login fields', async () => {
    const dict = await getDictionary('vi');
    expect(dict.login).toHaveProperty('title');
    expect(dict.login).toHaveProperty('subtitle');
    expect(dict.login).toHaveProperty('tagline');
    expect(dict.login).toHaveProperty('googleButton');
    expect(dict.login).toHaveProperty('loading');
    expect(dict.login).toHaveProperty('error');
    expect(dict.login).toHaveProperty('footer');
  });

  it('English dict has all required login fields', async () => {
    const dict = await getDictionary('en');
    expect(dict.login).toHaveProperty('title');
    expect(dict.login).toHaveProperty('subtitle');
    expect(dict.login).toHaveProperty('tagline');
    expect(dict.login).toHaveProperty('googleButton');
    expect(dict.login).toHaveProperty('loading');
    expect(dict.login).toHaveProperty('error');
    expect(dict.login).toHaveProperty('footer');
  });

  it('Vietnamese dict has language labels', async () => {
    const dict = await getDictionary('vi');
    expect(dict.language.vi).toBe('VN');
    expect(dict.language.en).toBe('EN');
  });

  it('English dict has language labels', async () => {
    const dict = await getDictionary('en');
    expect(dict.language.vi).toBe('VN');
    expect(dict.language.en).toBe('EN');
  });

  it('falls back to Vietnamese for unknown locale', async () => {
    const dict = await getDictionary('fr' as any);
    expect(dict.login.title).toBe('ROOT FURTHER');
  });
});
