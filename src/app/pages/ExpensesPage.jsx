import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import DeleteIcon from '@mui/icons-material/Delete'
import CategoryNav from '../components/CategoryNav'
import { CategorySelect } from '../../entities/category'
import { selectAllCategories } from '../../entities/category/model/categorySlice'
import { addTransaction, fetchTransactions } from '../../features/add-transaction/addTransactionThunk.jsx'
import {
  selectTransactions,
  selectTransactionsError,
  selectTransactionsStatus,
} from '../../features/add-transaction/addTransactionSlice.jsx'
import { deleteTransaction } from '../../features/delete-transaction/deleteTransactionThunk.jsx'
import {
  selectDeleteTransactionError,
  selectDeleteTransactionStatus,
} from '../../features/delete-transaction/deleteTransactionSlice.jsx'
import { DeleteModal } from '../../features/delete-transaction'
import { MonthlySummary } from '../../widgets/monthly-summary'
import styles from './ExpensesPage.module.css'

export default function ExpensesPage() {
  const dispatch = useDispatch()
  const transactions = useSelector(selectTransactions)
  const categories = useSelector(selectAllCategories)
  const status = useSelector(selectTransactionsStatus)
  const error = useSelector(selectTransactionsError)
  const deleteStatus = useSelector(selectDeleteTransactionStatus)
  const deleteError = useSelector(selectDeleteTransactionError)
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [deleteId, setDeleteId] = useState(null)

  useEffect(() => {
    dispatch(fetchTransactions('expense'))
  }, [dispatch])

  function clearForm(event) {
    event.preventDefault()
    setCategory('')
    setDescription('')
    setAmount('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const amountValue = Number(amount.replace(',', '.'))
    const selectedCategory = categories.find((item) => item.id === category)

    if (!selectedCategory || !Number.isFinite(amountValue) || amountValue <= 0) return

    try {
      await dispatch(addTransaction({
        type: 'expense',
        amount: amountValue,
        category: selectedCategory.label,
        description: description.trim(),
        date: new Date().toISOString(),
      })).unwrap()
      setCategory('')
      setDescription('')
      setAmount('')
    } catch {
      // The rejected thunk exposes its message through Redux state.
    }
  }

  return (
    <section className={styles.page} aria-labelledby="page-title">
      <h1 className={styles.visuallyHidden} id="page-title">Витрати</h1>
      <CategoryNav />

      <div className={styles.workspace}>
        <form
          className={styles.entryForm}
          onSubmit={handleSubmit}
          onReset={clearForm}
        >
          <time className={styles.date} dateTime={new Date().toISOString().slice(0, 10)}>
            {new Date().toLocaleDateString('uk-UA')}
          </time>
          <input
            className={styles.description}
            aria-label="Опис транзакції"
            placeholder="Опис транзакції..."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
          <CategorySelect type="expense" value={category} onChange={setCategory} />
          <input
            className={styles.amount}
            aria-label="Сума"
            placeholder="0,00"
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
          <button className={styles.addButton} type="submit" disabled={status === 'loading'}>
            Додати
          </button>
          <button className={styles.clearButton} type="reset">
            Очистити
          </button>
        </form>

        <div className={styles.contentGrid}>
          <div className={styles.transactions}>
            {(error || deleteError) && <p role="alert">{error || deleteError}</p>}
            {status === 'loading' && transactions.length === 0 && <p>Завантаження транзакцій…</p>}
            <div className={styles.tableViewport}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Дата</th>
                    <th>Опис</th>
                    <th>Категорія</th>
                    <th>Сума</th>
                    <th aria-label="Дія" />
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>{new Date(transaction.date).toLocaleDateString('uk-UA')}</td>
                      <td>{transaction.description || '—'}</td>
                      <td>{transaction.category}</td>
                      <td className={styles.expenseAmount}>
                        {Number(transaction.amount).toFixed(2)} ₴
                      </td>
                      <td className={styles.deleteCell}>
                        <button
                          className={styles.deleteButton}
                          type="button"
                          aria-label={`Видалити транзакцію: ${transaction.description || transaction.category}`}
                          disabled={deleteStatus === 'loading'}
                          onClick={() => setDeleteId(transaction.id)}
                        >
                          <DeleteIcon aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {status === 'succeeded' && transactions.length === 0 && (
                    <tr><td colSpan="5">Транзакцій поки немає</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <MonthlySummary type="expense" transactionsCount={transactions.length} className={styles.summary} />
        </div>
      </div>

      {deleteId && (
        <DeleteModal
          onConfirm={() => {
            dispatch(deleteTransaction(deleteId))
            setDeleteId(null)
          }}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </section>
  )
}
