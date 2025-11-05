import { i18n } from '@/shared/i18n/index.ts'

export function t(key, values) {
  return i18n.global.t(key, values)
}
