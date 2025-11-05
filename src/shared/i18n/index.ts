import { createI18n } from 'vue-i18n'

import { useLocaleMessages } from '@/shared/i18n/useLocaleMessages'

export const i18n = createI18n({
  legacy: false,
  locale: 'pl',
  fallbackLocale: 'en',
  messages: {}
})

useLocaleMessages()
