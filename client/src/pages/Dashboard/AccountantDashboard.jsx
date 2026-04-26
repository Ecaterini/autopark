import './Dashboard.css';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.png';

import vehicleReg from '../../assets/vehicle-registration.png';
import repairReg from '../../assets/repair-registration.png';
import documents from '../../assets/documents-control.png';
import vehicleEdit from '../../assets/vehicle-edit.png';
import maintenance from '../../assets/maintenance.png';
import cost from '../../assets/cost.png';

const AccountantDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-page">

      {/* HEADER */}
      <div className="header">
        <img src={logo} alt="logo" className="logo" />
        <h2>ПАНЕЛЬ БУХГАЛТЕРА</h2>

       <div className="logout" onClick={() => navigate('/')}>
  <i className="fas fa-sign-out-alt"></i>
  <span>Вихід</span>
</div>
      </div>

      {/* DASHBOARD */}
      <div className="dashboard">
        <div className="grid">

          <div className="card" onClick={() => navigate('/vehicle-create')}>
            <img src={vehicleReg} alt="" />
            Реєстрація транспортного засобу
          </div>

          <div className="card" onClick={() => navigate('/fuel')}>
            <img src={repairReg} alt="" />
            Облік витрат палива
          </div>

          <div className="card" onClick={() => navigate('/writeoff')}>
            <img src={documents} alt="" />
            Списання транспортного засобу
          </div>

          <div className="card" onClick={() => navigate('/vehicle-edit')}>
            <img src={vehicleEdit} alt="" />
            Редагування транспортного засобу
          </div>

          <div className="card" onClick={() => navigate('/repair')}>
            <img src={maintenance} alt="" />
            Реєстрація ремонту
          </div>

          <div className="card" onClick={() => navigate('/expense')}>
            <img src={cost} alt="" />
            Реєстрація витрат
          </div>

        </div>
      </div>

    </div>
  );
};

export default AccountantDashboard;