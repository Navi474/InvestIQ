const MONTHS = [
  'січень',
  'лютий',
  'березень',
  'квітень',
  'травень',
  'червень',
  'липень',
  'серпень',
  'вересень',
  'жовтень',
  'листопад',
  'грудень',
]

export function formatDate(dateString) {
  const date = new Date(dateString)
  if (isNaN(date.getTime())) return ''
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}.${month}.${year}`
}

export function formatMoney(amount) {
  const num = Number(amount) || 0
  return num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

export function formatMonthName(yearMonth) {
  const monthIndex = Number(yearMonth.split('-')[1]) - 1
  return MONTHS[monthIndex] || yearMonth
}

export function getTodayDate() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
