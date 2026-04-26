import './Maintenance.css';
import { useState, useEffect } from 'react';

const Maintenance = () => {
  const [vehicles, setVehicles] = useState([]);

  const [form, setForm] = useState({
    vehicleid: '',
    startdate: '',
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

    const today = new Date().toISOString().split('T')[0];
    if (form.startdate < today) {
      alert('Технічне обслуговування прострочено!');
      return;
    }

    fetch('http://localhost:5000/maintenance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(() => alert('Збережено'))
      .catch(() => alert('Помилка'));
  };

  return (
    <div className="maintenance-page">
      <h2>Планування технічного обслуговування</h2>

      <form onSubmit={handleSubmit}>
        <select name="vehicleid" onChange={handleChange} required>
          <option value="">Транспорт</option>
          {vehicles.map(v => (
            <option key={v.id} value={v.id}>{v.model}</option>
          ))}
        </select>

        <input
          type="date"
          name="startdate"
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
    </div>
  );
};

export default Maintenance;