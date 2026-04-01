import type { TFunction } from 'i18next'

export const getCategoryLabel = (t: TFunction, category: string) =>
  t(`categories.${category.toLowerCase()}`, category)

export const getPaymentLabel = (t: TFunction, payment: string) =>
  t(`payments.${payment.toLowerCase()}`, payment)
