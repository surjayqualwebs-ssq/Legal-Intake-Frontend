import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard/Dashboard';
import IntakeQueue from '../pages/IntakeQueue/IntakeQueue';
import NewCase from '../pages/NewCase/NewCase';
import CaseDetails from '../pages/CaseDetails/CaseDetails';
import Navbar from '../components/Navbar/Navbar';
import Clients from '../pages/Clients/Clients';
import Help from '../pages/Help/Help';

const AppRoutes = () => (
  <Router>
    <Navbar />
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/intake" element={<IntakeQueue />} />
      <Route path="/intake/new" element={<NewCase />} />
      <Route path="/case/:id" element={<CaseDetails />} />
      <Route path="/clients" element={<Clients />}/>
      <Route path="/help" element={<Help />}/>
    </Routes>
  </Router>
);

export default AppRoutes;
