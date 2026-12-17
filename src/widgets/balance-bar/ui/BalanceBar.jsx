import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { setBalance } from '../../../entities/balance'
import reportsIcon from '../../../shared/assets/reports-icon.svg'
import styles from './BalanceBar.module.css'

export function BalanceBar() {
  const balance = useSelector((state) => state.balance.amount)
  const [draft, setDraft] = useState(null)
  const dispatch = useDispatch()

  let value = ''
  if (draft !== null) {
    value = draft
  } else if (balance) {
    value = String(balance)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const num = Number(value)
    if (isNaN(num) || num < 0) return
    dispatch(setBalance(num))
    setDraft(null)
  }

  return (
    <div className={styles.bar}>
      <Link to="/reports" className={styles.reportsLink}>
        Перейти до розрахунків
        <img src={reportsIcon} alt="" width="24" height="24" />
      </Link>

      <form className={styles.balanceForm} onSubmit={handleSubmit}>
        <label className={styles.label}>Баланс:</label>

        <div className={styles.controls}>
          <div className={styles.inputBox}>
            <input type="number" min="0" step="0.01" placeholder="00.00" className={styles.input} value={value} onChange={(e) => setDraft(e.target.value)} />
            <span className={styles.currency}>UAH</span>

            {balance === 0 && (
              <div className={styles.tooltip}>
                <p className={styles.tooltipTitle}>Привіт! Для початку роботи внесіть свій поточний баланс рахунку!</p>
                <p className={styles.tooltipText}>Ви не можете витрачати гроші, поки їх у Вас немає :)</p>
              </div>
            )}
          </div>
          <button type="submit" className={styles.confirmBtn}>Підтвердити</button>
        </div>
      </form>
    </div>
  )
}
