// Returns the version of a text for the current language.
// Plain strings pass through, so names like "ERStorage" don't need three copies.
export function pick(value, lang) {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value[lang] ?? value.en
  return value
}
