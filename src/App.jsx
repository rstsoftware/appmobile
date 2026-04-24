import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoadingPage from './pages/LoadingPage';
import DashboardPage from './pages/DashboardPage';
import FaultsPage from './pages/FaultsPage';
import StockPage from './pages/StockPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/loading" element={<LoadingPage />} />
        <Route
          path="/*"
          element={
            <Layout>
              <Routes>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/faults" element={<FaultsPage />} />
                <Route path="/services" element={<FaultsPage />} /> {/* Using FaultsPage for Services as well for now as per design mockup similarity */}
                <Route path="/stock" element={<StockPage />} />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
