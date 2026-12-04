import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginUser, registerUser } from '../model/thunks/authThunks'
import styles from './AuthForm.module.css'

export function AuthForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isLoading, error } = useSelector((state) => state.auth)

  function checkForm() {
    const newErrors = {}

    if (!email.trim()) {
      newErrors.email = "це обов'язкове поле"
    } else if (!email.includes('@')) {
      newErrors.email = 'невірний формат пошти'
    }

    if (!password.trim()) {
      newErrors.password = "це обов'язкове поле"
    } else if (password.length < 6) {
      newErrors.password = 'мінімум 6 символів'
    }

    setErrors(newErrors)
    return !newErrors.email && !newErrors.password
  }

  async function handleLogin(e) {
    e.preventDefault()
    if (!checkForm()) return
    const result = await dispatch(loginUser({ email, password }))
    if (!result.error) {
      navigate('/expenses')
    }
  }

  async function handleRegister() {
    if (!checkForm()) return
    const result = await dispatch(registerUser({ email, password }))
    if (!result.error) {
      navigate('/expenses')
    }
  }

  return (
    <form className={styles.form} onSubmit={handleLogin} noValidate>
      <p className={styles.text}>Або увійти за допомогою ел. пошти та паролю після реєстрації:</p>

      <div className={styles.field}>
        <label className={styles.label}>
          {errors.email && <span className={styles.star}>*</span>}
          Електронна пошта:
        </label>
        <input type="email" placeholder="your@email.com" className={styles.input} value={email} onChange={(e) => setEmail(e.target.value)} />
        {errors.email && <span className={styles.errorText}>{errors.email}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>
          {errors.password && <span className={styles.star}>*</span>}
          Пароль:
        </label>
        <input type="password" placeholder="Пароль" className={styles.input} value={password} onChange={(e) => setPassword(e.target.value)} />
        {errors.password && <span className={styles.errorText}>{errors.password}</span>}
      </div>

      {error && <p className={styles.serverError}>{error}</p>}

      <div className={styles.buttons}>
        <button type="submit" className={styles.loginBtn} disabled={isLoading}>Увійти</button>
        <button type="button" className={styles.regBtn} disabled={isLoading} onClick={handleRegister}>Реєстрація</button>
      </div>
    </form>
  )
}
