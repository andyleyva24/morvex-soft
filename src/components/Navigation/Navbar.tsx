
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';
import banner from '../../assets/brand/morvex_alt_banner.png'


const links = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/Nosotros' },
  { label: 'Soluciones', href: '/Soluciones' },
  { label: 'Contacto', href: '/Contacto' },
];

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        <Link to="/" className={styles.brand}>
          <img src={banner} alt="Morvex Soft" style={{width: 145, height: 75}} />
        </Link>

        <div className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setMenuOpen(false)}
              className={styles.link}
            >
              {link.label}
            </Link>
          ))}

          <Link
            to="/Contacto"
            className={styles.contactButton}
            onClick={() => setMenuOpen(false)}
          >
            Solicitar cotización
          </Link>
        </div>

        <button
          className={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>
    </header>
  );
};
