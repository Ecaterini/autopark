import './WriteOff.css';
import { useEffect, useState } from 'react';

const WriteOff = () => {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/vehicles')
      .then(res => res.json())
      .then(setVehicles);
  }, []);

  const handleWriteOff = (id) => {
    const confirmAction = window.confirm('Підтвердити списання?');

    if (!confirmAction) return;

    fetch(`http://localhost:5000/vehicles/${id}/writeoff`, {
      method: 'PUT'
    })
      .then(() => {
        alert('Списано');
        window.location.reload();
      })
      .catch(() => alert('Помилка'));
  };

  return (
    <div className="writeoff-page">
      <h2>Списання транспортного засобу</h2>

      <table>
        <thead>
          <tr>
            <th>Модель</th>
            <th>Держномер</th>
            <th>Статус</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {vehicles.map(v => (
            <tr key={v.id}>
              <td>{v.model}</td>
              <td>{v.statenumber}</td>
              <td>{v.status}</td>

              <td>
                {v.status !== 'списаний' && (
                  <button onClick={() => handleWriteOff(v.id)}>
                    Списати
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default WriteOff;