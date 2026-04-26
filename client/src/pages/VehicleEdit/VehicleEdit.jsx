import './VehicleEdit.css';
import { useState, useEffect } from 'react';

const VehicleEdit = () => {
  const [vehicles, setVehicles] = useState([]);
  const [selectedId, setSelectedId] = useState('');

  const [form, setForm] = useState({
    model: '',
    statenumber: '',
    productionyear: '',
    tankcapacity: ''
  });

  // load vehicles
  useEffect(() => {
    fetch('http://localhost:5000/vehicles')
      .then(res => res.json())
      .then(setVehicles);
  }, []);

  // load selected vehicle data
  const handleSelect = (id) => {
    setSelectedId(id);

    fetch(`http://localhost:5000/vehicles/${id}`)
      .then(res => res.json())
      .then(data => setForm(data));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  if (
    !form.model ||
    !form.statenumber ||
    !form.productionyear ||
    !form.tankcapacity
  ) {
    alert('Заповніть всі обовʼязкові поля');
    return;
  }

  fetch(`http://localhost:5000/vehicles/${selectedId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form)
  })
    .then(() => alert('Оновлено'))
    .catch(() => alert('Помилка'));
};

  return (
    <div className="vehicle-page">
      <h2>Редагування транспортного засобу</h2>

      {/* SELECT */}
      <select onChange={(e) => handleSelect(e.target.value)}>
        <option value="">Оберіть транспорт</option>
        {vehicles.map(v => (
          <option key={v.id} value={v.id}>
            {v.model}
          </option>
        ))}
      </select>

      {/* FORM */}
      {selectedId && (
        <form onSubmit={handleSubmit}>
          <input
            name="model"
            value={form.model}
            onChange={handleChange}
            placeholder="Модель"
          />

          <input
            name="statenumber"
            value={form.statenumber}
            onChange={handleChange}
            placeholder="Держномер"
          />

          <input
            name="productionyear"
            value={form.productionyear}
            onChange={handleChange}
            placeholder="Рік випуску"
          />

          <input
            name="tankcapacity"
            value={form.tankcapacity}
            onChange={handleChange}
            placeholder="Об'єм баку"
          />

          <button type="submit">Зберегти</button>
        </form>
      )}
    </div>
  );
};

export default VehicleEdit;