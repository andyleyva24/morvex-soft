
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import styles from './Hero.module.css';
import logoAlt from './../../assets/brand/morvex_alt.png';

export const Hero = () => {
  return (
    <section id="inicio" className={styles.hero}>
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
            <a href="#soluciones" className={styles.primaryButton}>
              Conoce nuestras soluciones
              <ArrowRight size={18} />
            </a>

            <a href="#contacto" className={styles.secondaryButton}>
              Hablemos de tu proyecto
            </a>
          </div>

          <div className={styles.trust}>
            <CheckCircle2 size={17} />
            <span>Soluciones diseñadas para tu empresa</span>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.visualCard}>
            <div className={styles.visualIcon}>
                <img src={logoAlt} />
            </div>

            <span className={styles.visualLabel}>
              MORVEX SOFT
            </span>

            <h2>
              Tecnología que
              <span> transforma.</span>
            </h2>

            <div className={styles.visualLine} />

            <p>
              Infraestructura, equipos y software.
              Todo en un mismo aliado tecnológico.
            </p>

            <div className={styles.visualFooter}>
              <span>BUSINESS TECHNOLOGY</span>
              <span>01 / 03</span>
            </div>
          </div>

          <div className={styles.decorativeCircle} />
        </div>

      </div>
    </section>
  );
};
