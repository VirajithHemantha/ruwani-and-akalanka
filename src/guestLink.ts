// Personalized links: {baseURL}/{guestName}, plus ?p=<prefix> when a title is needed.
//   Dear + Sanjaya   -> /sanjaya
//   Mr. + Sanjaya    -> /sanjaya?p=mr
//   Family + Sanjaya -> /sanjaya?p=family

export const PREFIXES = [
  { label: 'Mr.', code: 'mr' },
  { label: 'Mrs.', code: 'mrs' },
  { label: 'Miss', code: 'miss' },
  { label: 'Mr. & Mrs.', code: 'mr-mrs' },
  { label: 'Family', code: 'family' },
  { label: 'Dear', code: '' },
] as const;

export type Prefix = (typeof PREFIXES)[number];

const RESERVED = ['admin', 'index.html'];

const titleCase = (value: string) =>
  value.replace(/(^|\s)(\p{L})/gu, (_, space: string, letter: string) => space + letter.toUpperCase());

/** Collapses whitespace and capitalises names typed entirely in lowercase. */
export const normalizeName = (raw: string) => {
  const name = raw.trim().replace(/\s+/g, ' ');
  return name === name.toLowerCase() ? titleCase(name) : name;
};

/** "Dear" adds nothing here: the greeting already starts with it. */
export const displayName = (name: string, prefix: Prefix) => {
  if (prefix.code === 'family') return `${name} and Family`;
  if (prefix.code === '') return name;
  return `${prefix.label} ${name}`;
};

// encodeURIComponent leaves some punctuation alone, but chat apps can cut a link short at it.
const encodeSegment = (value: string) =>
  encodeURIComponent(value).replace(
    /[!'()*~]|[._-]+$/g,
    (match) => [...match].map((c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`).join(''),
  );

export const buildGuestLink = (baseUrl: string, rawName: string, prefix: Prefix) => {
  const name = normalizeName(rawName);
  const lower = name.toLowerCase();
  // Lowercase only when the capitals can be restored exactly ("S. de Silva" keeps its own).
  const slug = titleCase(lower) === name && !RESERVED.includes(lower) ? lower : name;
  const query = prefix.code ? `?p=${prefix.code}` : '';
  return `${baseUrl.replace(/\/+$/, '')}/${encodeSegment(slug)}${query}`;
};

/** Reads the guest's display name from the current URL, or null for the general invitation. */
export const readGuest = (pathname: string, search: string): string | null => {
  const segment = pathname.replace(/^\/+|\/+$/g, '');
  if (!segment || segment.includes('/') || RESERVED.includes(segment)) return null;
  try {
    const name = normalizeName(decodeURIComponent(segment)).slice(0, 80);
    if (!name) return null;
    const code = new URLSearchParams(search).get('p') ?? '';
    const prefix = PREFIXES.find((p) => p.code === code) ?? PREFIXES[PREFIXES.length - 1];
    return displayName(name, prefix);
  } catch {
    return null;
  }
};

export const inviteSentence = (guest: string) =>
  `We cordially invite ${guest} to celebrate our special day with us.`;
