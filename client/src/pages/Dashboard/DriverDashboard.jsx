import '../Dashboard/Dashboard.css';
import Tripsheet from '../Tripsheet/Tripsheet';
import logo from '../../assets/logo.png';
import { useNavigate } from 'react-router-dom';

const DriverDashboard = () => {
     const navigate = useNavigate();
  return (
    <div className="dashboard-page">

      {/* HEADER */}
      <div className="header">
        <img src={logo} className="logo" alt="logo" />
        <h2>ПАНЕЛЬ ВОДІЯ</h2>
 <div className="logout" onClick={() => navigate('/')}>
  <i className="fas fa-sign-out-alt"></i>
  <span>Вихід</span>
</div>
      </div>

      {/* CONTENT */}
      <div className="driver-content">

        <Tripsheet />
      </div>

    </div>
  );
};

export default DriverDashboard;