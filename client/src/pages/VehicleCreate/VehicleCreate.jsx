import './VehicleCreate.css';
import { useState } from 'react';

const VehicleCreate = () => {
  const [form, setForm] = useState({
    VINcode: '',
    statenumber: '',
    brand: '',
    model: '',
    productionyear: '',
    tankcapacity: '',
    typeid: '',
    mileage: '',
    status: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ❗ empty fields validation
    if (!form.VINcode || !form.statenumber || !form.model) {
      alert('Заповніть обовʼязкові поля');
      return;
    }

    fetch('http://localhost:5000/vehicles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          alert(data.error);
        } else {
          alert('Транспорт додано');
        }
      })
      .catch(() => alert('Помилка'));
  };

  return (
    <div className="vehicle-create-page">
      <h2>Реєстрація транспортного засобу</h2>

      <form onSubmit={handleSubmit}>

        <input name="VINcode" placeholder="VIN код" onChange={handleChange} />
        <input name="statenumber" placeholder="Держномер" onChange={handleChange} />
        <input name="brand" placeholder="Марка" onChange={handleChange} />
        <input name="model" placeholder="Модель" onChange={handleChange} />

        <input type="number" name="productionyear" placeholder="Рік випуску" onChange={handleChange} />
        <input type="number" name="tankcapacity" placeholder="Обʼєм бака" onChange={handleChange} />

        <input name="typeid" placeholder="Тип (id)" onChange={handleChange} />
        <input name="mileage" placeholder="Пробіг" onChange={handleChange} />
        <input name="status" placeholder="Статус" onChange={handleChange} />

        <button type="submit">Зберегти</button>
      </form>
    </div>
  );
};

export default VehicleCreate;