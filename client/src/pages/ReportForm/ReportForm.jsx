import { useState } from 'react';
import './ReportForm.css';

const ReportForm = () => {
  const [form, setForm] = useState({
    from: '',
    to: '',
    type: 'expense'
  });

  const [data, setData] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.from || !form.to) {
      alert('Оберіть період');
      return;
    }

    fetch(`http://localhost:5000/reports?from=${form.from}&to=${form.to}&type=${form.type}`)
      .then(res => res.json())
      .then(res => {
        if (!res.length) {
          alert('Немає даних за період');
        }
        setData(res);
      })
      .catch(() => alert('Помилка'));
  };

 return (
  <div className="report-page">

    <h2>Формування звітів</h2>

    <div className="report-card">
      <form className="report-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label>З</label>
          <input type="date" name="from" onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>По</label>
          <input type="date" name="to" onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Тип звіту</label>
          <select name="type" onChange={handleChange}>
            <option value="expense">Витрати</option>
            <option value="fuel">Паливо</option>
            <option value="efficiency">Ефективність</option>
          </select>
        </div>

        <button type="submit">Сформувати</button>

      </form>
    </div>

    <div className="report-result">
      {data.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Дата</th>
              <th>Транспорт</th>
              <th>Сума</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, i) => (
              <tr key={i}>
                <td>
                  {item.expensedate
                    ? new Date(item.expensedate).toLocaleDateString()
                    : item.date
                    ? new Date(item.date).toLocaleDateString()
                    : '-'}
                </td>

                <td>{item.vehicleid}</td>

                <td>{item.amount || item.avg_fuel || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>

  </div>
);
};

export default ReportForm;