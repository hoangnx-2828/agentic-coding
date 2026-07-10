/**
 * Community-standards validator — the CONTENT-checkable subset of the /standards
 * rules (1,2,3,4,5,7,9). Behavioural rules that need history/timing/analytics
 * (6 duplicate burst, 8 send velocity, 10 heart spike) live in `spam-guard.ts`.
 *
 * A kudo tripping ANY rule is blocked at submit/update (composer shows the
 * blurred warning); nothing violating is written. These are diacritic-aware
 * heuristics — strong on the objective rules (5 email/phone, 7 length, 9
 * gibberish) and best-effort on the fuzzy ones (1,2,3,4, address/family), tuned
 * for precision so real praise is not blocked.
 *
 * Vietnamese subtlety: profanity is matched WITH diacritics + whole-word Unicode
 * boundaries, because stripping diacritics collapses slurs onto everyday words
 * (lồn→"lớn"/"lồng", cặc→"các", đĩ→"đĩa", đéo→"dẻo") and would flag clean text.
 */

/** lowercase, keep diacritics — for profanity where accents disambiguate slurs. */
const toLower = (s: string) => s.toLowerCase().replace(/\s+/g, " ");
/** lowercase + strip Vietnamese diacritics (+ đ→d) — for multi-syllable phrases. */
const toAscii = (s: string) =>
  toLower(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Unicode word boundaries that work around accented letters (\b does not).
const NOT_WORD_BEFORE = "(?<![\\p{L}\\p{N}])";
const NOT_WORD_AFTER = "(?![\\p{L}\\p{N}])";

/** Match any term with a leading boundary (prefix — catches inflections like "fucking"). */
const matchPrefix = (text: string, terms: string[]) =>
  new RegExp(`${NOT_WORD_BEFORE}(?:${terms.map(escapeRe).join("|")})`, "u").test(text);
/** Match any term as a whole word (both boundaries — avoids lồng⊃lồn false hits). */
const matchWhole = (text: string, terms: string[]) =>
  new RegExp(`${NOT_WORD_BEFORE}(?:${terms.map(escapeRe).join("|")})${NOT_WORD_AFTER}`, "u").test(text);

/** Rule 1 — profanity. VN slurs keep diacritics + whole-word; EN allows inflections. */
const VN_PROFANITY = ["đụ má", "địt", "đéo", "đĩ", "cặc", "lồn", "óc chó", "ngu vãi", "chết mẹ", "vãi lồn"];
const EN_PROFANITY = ["fuck", "shit", "bitch", "asshole", "stupid idiot", "moron"];
// "dm" dropped: it whole-word-matches the very common English "DM me"
// (direct-message) in otherwise-clean praise. Kept abbreviations are unambiguous.
const ABBREV_PROFANITY = ["vcl", "vl", "clmm"];

/** Rule 2 — politics / religion / gender-discrimination (ascii phrases). */
const SENSITIVE_TOPICS = [
  "chinh tri", "dang phai", "ton giao", "phan biet gioi tinh", "phan biet chung toc", "ky thi",
  "politics", "religion", "racist", "sexist",
];

/** Rule 3 — confidential business figures (keywords + money amounts). */
const CONFIDENTIAL = [
  "doanh thu", "hop dong", "kpi", "ma du an", "so tai khoan", "khach hang so",
  "revenue", "contract value", "profit margin", "account number",
];
// "dong" dropped: diacritic-folding collapses the currency "đồng" onto the very
// common compounds đồng nghiệp/đồng đội/đồng hành (colleague/teammate), so
// "10 đồng nghiệp" would falsely match. Real amounts still caught by triệu/tỷ/vnd/usd/$.
const MONEY = /\d[\d.,]*\s*(?:trieu|ty|vnd|usd)/;
const DOLLAR = /\$\s*\d|\d\s*(?:\$|usd)/;

/** Rule 4 — external partner / customer / organisation mentions. */
const EXTERNAL = ["doi tac", "khach hang", "nha cung cap", "partner", "vendor", "supplier"];
const CORP_SUFFIX = /(?<![\p{L}\p{N}])(?:inc|corp|corporation|co\.?,? ?ltd|ltd|jsc|gmbh|llc|pte)(?![\p{L}\p{N}])/iu;

/** Rule 5 — personal info (address / family / national-ID phrases + email/phone). */
const PERSONAL = [
  "dia chi", "so nha", "vo toi", "chong toi", "con trai", "con gai", "nguoi yeu",
  "cmnd", "cccd", "can cuoc",
];
const EMAIL = /[\w.+-]+@[\w-]+\.[\w.]+/;
// Left boundary (?<!\d) too, so a longer digit run (order/reference code) that
// merely CONTAINS a 10-digit phone-shaped substring is not a false positive.
const PHONE = /(?<!\d)(?:\+84|0)\d{9,10}(?!\d)/;

export interface StandardsCheck {
  ok: boolean;
  /** Rule numbers (per /standards) that the content tripped. */
  violations: number[];
}

/** Validate badge + message against the machine-checkable content standards. */
export function checkCommunityStandards(badge: string, message: string): StandardsCheck {
  const raw = `${badge}\n${message}`;
  const lower = toLower(raw);
  const ascii = toAscii(raw);
  const violations: number[] = [];

  if (matchWhole(lower, VN_PROFANITY) || matchPrefix(ascii, EN_PROFANITY) || matchWhole(ascii, ABBREV_PROFANITY)) {
    violations.push(1);
  }
  if (matchPrefix(ascii, SENSITIVE_TOPICS)) violations.push(2);
  if (matchPrefix(ascii, CONFIDENTIAL) || MONEY.test(ascii) || DOLLAR.test(ascii)) violations.push(3);
  if (matchPrefix(ascii, EXTERNAL) || CORP_SUFFIX.test(raw)) violations.push(4);
  if (matchPrefix(ascii, PERSONAL) || EMAIL.test(raw) || PHONE.test(raw)) violations.push(5);

  // Rule 7 — too short / no context (< 30 chars of actual content).
  if (message.trim().length < 30) violations.push(7);

  // Rule 9 — punctuation-only / no meaningful characters.
  if (message.trim().length > 0 && !/[\p{L}\p{N}]/u.test(message)) violations.push(9);

  return { ok: violations.length === 0, violations };
}
