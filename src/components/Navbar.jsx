import styles from './Navbar.module.css';
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>
                { }
                <Link to="/">MaxFit<span>Connect</span></Link>
            </div>
            <ul className={styles.navLinks}>
                { }
                <li><Link to="/">Home</Link></li>
                <li><Link to="/planos">Planos</Link></li>
                <li><Link to="/unidades">Unidades</Link></li>
                <li><Link to="/cadastro">Cadastro</Link></li>
                <li className={styles.loginBtn}><Link to="/login">Login</Link></li>
            </ul>
        </nav>
    );
};

export default Navbar;