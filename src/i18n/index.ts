import ja from './ja';
import en from './en';
import zh from './zh';
import hi from './hi';
import es from './es';
import ar from './ar';
import fr from './fr';
import bn from './bn';
import pt from './pt';
import ru from './ru';
import id from './id';

// 日本語 + 世界の話者数上位10言語
export const LANGS = [
  { code: 'ja', label: '日本語', hreflang: 'ja', dir: 'ltr', font: null },
  { code: 'en', label: 'English', hreflang: 'en', dir: 'ltr', font: null },
  { code: 'zh', label: '简体中文', hreflang: 'zh-Hans', dir: 'ltr', font: 'Noto+Sans+SC:wght@400;700' },
  { code: 'hi', label: 'हिन्दी', hreflang: 'hi', dir: 'ltr', font: 'Noto+Sans+Devanagari:wght@400;700' },
  { code: 'es', label: 'Español', hreflang: 'es', dir: 'ltr', font: null },
  { code: 'ar', label: 'العربية', hreflang: 'ar', dir: 'rtl', font: 'Noto+Sans+Arabic:wght@400;700' },
  { code: 'fr', label: 'Français', hreflang: 'fr', dir: 'ltr', font: null },
  { code: 'bn', label: 'বাংলা', hreflang: 'bn', dir: 'ltr', font: 'Noto+Sans+Bengali:wght@400;700' },
  { code: 'pt', label: 'Português', hreflang: 'pt', dir: 'ltr', font: null },
  { code: 'ru', label: 'Русский', hreflang: 'ru', dir: 'ltr', font: null },
  { code: 'id', label: 'Bahasa Indonesia', hreflang: 'id', dir: 'ltr', font: null },
] as const;

export type Lang = (typeof LANGS)[number]['code'];

const DICTS: Record<Lang, Record<string, string>> = { ja, en, zh, hi, es, ar, fr, bn, pt, ru, id };

export function langInfo(lang: Lang) {
  return LANGS.find((l) => l.code === lang)!;
}

// ラーメンの「醤油味玉」などは シリーズ名 + 種類 で組み立てて訳す
const VARIANT = /^(kaizan|shoyu|shio)-(ajitama|chashu|itadaki)$/;

export function useT(lang: Lang) {
  const dict = DICTS[lang];
  /** UI文言。訳が無ければ日本語。 */
  const t = (key: string, vars: Record<string, string | number> = {}) => {
    let s = dict[key] ?? ja[key] ?? key;
    for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
    return s;
  };
  /** メニューデータの訳。日本語ページ・訳が無い場合は menu.json の日本語を返す。 */
  const tm = (key: string, jaText: string) => {
    if (lang === 'ja') return jaText;
    if (dict[key]) return dict[key];
    const m = key.match(/^item\.(.+)$/)?.[1]?.match(VARIANT);
    if (m && dict[`short.${m[1]}`] && dict[`variant.${m[2]}`]) {
      return dict[`variant.${m[2]}`].replace('{base}', dict[`short.${m[1]}`]);
    }
    return jaText;
  };
  const yen = (n: number) => t('yen', { n: n.toLocaleString('en-US') });
  return { t, tm, yen, isJa: lang === 'ja' };
}

/** 言語ごとのページURL（base込み） */
export function langPath(lang: Lang) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return lang === 'ja' ? `${base}/` : `${base}/${lang}/`;
}
