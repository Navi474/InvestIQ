import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import styles from './LogoutModal.module.css'

export function LogoutModal({ onConfirm, onCancel }) {
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onCancel])

  function onBackdropClick(e) {
    if (e.target === e.currentTarget) onCancel()
  }

  const modalRoot = document.getElementById('modal-root') || document.body

  return createPortal(
    <div className={styles.backdrop} onClick={onBackdropClick}>
      <div className={styles.modal}>
        <button type="button" className={styles.closeBtn} onClick={onCancel}>×</button>
        <p className={styles.title}>Ви дійсно хочете вийти?</p>
        <div className={styles.actions}>
          <button type="button" className={styles.confirmBtn} onClick={onConfirm}>Так</button>
          <button type="button" className={styles.cancelBtn} onClick={onCancel}>Ні</button>
        </div>
      </div>
    </div>,
    modalRoot
  )
}
