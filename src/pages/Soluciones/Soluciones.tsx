
import { Link } from 'react-router-dom';

import {
  ArrowRight,
  Printer,
  Monitor,
  Code2,
  CheckCircle2,
  Settings2,
  Headset,
  TrendingUp
} from 'lucide-react';

import { CodeArt, LaptopArt, PrinterArt } from '../../components/Art/Art';
import { heroPhotoStyle } from '../../utils/photos';
import styles from './Soluciones.module.css';

const services = [
  {
    id: 'impresion',
    art: <PrinterArt />,
    number: '01',
    icon: <Printer size={30} />,
    category: 'IMPRESIÓN EMPRESARIAL',
    title: 'Soluciones de impresión para tu empresa.',
    description:
      'Optimiza tus procesos documentales mediante equipos de impresión que se adapten a las necesidades y al volumen de trabajo de tu organización.',
    features: [
      'Arrendamiento de impresoras y copiadoras.',
      'Venta de equipos de impresión.',
      'Soluciones para impresión empresarial.',
      'Alternativas adaptadas a cada operación.'
    ],
    tag: 'Arrendamiento y venta'
  },
  {
    id: 'computo',
    art: <LaptopArt />,
    number: '02',
    icon: <Monitor size={30} />,
    category: 'EQUIPAMIENTO TECNOLÓGICO',
    title: 'La tecnología que tu equipo necesita.',
    description:
      'Proporcionamos equipos de cómputo para fortalecer la infraestructura tecnológica y facilitar las actividades diarias de tu empresa.',
    features: [
      'Venta de equipos de cómputo.',
      'Arrendamiento de equipos.',
      'Equipamiento para oficinas.',
      'Soluciones según las necesidades del negocio.'
    ],
    tag: 'Venta y arrendamiento'
  },
  {
    id: 'software',
    art: <CodeArt />,
    number: '03',
    icon: <Code2 size={30} />,
    category: 'DESARROLLO DE SOFTWARE',
    title: 'Software diseñado para tu negocio.',
    description:
      'Desarrollamos soluciones digitales que responden a los procesos particulares de cada organización, buscando mejorar su eficiencia y productividad.',
    features: [
      'Desarrollo de sistemas empresariales.',
      'Automatización de procesos.',
      'Plataformas y aplicaciones web.',
      'Soluciones de software a medida.'
    ],
    tag: 'Desarrollo personalizado'
  }
];

const advantages = [
  {
    icon: <Settings2 size={25} />,
    title: 'Soluciones integrales',
    description:
      'Diferentes servicios tecnológicos concentrados en un mismo aliado.'
  },
  {
    icon: <TrendingUp size={25} />,
    title: 'Enfoque empresarial',
    description:
      'Soluciones pensadas para mejorar las operaciones de tu negocio.'
  },
  {
    icon: <Headset size={25} />,
    title: 'Atención personalizada',
    description:
      'Entendemos tus necesidades para encontrar una solución adecuada.'
  }
];

export const Soluciones = () => {
  return (
    <div className={styles.services}>

      {/* HERO */}
      <section
        className={`${styles.hero} ${heroPhotoStyle('soluciones') ? styles.hasPhoto : ''}`}
        style={heroPhotoStyle('soluciones')}
      >
        <div className={styles.container}>
          <span className={styles.eyebrow}>
            NUESTRAS SOLUCIONES
          </span>

          <h1>
            Tecnología que impulsa
            <span> cada parte de tu negocio.</span>
          </h1>

          <p>
            Desde equipos de impresión y cómputo hasta desarrollo
            de software. Integramos soluciones tecnológicas para
            acompañar el crecimiento de tu empresa.
          </p>

          <div className={styles.heroActions}>
            <a href="#servicios" className={styles.primaryButton}>
              Explorar soluciones
              <ArrowRight size={18} />
            </a>

            <Link to="/contacto" className={styles.secondaryButton}>
              Solicitar cotización
            </Link>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.orbOne} />
            <div className={styles.orbTwo} />
            <div className={`${styles.glass} ${styles.glassMain}`}><PrinterArt /></div>
            <div className={`${styles.glass} ${styles.glassTop}`}><LaptopArt /></div>
            <div className={`${styles.glass} ${styles.glassBottom}`}><CodeArt /></div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicios" className={styles.catalog}>
        <div className={styles.container}>

          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>
              LO QUE PODEMOS HACER POR TI
            </span>

            <h2>
              Nuestras áreas de
              <span> especialización.</span>
            </h2>

            <p>
              Conoce nuestras líneas de negocio y descubre
              cómo podemos ayudarte a resolver tus necesidades
              tecnológicas.
            </p>
          </div>

          <div className={styles.serviceList}>
            {services.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className={styles.serviceCard}
              >
                <div className={styles.serviceInfo}>

                  <div className={styles.serviceTop}>
                    <div className={styles.serviceIcon}>
                      {service.icon}
                    </div>

                    <span>{service.number}</span>
                  </div>

                  <span className={styles.serviceCategory}>
                    {service.category}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <span className={styles.serviceTag}>
                    {service.tag}
                  </span>

                </div>

                <div className={styles.serviceFeatures}>
                  {service.art}

                  <h4>¿Qué ofrecemos?</h4>

                  <ul>
                    {service.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={17} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contacto"
                    className={styles.serviceLink}
                  >
                    Solicitar información
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* ADVANTAGES */}
      <section className={styles.advantages}>
        <div className={styles.container}>

          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>
              ¿POR QUÉ MORVEX?
            </span>

            <h2>
              Más que tecnología,
              <span> un aliado para tu empresa.</span>
            </h2>

            <p>
              Buscamos construir relaciones comerciales basadas
              en soluciones adecuadas, confianza y compromiso.
            </p>
          </div>

          <div className={styles.advantagesGrid}>
            {advantages.map((item) => (
              <article key={item.title} className={styles.advantageCard}>
                <div className={styles.advantageIcon}>
                  {item.icon}
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <span>ESTAMOS LISTOS PARA AYUDARTE</span>

            <h2>
              Cuéntanos qué necesita tu empresa.
            </h2>

            <p>
              Nuestro equipo puede ayudarte a encontrar
              la solución tecnológica adecuada para tu negocio.
            </p>
          </div>

          <Link to="/contacto" className={styles.ctaButton}>
            Solicitar cotización
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
};
