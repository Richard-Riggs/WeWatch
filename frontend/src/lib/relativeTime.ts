const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
const DAY = 24 * 60 * 60 * 1000

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
}

export function formatEdited(updatedAt: string, now = new Date()) {
  const days = Math.round((startOfDay(new Date(updatedAt)) - startOfDay(now)) / DAY)
  if (days > -7) return `Edited ${rtf.format(days, 'day')}`
  if (days > -30) return `Edited ${rtf.format(Math.round(days / 7), 'week')}`
  if (days > -365) return `Edited ${rtf.format(Math.round(days / 30), 'month')}`
  return `Edited ${rtf.format(Math.round(days / 365), 'year')}`
}
