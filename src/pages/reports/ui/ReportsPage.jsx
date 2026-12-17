import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCategories, selectCategoriesByType } from '../../../entities/category'
import { api } from '../../../shared/api'
import { getMonthRange } from '../../../shared/lib'
import { ReportSummary } from '../../../widgets/report-summary'
import { CategoryBreakdown } from '../../../widgets/category-breakdown'
import { CategoryChart } from '../../../widgets/category-chart'
import styles from './ReportsPage.module.css'

const EMPTY_STATS = {
  totalIncome: 0,
  totalExpense: 0,
  categoryBreakdown: {},
}

export function ReportsPage() {
  const dispatch = useDispatch()
  const [year, setYear] = useState(() => new Date().getFullYear())
  const [month, setMonth] = useState(() => new Date().getMonth())
  const [type, setType] = useState('expense')
  const [selectedId, setSelectedId] = useState('')
  const [stats, setStats] = useState(EMPTY_STATS)
  const [transactions, setTransactions] = useState([])

  const token = useSelector((state) => state.auth.accessToken)
  const balance = useSelector((state) => state.balance.amount)
  const categories = useSelector((state) => selectCategoriesByType(state, type))

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  useEffect(() => {
    let ignore = false
    const range = getMonthRange(year, month)
    const headers = token ? { Authorization: `Bearer ${token}` } : {}

    async function loadReports() {
      try {
        const [statsRes, listRes] = await Promise.all([
          api.get('/transactions/stats', { params: range, headers }),
          api.get('/transactions', { params: { limit: 100, ...range }, headers }),
        ])
        if (ignore) return
        setStats(statsRes.data || EMPTY_STATS)
        setTransactions(listRes.data.items || [])
      } catch {
        if (ignore) return
        setStats(EMPTY_STATS)
        setTransactions([])
      }
    }

    loadReports()

    return () => {
      ignore = true
    }
  }, [year, month, token])

  const breakdown = stats.categoryBreakdown || {}

  const categoryItems = categories.map((cat) => {
    const entry = breakdown[cat.id] || breakdown[cat.label]
    const total = entry ? entry[type] || 0 : 0
    return { id: cat.id, label: cat.label, icon: cat.icon, total }
  })

  let activeId = selectedId
  const hasSelected = categoryItems.some((item) => item.id === activeId)
  if (!hasSelected) {
    const firstNonZero = categoryItems.find((item) => item.total > 0)
    if (firstNonZero) {
      activeId = firstNonZero.id
    } else if (categoryItems.length > 0) {
      activeId = categoryItems[0].id
    } else {
      activeId = ''
    }
  }

  const activeCategory = categoryItems.find((item) => item.id === activeId)
  const grouped = {}

  for (const item of transactions) {
    if (item.type !== type) continue
    const matchesId = item.category === activeId
    const matchesLabel = activeCategory && item.category === activeCategory.label
    if (!matchesId && !matchesLabel) continue

    const name = item.description || 'Інше'
    grouped[name] = (grouped[name] || 0) + Number(item.amount || 0)
  }

  const chartItems = Object.entries(grouped)
    .map(([label, amount]) => ({ label, amount }))
    .sort((a, b) => b.amount - a.amount)

  function handlePrevMonth() {
    if (month === 0) {
      setMonth(11)
      setYear(year - 1)
    } else {
      setMonth(month - 1)
    }
  }

  function handleNextMonth() {
    if (month === 11) {
      setMonth(0)
      setYear(year + 1)
    } else {
      setMonth(month + 1)
    }
  }

  function handleToggleType() {
    if (type === 'expense') {
      setType('income')
    } else {
      setType('expense')
    }
    setSelectedId('')
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <ReportSummary
          year={year}
          month={month}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          balance={balance}
          totalExpense={stats.totalExpense || 0}
          totalIncome={stats.totalIncome || 0}
        />

        <CategoryBreakdown
          type={type}
          onToggleType={handleToggleType}
          items={categoryItems}
          selectedId={activeId}
          onSelect={setSelectedId}
        />

        <CategoryChart items={chartItems} />
      </div>
    </div>
  )
}
