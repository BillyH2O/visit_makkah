import { DEFAULT_LOCALE, LANGUAGES, dirOf, localizePath, type Locale } from './config'

/**
 * Les textes français servent de clés : un texte sans traduction s'affiche en français.
 * « # » remplace n'importe quel nombre : « # personnes » vaut pour 3 comme pour 12.
 */
export type Messages = Record<string, string>
type Vars = Record<string, string | number>
type Index = Map<string, string>

const NUMBER = /\d+(?:[.,]\d+)?/g

const normalize = (text: string) =>
  text.replace(/&apos;|&#39;|’/g, "'").replace(/\u2011/g, '-').replace(/&nbsp;|\s+/g, ' ').trim()

const indexes = new WeakMap<Messages, Index>()
function indexOf(messages: Messages): Index {
  let index = indexes.get(messages)
  if (!index) {
    index = new Map(Object.entries(messages).map(([key, value]) => [normalize(key), value]))
    indexes.set(messages, index)
  }
  return index
}

function lookup(index: Index, text: string): string | undefined {
  const key = normalize(text)
  const exact = index.get(key)
  if (exact !== undefined) return exact
  const numbers = key.match(NUMBER)
  if (!numbers) return undefined
  let next = 0
  return index.get(key.replace(NUMBER, '#'))?.replace(/#/g, () => numbers[next++] ?? '')
}

const fill = (text: string, vars?: Vars) =>
  vars ? text.replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match)) : text

export function createI18n(locale: Locale, messages: Messages = {}) {
  const index = indexOf(messages)
  const intl = LANGUAGES[locale].intl

  const find = (text: string) => {
    if (locale === DEFAULT_LOCALE || !/\p{L}/u.test(text)) return text
    const found = lookup(index, text)
    if (found === undefined && process.env.NODE_ENV === 'development') console.warn(`[i18n:${locale}] ${normalize(text)}`)
    return found
  }

  const t = (text: string, vars?: Vars) => fill(find(text) ?? text, vars)

  /** Traduit un texte mis en forme : en entier s'il est connu, sinon morceau par morceau */
  const html = (source: string) => {
    if (locale === DEFAULT_LOCALE || !source) return source
    const whole = lookup(index, source)
    if (whole !== undefined) return whole
    return source
      .split(/(<[^>]+>)/)
      .map((part) => {
        if (part.startsWith('<') || !part.trim()) return part
        const [, before, text, after] = part.match(/^(\s*)([\s\S]*?)(\s*)$/)!
        return before + (find(text) ?? text) + after
      })
      .join('')
  }

  /** Vrai si tout le texte a une traduction dans le dossier locales */
  const known = (source: string) =>
    lookup(index, source) !== undefined ||
    source.split(/<[^>]+>/).every((part) => !/\p{L}/u.test(part) || lookup(index, part) !== undefined)

  const number = (value: number, digits = 2) => value.toLocaleString(intl, { maximumFractionDigits: digits })

  /** Garde un prix, un numéro ou une adresse dans le bon sens au milieu d'un texte arabe */
  const ltr = (text: string) => (locale === 'ar' ? `\u2066${text}\u2069` : text)

  /** 740 → « 740€ », ou « €740 » en anglais */
  const money = (euros: number) => (locale === 'en' ? `€${number(euros)}` : ltr(`${number(euros)}€`))

  return {
    locale,
    dir: dirOf(locale) as 'ltr' | 'rtl',
    intl,
    t,
    html,
    known,
    number,
    money,
    /** Prix en centimes ; sans prix, « Sur devis » */
    price: (cents?: number | null) => (cents != null ? money(cents / 100) : t('Sur devis')),
    date: (value: string | Date, options: Intl.DateTimeFormatOptions) => new Date(value).toLocaleDateString(intl, options),
    path: (path: string) => localizePath(path, locale),
    ltr,
  }
}

export type I18n = ReturnType<typeof createI18n>
