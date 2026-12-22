import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import logo from '../../assets/brand/morvex_alt_banner.png';
import s from './Footer.module.css';

const nav = [
  { label: 'Inicio', to: '/' },
  { label: 'Nosotros', to: '/Nosotros' },
  { label: 'Soluciones', to: '/Soluciones' },
  { label: 'Contacto', to: '/Contacto' },
];
const services = [
  { label: 'Impresión empresarial', to: '/Soluciones#impresion' },
  { label: 'Equipos de cómputo', to: '/Soluciones#computo' },
  { label: 'Software a la medida', to: '/Soluciones#software' },
];

export const Footer = () => (
  <footer className={s.footer}>
    <div className={s.wrap}>
      <div className={s.brand}>
        <img src={logo} alt="Morvex Soft" />
        <p>Tecnología para empresas: impresión, cómputo y software en un mismo aliado.</p>
        <Link to="/Contacto" className={s.cta}>Solicitar cotización <ArrowRight size={16} /></Link>
      </div>

      <nav aria-label="Navegación">
        <h3>Navegación</h3>
        {nav.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
      </nav>

      <nav aria-label="Servicios">
        <h3>Servicios</h3>
        {services.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
      </nav>

      <div>
        <h3>Contacto</h3>
        <p className={s.place}><MapPin size={16} /> Torreón, Coahuila, México</p>
      </div>
    </div>

    <div className={s.bottom}>
      <span>© {new Date().getFullYear()} Morvex Soft. Todos los derechos reservados.</span>
      <Link to="/Privacidad">Aviso de privacidad</Link>
    </div>
  </footer>
);
