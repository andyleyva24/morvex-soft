import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CodeArt, LaptopArt, PrinterArt } from '../../components/Art/Art';
import s from './Showcase.module.css';

const items = [
  { title: 'Impresión empresarial', text: 'Arrendamiento y venta de impresoras y copiadoras.', Art: PrinterArt },
  { title: 'Equipos de cómputo', text: 'Venta y arrendamiento para equipar tu oficina.', Art: LaptopArt },
  { title: 'Software a la medida', text: 'Sistemas, automatización y aplicaciones web.', Art: CodeArt },
];
const words = ['Impresoras', 'Copiadoras', 'Cómputo', 'Arrendamiento', 'Software a la medida', 'Automatización'];

export const Showcase = () => (
  <>
    <div className={s.marquee} aria-hidden="true">
      <div className={s.track}>
        {[...words, ...words, ...words, ...words].map((w, i) => <span key={i}>{w} ✦</span>)}
      </div>
    </div>

    <section className={s.section}>
      <div className={s.wrap}>
        <h2>Todo lo que tu empresa <span>necesita.</span></h2>
        <div className={s.grid}>
          {items.map(({ title, text, Art }) => (
            <Link key={title} to="/soluciones" className={s.card}>
              <div className={s.picture}><Art /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <b>Ver más <ArrowRight size={16} /></b>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className={s.banner}>
      <h2>¿Listo para mejorar tu oficina?</h2>
      <p>Cuéntanos qué necesitas y preparamos tu cotización.</p>
      <Link to="/contacto">Solicitar cotización <ArrowRight size={18} /></Link>
    </section>
  </>
);
