import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import MapView from './pages/MapView';
import DataInsights from './pages/DataInsights';
// import ResourceAllocation from './pages/ResourceAllocation';
import Monitoring from './pages/Monitoring';
import Reporting from './pages/Reporting';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/insights" element={<DataInsights />} />
          {/* <Route path="/resources" element={<ResourceAllocation />} /> */}
          <Route path="/monitoring" element={<Monitoring />} />
          <Route path="/reporting" element={<Reporting />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;