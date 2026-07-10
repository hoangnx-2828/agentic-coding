import { describe, it, expect } from 'vitest';
import { isLocale, defaultLocale, locales } from '../config';

describe('i18n/config', () => {
  describe('isLocale', () => {
    it('returns true for "vi"', () => {
      expect(isLocale('vi')).toBe(true);
    });

    it('returns true for "en"', () => {
      expect(isLocale('en')).toBe(true);
    });

    it('returns false for unsupported locales', () => {
      expect(isLocale('fr')).toBe(false);
      expect(isLocale('de')).toBe(false);
      expect(isLocale('zh')).toBe(false);
    });

    it('returns false for undefined', () => {
      expect(isLocale(undefined)).toBe(false);
    });

    it('returns false for null', () => {
      expect(isLocale(null)).toBe(false);
    });

    it('returns false for empty string', () => {
      expect(isLocale('')).toBe(false);
    });
  });

  describe('defaultLocale', () => {
    it('is set to "vi"', () => {
      expect(defaultLocale).toBe('vi');
    });
  });

  describe('locales', () => {
    it('includes "vi" and "en"', () => {
      expect(locales).toContain('vi');
      expect(locales).toContain('en');
    });

    it('has exactly 2 supported locales', () => {
      expect(locales.length).toBe(2);
    });
  });
});
