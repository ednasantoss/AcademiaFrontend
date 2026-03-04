import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Planos from './pages/Planos';
import Unidades from './pages/Unidades';
import Cadastro from './pages/Cadastro';
import './App.css';

function App() {
    return (
        <Router>
            { }
            <ScrollToTop />

            <div className="app-container">
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/planos" element={<Planos />} />
                        <Route path="/unidades" element={<Unidades />} />
                        <Route path="/cadastro" element={<Cadastro />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;