import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Planos from './pages/Planos';
import Unidades from './pages/Unidades';
import Cadastro from './pages/Cadastro';
import './App.css';

// Criamos esse componente para poder usar o useLocation()
function AppContent() {
    const location = useLocation();
    // Define routes where the Navbar SHOULD appear
    const allowedRoutes = ['/', '/planos', '/unidades'];
      // Check if current path is in allowedRoutes
    const showNavbar = allowedRoutes.includes(location.pathname);
            // Check if current path is in allowedRoutes
    return (
        <div className="app-container">
            {/* A Navbar só aparece se o caminho NÃO for '/cadastro' */}
            {showNavbar && <Navbar />}

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/planos" element={<Planos />} />
                    <Route path="/unidades" element={<Unidades />} />
                    <Route path="/cadastro" element={<Cadastro />} />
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