import { i18n } from '@/shared/i18n'

type SupportedLocale = 'pl' | 'en'

const modules = import.meta.glob<{ default: Record<string, unknown> }>(
  '@/**/locales/*.js',
  { eager: true }
)

const messages: Record<SupportedLocale, Record<string, unknown>> = {
  pl: {},
  en: {}
}

export function useLocaleMessages() {
  for (const path in modules) {
    const match = path.match(/([a-zA-Z0-9_-]+)\/locales\/(en|pl)\.js$/)
    if (!match) continue

    const locale = match[2] as SupportedLocale
    const module = modules[path]
    if (!module?.default) continue

    const content = module.default

    Object.assign(messages[locale], content)
  }

  i18n.global.setLocaleMessage('en', messages.en)
  i18n.global.setLocaleMessage('pl', messages.pl)
}
