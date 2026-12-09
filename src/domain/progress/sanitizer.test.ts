import { describe, expect, it } from 'vitest';
import { hasDisallowedNameChars, sanitizeStudentName } from './sanitizer';

describe('sanitizer', () => {
  it('preserves Spanish letters, accents, numbers, spaces, and hyphens', () => {
    expect(sanitizeStudentName('María José-2')).toBe('María José-2');
    expect(hasDisallowedNameChars('María José-2')).toBe(false);
  });

  it('strips HTML tags and disallowed symbols, collapses whitespace, and caps at 32 chars', () => {
    expect(sanitizeStudentName('<script>Ana   Pérez!</script>')).toBe('scriptAna Pérezscript');
    expect(hasDisallowedNameChars('<script>')).toBe(true);

    const longName = 'A'.repeat(50);
    expect(sanitizeStudentName(longName)).toHaveLength(32);
  });
});
