import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import DeleteIcon from '@mui/icons-material/Delete'
import CategoryNav from '../components/CategoryNav'
import { CategorySelect, fetchCategories, selectAllCategories } from '../../entities/category'
import {
  addTransaction,
  deleteTransaction,
  fetchStats,
  fetchTransactions,
  selectMonthlySummaryByType,
  selectTransactionsByType,
} from '../../entities/transaction'
import { DeleteModal } from '../../features/delete-transaction'
import { formatDate, formatMoney, formatMonthName, getTodayDate } from '../../shared/lib'
import styles from './ExpensesPage.module.css'

export default function ExpensesPage() {
  const [date, setDate] = useState(getTodayDate())
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [amount, setAmount] = useState('')
  const [formError, setFormError] = useState('')
  const [deleteId, setDeleteId] = useState(null)

  const dispatch = useDispatch()
  const items = useSelector((state) => selectTransactionsByType(state, 'expense'))
  const summary = useSelector((state) => selectMonthlySummaryByType(state, 'expense'))
  const categories = useSelector(selectAllCategories)

  useEffect(() => {
    dispatch(fetchTransactions())
    dispatch(fetchStats())
    if (categories.length === 0) {
      dispatch(fetchCategories())
    }
  }, [categories.length, dispatch])

  function getCategoryLabel(categoryId) {
    const found = categories.find((item) => item.id === categoryId)
    return found ? found.label : categoryId
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const num = Number(amount.replace(',', '.'))

    if (!description.trim() || !category || isNaN(num) || num <= 0) {
      setFormError('Заповніть опис, категорію та суму')
      return
    }

    setFormError('')
    const result = await dispatch(
      addTransaction({
        type: 'expense',
        description: description.trim(),
        category,
        amount: num,
        date,
      })
    )

    if (!result.error) {
      setDescription('')
      setCategory('')
      setAmount('')
      dispatch(fetchStats())
    }
  }

  function handleClear() {
    setDescription('')
    setCategory('')
    setAmount('')
    setFormError('')
  }

  async function handleConfirmDelete() {
    await dispatch(deleteTransaction(deleteId))
    setDeleteId(null)
    dispatch(fetchStats())
  }

  return (
    <section className={styles.page}>
      <h1 className={styles.visuallyHidden}>Витрати</h1>
      <CategoryNav />

      <div className={styles.workspace}>
        <form className={styles.entryForm} onSubmit={handleSubmit}>
          <input type="date" className={styles.dateInput} value={date} onChange={(e) => setDate(e.target.value)} />
          <input
            className={styles.description}
            placeholder="Опис товару..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <CategorySelect type="expense" value={category} onChange={setCategory} />
          <input
            className={styles.amount}
            placeholder="0,00"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button className={styles.addButton} type="submit">ВВЕСТИ</button>
          <button className={styles.clearButton} type="button" onClick={handleClear}>Очистити</button>
        </form>

        {formError && <p className={styles.formError}>{formError}</p>}

        <div className={styles.contentGrid}>
          <div className={styles.transactions}>
            <div className={styles.tableViewport}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Дата</th>
                    <th>Опис</th>
                    <th>Категорія</th>
                    <th>Сума</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {items.length === 0 ? (
                    <tr>
                      <td colSpan="5" className={styles.emptyCell}>Витрат поки немає</td>
                    </tr>
                  ) : (
                    items.map((item) => (
                      <tr key={item.id}>
                        <td>{formatDate(item.date)}</td>
                        <td>{item.description}</td>
                        <td>{getCategoryLabel(item.category)}</td>
                        <td className={styles.expenseAmount}>- {formatMoney(item.amount)} грн.</td>
                        <td className={styles.deleteCell}>
                          <button type="button" className={styles.deleteButton} onClick={() => setDeleteId(item.id)}>
                            <DeleteIcon />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <aside className={styles.summary}>
            <h2>ЗВЕДЕННЯ</h2>
            {summary.length === 0 ? (
              <p className={styles.emptySummary}>Немає даних</p>
            ) : (
              <ul>
                {summary.map((item) => (
                  <li key={item.month}>
                    <span>{formatMonthName(item.month)}</span>
                    <span>{formatMoney(item.amount)}</span>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      </div>

      {deleteId && <DeleteModal onConfirm={handleConfirmDelete} onCancel={() => setDeleteId(null)} />}
    </section>
  )
}
