import { Link } from 'react-router-dom'
import { formatMoney, formatMonthYear } from '../../../shared/lib'
import styles from './ReportSummary.module.css'

export function ReportSummary({ year, month, onPrevMonth, onNextMonth, balance, totalExpense, totalIncome }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.topRow}>
        <Link to="/expenses" className={styles.backLink}>
          <span className={styles.arrow}>←</span>
          <span className={styles.backText}>Повернутись на головну</span>
        </Link>

        <div className={styles.balanceBox}>
          <span className={styles.balanceLabel}>Баланс:</span>
          <div className={styles.balanceValue}>{formatMoney(balance)} UAH</div>
        </div>

        <div className={styles.periodBox}>
          <span className={styles.periodLabel}>Поточний період</span>
          <div className={styles.periodControls}>
            <button type="button" className={styles.navBtn} onClick={onPrevMonth}>‹</button>
            <span className={styles.periodText}>{formatMonthYear(year, month)}</span>
            <button type="button" className={styles.navBtn} onClick={onNextMonth}>›</button>
          </div>
        </div>
      </div>

      <div className={styles.summaryCard}>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>Витрати:</span>
          <span className={styles.expenseValue}>- {formatMoney(totalExpense)} грн.</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>Доходи:</span>
          <span className={styles.incomeValue}>+ {formatMoney(totalIncome)} грн.</span>
        </div>
      </div>
    </div>
  )
}
