import './Expense.css';
import { useEffect, useState } from 'react';

const Expense = () => {
  const [vehicles, setVehicles] = useState([]);
  const [types, setTypes] = useState([]);

  const [form, setForm] = useState({
    vehicleid: '',
    typeid: '',
    amount: '',
    expensedate: ''
  });

  useEffect(() => {
    fetch('http://localhost:5000/vehicles')
      .then(res => res.json())
      .then(setVehicles);

    fetch('http://localhost:5000/expense/types')
      .then(res => res.json())
      .then(setTypes);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.vehicleid || !form.typeid || !form.amount || !form.expensedate) {
      alert('Заповніть всі поля');
      return;
    }

    fetch('http://localhost:5000/expense', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(() => alert('Збережено'))
      .catch(() => alert('Помилка'));
  };

  return (
    <div className="expense-page">
      <h2>Реєстрація витрат</h2>

      <form onSubmit={handleSubmit}>

        <select name="vehicleid" onChange={handleChange}>
          <option value="">Транспорт</option>
          {vehicles.map(v => (
            <option key={v.id} value={v.id}>{v.model}</option>
          ))}
        </select>

        <select name="typeid" onChange={handleChange}>
          <option value="">Тип витрати</option>
          {types.map(t => (
            <option key={t.id} value={t.id}>{t.title}</option>
          ))}
        </select>

        <input
          type="number"
          name="amount"
          placeholder="Сума"
          onChange={handleChange}
        />

        <input
          type="date"
          name="expensedate"
          onChange={handleChange}
        />

        <button type="submit">Зберегти</button>
      </form>
    </div>
  );
};

export default Expense;