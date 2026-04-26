import './Dashboard.css';
import { useNavigate } from 'react-router-dom';

// images
import logo from '../../assets/logo.png';
import efficiency from '../../assets/efficiency.png';

import vehicleEdit from '../../assets/vehicle-edit.png';
import tripsheet from '../../assets/tripsheet.png';
import maintenance from '../../assets/maintenance.png';
import documents from '../../assets/documents-control.png';
import repair from '../../assets/repair-registration.png';

const DispatcherDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-page">

      {/* HEADER */}
      <div className="header">
        <img src={logo} className="logo" alt="logo" />
        <h2>ПАНЕЛЬ ДИСПЕТЧЕРА</h2>
        <div className="logout" onClick={() => navigate('/')}>
  <i className="fas fa-sign-out-alt"></i>
  <span>Вихід</span>
</div>
      </div>

      {/* GRID */}
      <main className="dashboard">
      <div className="grid">

        <div className="card card1" onClick={() => navigate('/vehicle-edit')}>
          <img src={vehicleEdit} alt="" />
          <p>Редагування транспортного засобу</p>
        </div>

        <div className="card card2" onClick={() => navigate('/tripsheet')}>
          <img src={tripsheet} alt="" />
          <p>Реєстрація шляхового аркушу</p>
        </div>

        <div className="card card3" onClick={() => navigate('/maintenance')}>
          <img src={maintenance} alt="" />
          <p>Планування технічного обслуговування</p>
        </div>

        <div className="card card4" onClick={() => navigate('/documents')}>
          <img src={documents} alt="" />
          <p>Контроль термінів документів водія</p>
        </div>

        <div className="card card5 " onClick={() => navigate('/repair')}>
          <img src={repair} alt="" />
          <p>Реєстрація ремонту</p>
        </div>

        <div className="card card6">
          <img src={efficiency} alt="" />
        </div>

      </div>
    </main>
     </div>
  );
};

export default DispatcherDashboard;