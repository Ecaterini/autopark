import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login/Login';
import Tripsheet from './pages/Tripsheet/Tripsheet';
import DispatcherDashboard from './pages/Dashboard/DispatcherDashboard';
import DriverDashboard from './pages/Dashboard/DriverDashboard';
import ManagerDashboard from './pages/Dashboard/ManagerDashboard';
import AccountantDashboard from './pages/Dashboard/AccountantDashboard';
import Maintenance from './pages/Maintenance/Maintenance';
import Repair from './pages/Repair/Repair';
import DocumentControl from './pages/DocumentControl/DocumentControl';
import VehicleEdit from './pages/VehicleEdit/VehicleEdit';
import VehicleCreate from './pages/VehicleCreate/VehicleCreate';
import WriteOff from './pages/WriteOff/WriteOff';
import Fuel from './pages/Fuel/Fuel';
import Expense from './pages/Expense/Expense';
import ReportForm from './pages/ReportForm/ReportForm';
import DriverCreate from './pages/DriverCreate/DriverCreate';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/tripsheet" element={<Tripsheet />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/repair" element={<Repair />} />
        <Route path="/documents" element={<DocumentControl />} />
        <Route path="/vehicle-edit" element={<VehicleEdit />} />
        <Route path="/vehicle-create" element={<VehicleCreate />} />
        <Route path="/writeoff" element={<WriteOff />} />
        <Route path="/fuel" element={<Fuel />} />
        <Route path="/expense" element={<Expense />} />
        <Route path="/reports" element={<ReportForm />} />
<Route path="/driver-create" element={<DriverCreate />} />

        <Route path="/dispatcher" element={<DispatcherDashboard />} />
        <Route path="/driver" element={<DriverDashboard />} />
        <Route path="/manager" element={<ManagerDashboard />} />
        <Route path="/accountant" element={<AccountantDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;