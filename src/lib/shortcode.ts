export function isValidShortcode(s: string) {
  return /^[a-z0-9]{3,16}$/.test(s);
}

export function generateShortcode(existing: Set<string>): string {
  for (let i = 0; i < 200; i++) {
    const c = (Date.now().toString(36) + Math.random().toString(36).slice(2, 6)).slice(0, 8);
    if (!existing.has(c)) return c;
  }
  throw new Error('could not generate unique shortcode');
}
