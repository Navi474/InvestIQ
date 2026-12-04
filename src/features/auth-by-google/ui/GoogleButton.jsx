import googleIcon from '../../../shared/assets/google-icon.svg'
import styles from './GoogleButton.module.css'

export function GoogleButton() {
  function handleClick() {
    alert('Авторизація через Google поки недоступна')
  }

  return (
    <button type="button" className={styles.googleBtn} onClick={handleClick}>
      <img src={googleIcon} alt="" width="18" height="18" />
      Google
    </button>
  )
}
