import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logoutUser } from '../../../features/auth-by-email'
import { LogoutModal } from '../../../features/logout'
import logoutIcon from '../../../shared/assets/logout-icon.svg'
import styles from './Header.module.css'

export function Header() {
  const [showModal, setShowModal] = useState(false)
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  let firstLetter = 'U'
  if (user && user.name) {
    firstLetter = user.name[0].toUpperCase()
  }

  async function handleLogout() {
    await dispatch(logoutUser())
    setShowModal(false)
    navigate('/login')
  }

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <span className={styles.logoText}>INVESTIQ</span>
      </div>

      {user && (
        <div className={styles.userBox}>
          <div className={styles.avatar}>{firstLetter}</div>
          <span className={styles.userName}>{user.name || user.email}</span>
          <span className={styles.divider}></span>
          <button type="button" className={styles.logoutBtn} onClick={() => setShowModal(true)}>
            <img src={logoutIcon} alt="Вийти" width="16" height="16" className={styles.logoutIcon} />
            <span className={styles.logoutText}>Вийти</span>
          </button>
        </div>
      )}

      {showModal && <LogoutModal onConfirm={handleLogout} onCancel={() => setShowModal(false)} />}
    </header>
  )
}
