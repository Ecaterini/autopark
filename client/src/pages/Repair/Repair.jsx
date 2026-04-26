import './Repair.css';
import { useState, useEffect } from 'react';

const Repair = () => {
  const [vehicles, setVehicles] = useState([]);
  const [types, setTypes] = useState([]);

  const [form, setForm] = useState({
    vehicleid: '',
    typeid: '',
    description: '',
    amount: '',
    startdate: '',
    finishdate: ''
  });

  useEffect(() => {
    fetch('http://localhost:5000/vehicles')
      .then(res => res.json())
      .then(setVehicles);

    fetch('http://localhost:5000/repair/types')
      .then(res => res.json())
      .then(setTypes);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.finishdate < form.startdate) {
      alert('Невірний період ремонту');
      return;
    }

    fetch('http://localhost:5000/repair', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(() => alert('Збережено'))
      .catch(() => alert('Помилка'));
  };

  return (
    <div className="repair-page">
      <h2>Реєстрація ремонту</h2>

      <form onSubmit={handleSubmit}>

        <select name="vehicleid" onChange={handleChange} required>
          <option value="">Транспорт</option>
          {vehicles.map(v => (
            <option key={v.id} value={v.id}>{v.model}</option>
          ))}
        </select>

        <select name="typeid" onChange={handleChange} required>
          <option value="">Тип ремонту</option>
          {types.map(t => (
            <option key={t.id} value={t.id}>{t.title}</option>
          ))}
        </select>

        <input
          type="text"
          name="description"
          placeholder="Опис"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="amount"
          placeholder="Вартість"
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="startdate"
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="finishdate"
          onChange={handleChange}
          required
        />

        <button type="submit">Зберегти</button>
      </form>
    </div>
  );
};

export default Repair;