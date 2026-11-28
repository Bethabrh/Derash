export function L(en, am) {
  return { en, am };
}

export function pickLocale(value, language = 'en') {
  if (value == null) {
    return '';
  }
  if (typeof value === 'string') {
    return value;
  }
  return value[language] || value.en || value.am || '';
}

export function formatMessage(template, values = {}) {
  return String(template).replace(/\{(\w+)\}/g, (_, key) =>
    values[key] == null ? '' : String(values[key])
  );
}
