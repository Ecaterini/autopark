import { useState } from 'react';
import './DriverCreate.css';

const DriverCreate = () => {
  const [form, setForm] = useState({
    PIB: '',
    birthdate: '',
    experience: '',
    hiredate: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!form.PIB || !form.birthdate || !form.experience || !form.hiredate) {
    alert('Заповніть всі поля');
    return;
  }

  fetch('http://localhost:5000/drivers', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form)
  })
    .then(async (res) => {
      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert('Водія додано');
    })
    .catch(() => alert('Помилка'));
};
return (
  <div className="driver-page">

    <h2>РЕЄСТРАЦІЯ ВОДІЯ</h2>

    <div className="driver-card">
      <form className="driver-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label>ПІБ</label>
          <input name="PIB" onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Дата народження</label>
          <input type="date" name="birthdate" onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Стаж (роки)</label>
          <input type="number" name="experience" onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Дата прийому на роботу</label>
          <input type="date" name="hiredate" onChange={handleChange} />
        </div>

        <button type="submit">Зберегти</button>

      </form>
    </div>

  </div>
);
};

export default DriverCreate;