import { computed, reactive } from 'vue'
import en from './en'
import es from './es'
import ar from './ar'
import de from './de'
import pt from './pt'
import ru from './ru'
import zh from './zh'
import vi from './vi'
import th from './th'
import id from './id'
import ms from './ms'

// URL prefix per locale. English lives at the site root, other locales under /xx.
export const SUPPORTED_LOCALES = ['en', 'es', 'ar', 'de', 'pt', 'ru', 'zh', 'vi', 'th', 'id', 'ms']
export const DEFAULT_LOCALE = 'en'

export const LOCALE_LABELS = { en: 'English', es: 'Español', ar: 'العربية', de: 'Deutsch', pt: 'Português', ru: 'Русский', zh: '简体中文', vi: 'Tiếng Việt', th: 'ไทย', id: 'Bahasa Indonesia', ms: 'Bahasa Melayu' }
export const LOCALE_SHORT = { en: 'EN', es: 'ES', ar: 'AR', de: 'DE', pt: 'PT', ru: 'RU', zh: '中', vi: 'VI', th: 'TH', id: 'ID', ms: 'MS' }
export const LOCALE_HTML_LANG = { en: 'en', es: 'es', ar: 'ar', de: 'de', pt: 'pt', ru: 'ru', zh: 'zh-CN', vi: 'vi', th: 'th', id: 'id', ms: 'ms' }
export const LOCALE_OG = { en: 'en_US', es: 'es_ES', ar: 'ar_SA', de: 'de_DE', pt: 'pt_PT', ru: 'ru_RU', zh: 'zh_CN', vi: 'vi_VN', th: 'th_TH', id: 'id_ID', ms: 'ms_MY' }
export const LOCALE_DIR = { en: 'ltr', es: 'ltr', ar: 'rtl', de: 'ltr', pt: 'ltr', ru: 'ltr', zh: 'ltr', vi: 'ltr', th: 'ltr', id: 'ltr', ms: 'ltr' }

export const SITE_URL = 'https://centurymanufacture.com'

const messages = { en, es, ar, de, pt, ru, zh, vi, th, id, ms }
const state = reactive({ locale: DEFAULT_LOCALE })

/** Locale implied by a route path ("/es/about/" -> "es"). */
export function localeFromPath(path) {
  const clean = String(path || '/').split('?')[0].split('#')[0]
  const first = clean.split('/')[1] || ''
  return SUPPORTED_LOCALES.includes(first) && first !== DEFAULT_LOCALE ? first : DEFAULT_LOCALE
}

/** "/es/about/" -> "/about/" (always returns a rooted path). */
export function stripLocale(path) {
  const clean = String(path || '/')
  const rooted = clean.startsWith('/') ? clean : `/${clean}`
  for (const l of SUPPORTED_LOCALES) {
    if (l === DEFAULT_LOCALE) continue
    if (rooted === `/${l}`) return '/'
    if (rooted === `/${l}/`) return '/'
    if (rooted.startsWith(`/${l}/`)) return rooted.slice(l.length + 1)
  }
  return rooted
}

/** Prefix a locale-independent path: localePath("/about/", "es") -> "/es/about/". */
export function localePath(path, locale = state.locale) {
  const base = stripLocale(path)
  if (!locale || locale === DEFAULT_LOCALE) return base
  return base === '/' ? `/${locale}/` : `/${locale}${base}`
}

/** Build the same page in another locale (for the language switcher). */
export function switchLocalePath(path, target) {
  return localePath(path, target)
}

export function absoluteUrl(path, locale = state.locale) {
  return SITE_URL + localePath(path, locale)
}

export function setLocale(locale) {
  state.locale = SUPPORTED_LOCALES.includes(locale) ? locale : DEFAULT_LOCALE
  return state.locale
}

export function currentLocale() {
  return state.locale
}

function lookup(dict, key) {
  return String(key)
    .split('.')
    .reduce((acc, part) => (acc && typeof acc === 'object' ? acc[part] : undefined), dict)
}

/**
 * Translate `key`. Falls back to English, then to the key itself, so a missing
 * string never breaks a page.
 */
export function t(key, params) {
  let value = lookup(messages[state.locale], key)
  if (value === undefined) value = lookup(messages[DEFAULT_LOCALE], key)
  if (value === undefined) return key
  if (typeof value === 'string' && params) {
    value = value.replace(/\{(\w+)\}/g, (match, name) =>
      params[name] === undefined ? match : String(params[name])
    )
  }
  return value
}

/** Raw value (array / object) for lists kept in the dictionary. */
export function tm(key) {
  const value = lookup(messages[state.locale], key)
  return value !== undefined ? value : lookup(messages[DEFAULT_LOCALE], key)
}

export function useI18n() {
  const locale = computed(() => state.locale)
  return {
    locale,
    t,
    tm,
    dir: computed(() => LOCALE_DIR[state.locale] || 'ltr'),
    htmlLang: computed(() => LOCALE_HTML_LANG[state.locale] || 'en'),
    ogLocale: computed(() => LOCALE_OG[state.locale] || 'en_US'),
    /** Locale-aware path builder bound to the active locale. */
    p: (path) => localePath(path, state.locale),
    /** Path of the current page in another locale. */
    alt: (path, target) => switchLocalePath(path, target),
  }
}

/** Normalize a route path to its canonical (trailing-slash) URL path. */
function canonicalPagePath(path) {
  const rooted = String(path || '/')
  if (rooted === '/' || rooted.endsWith('/')) return rooted
  // Keep file-like paths (an extension in the last segment) slash-less.
  const last = rooted.slice(rooted.lastIndexOf('/') + 1)
  return last.includes('.') ? rooted : `${rooted}/`
}

/** hreflang <link> entries for a locale-independent path. */
export function hreflangLinks(path) {
  const base = canonicalPagePath(stripLocale(path))
  const links = SUPPORTED_LOCALES.map((l) => ({
    rel: 'alternate',
    hreflang: LOCALE_HTML_LANG[l],
    href: SITE_URL + localePath(base, l),
  }))
  links.push({ rel: 'alternate', hreflang: 'x-default', href: SITE_URL + localePath(base, DEFAULT_LOCALE) })
  return links
}
