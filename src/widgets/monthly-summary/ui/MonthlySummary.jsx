import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { api } from '../../../shared/api'
import { formatMoney, formatMonthName } from '../../../shared/lib'

export function MonthlySummary({ type, transactionsCount, className }) {
  const token = useSelector((state) => state.auth.accessToken)
  const [items, setItems] = useState([])

  useEffect(() => {
    let ignore = false
    const headers = token ? { Authorization: `Bearer ${token}` } : {}

    async function loadSummary() {
      try {
        const response = await api.get('/transactions/stats', { headers })
        if (ignore) return
        const monthly = response.data.monthlyBreakdown || {}
        const list = Object.entries(monthly)
          .filter(([, totals]) => totals[type] > 0)
          .sort(([monthA], [monthB]) => monthB.localeCompare(monthA))
          .slice(0, 6)
          .map(([month, totals]) => ({
            month,
            label: formatMonthName(month),
            amount: totals[type],
          }))
        setItems(list)
      } catch {
        if (ignore) return
        setItems([])
      }
    }

    loadSummary()

    return () => {
      ignore = true
    }
  }, [type, transactionsCount, token])

  return (
    <aside className={className} aria-label="Зведення">
      <h2>ЗВЕДЕННЯ</h2>
      <ul>
        {items.length === 0 ? (
          <li><span>Немає даних</span><span>0.00</span></li>
        ) : (
          items.map((item) => (
            <li key={item.month}>
              <span>{item.label}</span>
              <span>{formatMoney(item.amount)}</span>
            </li>
          ))
        )}
      </ul>
    </aside>
  )
}
