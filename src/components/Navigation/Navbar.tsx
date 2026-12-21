
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Soluciones', href: '#soluciones' },
  { label: 'Contacto', href: '#contacto' },
];

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        <a href="#inicio" className={styles.brand}>
          <span className={styles.brandName}>MORVEX</span>
          <span className={styles.brandSoft}>SOFT</span>
        </a>

        <div className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={styles.link}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contacto"
            className={styles.contactButton}
            onClick={() => setMenuOpen(false)}
          >
            Solicitar cotización
          </a>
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
