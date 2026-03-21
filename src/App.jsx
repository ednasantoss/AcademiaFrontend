import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Planos from './pages/Planos';
import Unidades from './pages/Unidades';
import Cadastro from './pages/Cadastro';
import Login from './pages/Login';   // ← import que estava faltando
import './App.css';

function AppContent() {
    const location = useLocation();
    const allowedRoutes = ['/', '/planos', '/unidades', '/login'];
    const showNavbar = allowedRoutes.includes(location.pathname);

    return (
        <div className="app-container">
            {showNavbar && <Navbar />}
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/planos" element={<Planos />} />
                    <Route path="/unidades" element={<Unidades />} />
                    <Route path="/cadastro" element={<Cadastro />} />
                    <Route path="/login" element={<Login />} />
                </Routes>
            </main>
        </div>
    );
}

function App() {
    return (
        <Router>
            <ScrollToTop />
            <AppContent />
        </Router>
    );
}

export default App;