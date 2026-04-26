import './Tripsheet.css';
import { useState, useEffect } from 'react';

const Tripsheet = () => {
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);

  const [form, setForm] = useState({
    vehicleid: '',
    driverid: '',
    sheetdate: '',
    start_mileage: '',
    end_mileage: '',
    aim: '',
    place: ''
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/vehicles')
      .then(res => res.json())
      .then(setVehicles);

    fetch('http://localhost:5000/api/drivers')
      .then(res => res.json())
      .then(setDrivers);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (+form.end_mileage < +form.start_mileage) {
      alert('Кінцевий пробіг менше початкового');
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    if (form.sheetdate < today) {
      alert('Дата не може бути в минулому');
      return;
    }

    fetch('http://localhost:5000/api/tripsheet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(() => alert('Збережено'))
      .catch(() => alert('Помилка'));
  };

  return (
    <div className="tripsheet-page">
      <h2>Реєстрація шляхового аркушу</h2>

      <form onSubmit={handleSubmit}>
        <select name="vehicleid" onChange={handleChange} required>
          <option value="">Транспорт</option>
          {vehicles.map(v => (
            <option key={v.id} value={v.id}>{v.model}</option>
          ))}
        </select>

        <select name="driverid" onChange={handleChange} required>
          <option value="">Водій</option>
          {drivers.map(d => (
            <option key={d.id} value={d.id}>{d.PIB}</option>
          ))}
        </select>

        <input type="date" name="sheetdate" onChange={handleChange} required />

        <input type="number" name="start_mileage" placeholder="Початковий пробіг" onChange={handleChange} required />
        <input type="number" name="end_mileage" placeholder="Кінцевий пробіг" onChange={handleChange} required />

        <input type="text" name="aim" placeholder="Ціль поїздки" onChange={handleChange} required />
        <input type="text" name="place" placeholder="Місце призначення" onChange={handleChange} required />

        <button type="submit">Зберегти</button>
      </form>
    </div>
  );
};

export default Tripsheet;