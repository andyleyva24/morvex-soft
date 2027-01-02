
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import styles from './Hero.module.css';
import { Link } from 'react-router-dom';
import { CodeArt, LaptopArt, PrinterArt } from '../../components/Art/Art';

import { heroPhotoStyle } from '../../utils/photos';

export const Hero = () => {
  return (
    <section
      id="inicio"
      className={`${styles.hero} ${heroPhotoStyle('inicio') ? styles.hasPhoto : ''}`}
      style={heroPhotoStyle('inicio')}
    >
      <div className={styles.container}>

        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <span className={styles.dot} />
            TECNOLOGÍA PARA EMPRESAS
          </span>

          <h1 className={styles.title}>
            Impulsamos tu negocio
            <span> con tecnología.</span>
          </h1>

          <p className={styles.description}>
            Soluciones tecnológicas que simplifican tus operaciones,
            optimizan tus recursos y ayudan a tu empresa a crecer.
          </p>

          <div className={styles.actions}>
            <Link to="/soluciones" className={styles.primaryButton}>
              Conoce nuestras soluciones
              <ArrowRight size={18} />
            </Link>

            <Link to="/contacto" className={styles.secondaryButton}>
              Hablemos de tu proyecto
            </Link>
          </div>

          <div className={styles.trust}>
            <CheckCircle2 size={17} />
            <span>Soluciones diseñadas para tu empresa</span>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.blob} />
          <div className={styles.main}><LaptopArt /></div>
          <div className={`${styles.float} ${styles.floatTop}`}><PrinterArt /></div>
          <div className={`${styles.float} ${styles.floatBottom}`}><CodeArt /></div>
        </div>

      </div>
    </section>
  );
};
