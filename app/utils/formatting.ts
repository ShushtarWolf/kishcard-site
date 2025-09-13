/**
 * Utility functions for formatting amounts and currencies
 * These functions are separate from stores to avoid serialization issues
 */

export function formatAmount(amount: number, locale: string = 'fa-IR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'IRR',
    minimumFractionDigits: 0
  }).format(amount)
}

export function formatAmountEn(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'IRR',
    minimumFractionDigits: 0
  }).format(amount)
}

export function formatAmountFa(amount: number): string {
  return new Intl.NumberFormat('fa-IR', {
    style: 'currency',
    currency: 'IRR',
    minimumFractionDigits: 0
  }).format(amount)
}

export function formatNumber(number: number, locale: string = 'fa-IR'): string {
  return new Intl.NumberFormat(locale).format(number)
}

export function formatPercentage(value: number, locale: string = 'fa-IR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 2
  }).format(value / 100)
}
