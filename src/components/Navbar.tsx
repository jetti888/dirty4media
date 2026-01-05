import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Helper pro odkazy: pokud jsem na home, použij kotvu (#), jinak jdi na home#kotva
    const getLink = (hash: string) => {
        return isHome ? hash : `/${hash}`;
    }

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-container">
                <Link to="/" className="navbar-logo-link">
                    <img src={logo} alt="Dirty4Media Logo" className="navbar-logo-img" />
                    <span className="navbar-logo-text">dirty<span className="text-accent">4</span>media</span>
                </Link>

                <ul className="navbar-links">
                    <li><a href={getLink('#services')}>Service</a></li>
                    <li><Link to="/project">Project</Link></li>
                    <li><a href={getLink('#portfolio')}>Portfolio</a></li>
                    <li><Link to="/ai">AI</Link></li>
                    <li><a href={getLink('#about')}>About</a></li>
                    <li><a href={getLink('#contact')} className="navbar-btn">Contact</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
