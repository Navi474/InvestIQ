import { useState } from "react";
import CategoryNav from "../components/CategoryNav";
import { CategorySelect } from "../../entities/category";
import styles from "./ExpensesPage.module.css";
import DeleteIcon from "@mui/icons-material/Delete";

const transactions = [
  // ВАЙБКОД КОНСТАНТА
  {
    date: "05.09.2019",
    description: "Метро",
    category: "Транспорт",
    amount: "- 30.00 грн.",
  },
  {
    date: "05.09.2019",
    description: "Банани",
    category: "Продукти",
    amount: "- 50.00 грн.",
  },
  {
    date: "04.09.2019",
    description: "Кава",
    category: "Кафе та ресторани",
    amount: "- 65.00 грн.",
  },
  {
    date: "04.09.2019",
    description: "Таксі",
    category: "Транспорт",
    amount: "- 120.00 грн.",
  },
  {
    date: "03.09.2019",
    description: "Обід",
    category: "Кафе та ресторани",
    amount: "- 145.00 грн.",
  },
  {
    date: "03.09.2019",
    description: "Молоко та хліб",
    category: "Продукти",
    amount: "- 82.50 грн.",
  },
  {
    date: "02.09.2019",
    description: "Кіно",
    category: "Розваги",
    amount: "- 220.00 грн.",
  },
  {
    date: "02.09.2019",
    description: "Аптека",
    category: "Здоров’я",
    amount: "- 176.00 грн.",
  },
  {
    date: "01.09.2019",
    description: "Мобільний зв’язок",
    category: "Комунальні та зв’язок",
    amount: "- 150.00 грн.",
  },
];

const summary = [
  // ВАЙБКОД КОНСТАНТА
  ["грудень", "8 750.00"],
  ["листопад", "10 000.00"],
  ["жовтень", "30 000.00"],
  ["вересень", "30 000.00"],
  ["серпень", "20 000.00"],
  ["липень", "15 000.00"],
  ["червень", "18 000.00"],
  ["травень", "12 450.00"],
  ["квітень", "9 800.00"],
  ["березень", "14 200.00"],
];

export default function ExpensesPage() {
  const [category, setCategory] = useState("");
  // тут треба буде данні з бекенду підставляти, а не константи
  return (
    <section className={styles.page} aria-labelledby="page-title">
      <h1 className={styles.visuallyHidden} id="page-title">
        Витрати
      </h1>
      <CategoryNav />

      <div className={styles.workspace}>
        <form
          className={styles.entryForm}
          onSubmit={(event) => event.preventDefault()}
        >
          <time className={styles.date} dateTime="2019-09-05">
            05.09.2019
          </time>
          <input
            className={styles.description}
            aria-label="Опис товару"
            placeholder="Опис товару..."
          />
          <CategorySelect type="expense" value={category} onChange={setCategory} />
          <input
            className={styles.amount}
            aria-label="Сума"
            placeholder="0,00"
            inputMode="decimal"
          />
          <button className={styles.addButton} type="submit">
            ВВЕСТИ
          </button>
          <button className={styles.clearButton} type="reset" onClick={() => setCategory("")}>
            Очистити
          </button>
        </form>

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
                    <th aria-label="Дії"></th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={`${transaction.date}-${transaction.description}`}>
                      {/*Вайбкожена мапка, бере з масиву елементи і відмальовує в таблиці (tr) */}
                      <td>{transaction.date}</td>
                      <td>{transaction.description}</td>
                      <td>{transaction.category}</td>
                      <td className={styles.expenseAmount}>
                        {transaction.amount}
                      </td>
                      <td className={styles.deleteCell}>
                        <button
                          className={styles.deleteButton}
                          type="button"
                          aria-label={`Видалити транзакцію: ${transaction.description}`}>
                          <DeleteIcon aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className={styles.summary} aria-label="Зведення витрат">
            {" "}
            {/*Семантичний елемент для побічного контексту*/}
            <h2>ЗВЕДЕННЯ</h2>
            <ul>
              {summary.map(([month, amount]) => (
                <li key={month}>
                  <span>{month}</span>
                  <span>{amount}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
