import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCategories, selectCategoriesByType } from '../model/categorySlice'
import styles from './CategorySelect.module.css'

export function CategorySelect({ type = 'expense', value, onChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const dispatch = useDispatch()
  const categories = useSelector((state) => selectCategoriesByType(state, type))

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategories())
    }
  }, [categories.length, dispatch])

  const selected = categories.find((item) => item.id === value)
  const placeholder = type === 'income' ? 'Категорія прибутку' : 'Категорія товару'

  function handleSelect(id) {
    onChange(id)
    setIsOpen(false)
  }

  return (
    <div className={styles.selectBox}>
      <button type="button" className={styles.trigger} onClick={() => setIsOpen(!isOpen)}>
        <span className={selected ? styles.selectedText : styles.placeholder}>
          {selected ? selected.label : placeholder}
        </span>
        <span className={isOpen ? styles.arrowUp : styles.arrowDown}></span>
      </button>

      {isOpen && (
        <ul className={styles.list}>
          {categories.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={item.id === value ? styles.optionActive : styles.option}
                onClick={() => handleSelect(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
