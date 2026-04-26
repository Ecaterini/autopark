import './DocumentControl.css';
import { useEffect, useState } from 'react';

const DocumentControl = () => {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/documents')
      .then(res => res.json())
      .then(setDocuments);
  }, []);

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="doc-page">
      <h2>Контроль термінів документів водіїв</h2>

      <table>
        <thead>
          <tr>
            <th>Водій</th>
            <th>Документ</th>
            <th>Дата закінчення</th>
            <th>Статус</th>
          </tr>
        </thead>

        <tbody>
          {documents.map(doc => {
            const isExpired = doc.finishdate < today;

            return (
              <tr key={doc.id} className={isExpired ? 'expired' : ''}>
                <td>{doc.driver}</td>
                <td>{doc.type}</td>
                <td>
  {new Date(doc.finishdate).toLocaleDateString('uk-UA')}
</td>
                <td>
                  {isExpired ? 'Прострочено ❌' : 'Дійсний ✅'}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default DocumentControl;