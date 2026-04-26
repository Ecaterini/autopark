import '../Dashboard/Dashboard.css';
import logo from '../../assets/logo.png';
import reportImg from '../../assets/repair-registration.png';
import driverImg from '../../assets/driver-registration.png';
import { useNavigate } from 'react-router-dom';

const ManagerDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-page">

      {/* HEADER */}
      <div className="header">
        <img src={logo} className="logo" alt="logo" />
        <h2>ПАНЕЛЬ КЕРІВНИКА</h2>

      <div className="logout" onClick={() => navigate('/')}>
  <i className="fas fa-sign-out-alt"></i>
  <span>Вихід</span>
</div>
      </div>

      {/* GRID */}
      <div className="dashboard">
        <div className="grid manager-grid">

        
          <div className="card" onClick={() => navigate('/reports')}>
            <img src={reportImg} alt="reports" />
            <p>Формування звітів</p>
          </div>

          
          <div className="card" onClick={() => navigate('/driver-create')}>
            <img src={driverImg} alt="driver" />
            <p>Реєстрація водія</p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default ManagerDashboard;