import './Fuel.css';
import { useEffect, useState } from 'react';

const Fuel = () => {
  const [vehicles, setVehicles] = useState([]);

  const [form, setForm] = useState({
    vehicleid: '',
    date: '',
    volume: '',
    amount: ''
  });

  useEffect(() => {
    fetch('http://localhost:5000/vehicles')
      .then(res => res.json())
      .then(setVehicles);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.vehicleid || !form.date || !form.volume || !form.amount) {
      alert('Заповніть всі поля');
      return;
    }

    fetch('http://localhost:5000/fuel', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(() => alert('Збережено'))
      .catch(() => alert('Помилка'));
  };
const [stats, setStats] = useState([]);

useEffect(() => {
  fetch('http://localhost:5000/fuel/stats')
    .then(res => res.json())
    .then(setStats);
}, []);
  return (
    <div className="fuel-page">
      <h2>Облік витрат палива</h2>

      <form onSubmit={handleSubmit}>

        <select name="vehicleid" onChange={handleChange} required>
          <option value="">Транспорт</option>
          {vehicles.map(v => (
            <option key={v.id} value={v.id}>{v.model}</option>
          ))}
        </select>

        <input type="date" name="date" onChange={handleChange} required />

        <input
          type="number"
          name="volume"
          placeholder="Обсяг (л)"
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

        <button type="submit">Зберегти</button>
      </form>
      <h3>Середній обсяг палива</h3>

<ul>
  {stats.map((s, i) => (
    <li key={i}>
      {s.model}: {Number(s.avg_fuel).toFixed(1)} л
    </li>
  ))}
</ul>
    </div>
  );
};

export default Fuel;