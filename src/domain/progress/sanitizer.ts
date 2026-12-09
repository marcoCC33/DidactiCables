export function sanitizeStudentName(raw: string): string {
  return raw
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s{2,}/g, ' ')
    .slice(0, 32);
}

export function hasDisallowedNameChars(raw: string): boolean {
  return /[^\p{L}\p{N}\s-]/u.test(raw);
}
