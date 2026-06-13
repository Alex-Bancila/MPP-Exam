export type Language = 'en' | 'ro' | 'hu' | 'de' | 'fr';

export const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'en', label: 'English',  flag: '🇬🇧' },
  { code: 'ro', label: 'Română',   flag: '🇷🇴' },
  { code: 'hu', label: 'Magyar',   flag: '🇭🇺' },
  { code: 'de', label: 'Deutsch',  flag: '🇩🇪' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
];

const cache = new Map<string, string>();

async function callTranslate(text: string, from: Language, to: Language): Promise<string> {
  const key = `${from}|${to}:${text}`;
  if (cache.has(key)) return cache.get(key)!;

  const url =
    `https://translate.googleapis.com/translate_a/single` +
    `?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(text)}`;

  try {
    const res = await fetch(url);
    if (!res.ok) return text;
    const json = await res.json();
    // Response: [ [ ["translated chunk", "source chunk", ...], ... ], ... ]
    const translated = (json[0] as [string][]).map(item => item[0]).join('');
    cache.set(key, translated);
    return translated;
  } catch {
    return text;
  }
}

export async function translateText(
  text: string,
  to: Language,
  from: Language = 'en',
): Promise<string> {
  if (to === from || !text.trim()) return text;
  return callTranslate(text, from, to);
}

export async function translateParagraphs(
  text: string,
  to: Language,
  from: Language = 'en',
): Promise<string> {
  if (to === from) return text;
  const paragraphs = text.split('\n\n');
  const results = await Promise.all(paragraphs.map(p => callTranslate(p, from, to)));
  return results.join('\n\n');
}
