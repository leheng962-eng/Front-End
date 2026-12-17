import { gym } from '../config'

export const money = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: gym.currency, maximumFractionDigits: 0 }).format(n)

export const number = (n) => new Intl.NumberFormat('en-US').format(n)

export const shortDate = (ymd) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(ymd))

export const monthName = (ym, style = 'short') =>
  new Intl.DateTimeFormat('en-GB', { month: style, timeZone: 'UTC' }).format(new Date(`${ym}-01`))

export function timeAgo(iso) {
  const minutes = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000))
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes} min ago`
  if (minutes < 1440) return `${Math.round(minutes / 60)} h ago`
  const days = Math.round(minutes / 1440)
  return days === 1 ? '1 day ago' : `${days} days ago`
}
