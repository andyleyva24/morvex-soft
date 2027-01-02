
import {
  ArrowRight,
  Target,
  Eye,
  Lightbulb,
  ShieldCheck,
  Users,
  Laptop,
  Printer,
  Code2
} from 'lucide-react';

import { LaptopArt, PrinterArt, ShieldArt } from '../../components/Art/Art';
import { heroPhotoStyle } from '../../utils/photos';
import styles from './Nosostros.module.css';

const pillars = [
  {
    icon: <Lightbulb size={25} />,
    title: 'Innovación',
    description:
      'Buscamos nuevas formas de resolver los desafíos tecnológicos de las empresas.'
  },
  {
    icon: <ShieldCheck size={25} />,
    title: 'Compromiso',
    description:
      'Trabajamos para ofrecer soluciones confiables y relaciones comerciales duraderas.'
  },
  {
    icon: <Users size={25} />,
    title: 'Cercanía',
    description:
      'Entendemos las necesidades de cada cliente para ofrecer soluciones adecuadas.'
  }
];

const solutions = [
  {
    icon: <Printer size={27} />,
    number: '01',
    title: 'Soluciones de impresión',
    description:
      'Arrendamiento y comercialización de impresoras y copiadoras para optimizar los procesos de impresión de tu empresa.'
  },
  {
    icon: <Laptop size={27} />,
    number: '02',
    title: 'Equipos de cómputo',
    description:
      'Equipamiento tecnológico para que las empresas cuenten con las herramientas necesarias en sus operaciones.'
  },
  {
    icon: <Code2 size={27} />,
    number: '03',
    title: 'Desarrollo de software',
    description:
      'Diseño y desarrollo de soluciones digitales enfocadas en las necesidades y procesos de cada negocio.'
  }
];

export const Nosotros = () => {
  return (
    <div className={styles.about}>

      {/* Institutional Hero */}
      <section
        className={`${styles.hero} ${heroPhotoStyle('nosotros') ? styles.hasPhoto : ''}`}
        style={heroPhotoStyle('nosotros')}
      >
        <div className={styles.container}>
          <span className={styles.eyebrow}>
            CONOCE MORVEX SOFT
          </span>

          <h1>
            Tecnología con propósito.
            <span> Soluciones para crecer.</span>
          </h1>

          <p>
            Somos una empresa enfocada en acercar soluciones
            tecnológicas a los negocios, integrando equipos,
            infraestructura y desarrollo de software.
          </p>

          <a href="#quienes-somos" className={styles.heroButton}>
            Descubre quiénes somos
            <ArrowRight size={18} />
          </a>
        </div>

        <div className={styles.heroVisual} aria-hidden="false">
          <div className={styles.orbOne} />
          <div className={styles.orbTwo} />
          <div className={`${styles.glass} ${styles.glassMain}`}><LaptopArt /></div>
          <div className={`${styles.glass} ${styles.glassTop}`}><ShieldArt /></div>
          <div className={`${styles.glass} ${styles.glassBottom}`}><PrinterArt /></div>
        </div>
      </section>

      {/* Who we are */}
      <section id="quienes-somos" className={styles.identity}>
        <div className={styles.container}>
          <div className={styles.identityGrid}>

            <div className={styles.identityVisual}>
              <div className={styles.identityCard}>
                <span>MORVEX SOFT</span>
                <strong>
                  BUSINESS
                  <br />
                  TECHNOLOGY
                </strong>
                <div className={styles.identityLine} />
                <small>TECNOLOGÍA PARA EMPRESAS</small>
                <div className={styles.identityArt}><ShieldArt /></div>
              </div>
              <div className={styles.identityAccent} />
            </div>

            <div className={styles.identityContent}>
              <span className={styles.sectionLabel}>
                QUIÉNES SOMOS
              </span>

              <h2>
                Un aliado tecnológico para tu empresa.
              </h2>

              <p>
                En MORVEX Soft creemos que la tecnología debe
                facilitar el trabajo, mejorar los procesos y
                abrir nuevas oportunidades para los negocios.
              </p>

              <p>
                Por eso integramos soluciones de impresión,
                equipos de cómputo y desarrollo de software
                bajo una misma propuesta de servicio.
              </p>

              <p>
                Nuestro enfoque es entender las necesidades
                de cada empresa y acercarle herramientas
                tecnológicas que aporten valor a su operación.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className={styles.purpose}>
        <div className={styles.container}>
          <div className={styles.purposeGrid}>

            <article className={styles.purposeCard}>
              <div className={styles.purposeIcon}>
                <Target size={25} />
              </div>

              <span>NUESTRO PROPÓSITO</span>
              <h2>Misión</h2>

              <p>
                Proporcionar soluciones tecnológicas accesibles,
                confiables y funcionales que ayuden a las empresas
                a optimizar sus recursos, fortalecer sus operaciones
                y alcanzar sus objetivos.
              </p>
            </article>

            <article className={styles.purposeCard}>
              <div className={styles.purposeIcon}>
                <Eye size={25} />
              </div>

              <span>NUESTRA DIRECCIÓN</span>
              <h2>Visión</h2>

              <p>
                Consolidarnos como un aliado tecnológico de
                referencia para las empresas, ampliando continuamente
                nuestras capacidades en infraestructura, equipos
                y desarrollo de software.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className={styles.solutions}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>
              LO QUE HACEMOS
            </span>

            <h2>
              Tecnología que trabaja
              <span> para tu negocio.</span>
            </h2>

            <p>
              Integramos diferentes soluciones para acompañar
              las necesidades tecnológicas de tu empresa.
            </p>
          </div>

          <div className={styles.solutionsGrid}>
            {solutions.map((item) => (
              <article key={item.number} className={styles.solutionCard}>
                <div className={styles.solutionTop}>
                  <div className={styles.solutionIcon}>
                    {item.icon}
                  </div>
                  <span>{item.number}</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.values}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>
              NUESTRA FILOSOFÍA
            </span>

            <h2>
              Los principios que
              <span> nos impulsan.</span>
            </h2>
          </div>

          <div className={styles.valuesGrid}>
            {pillars.map((item) => (
              <article key={item.title} className={styles.valueCard}>
                <div className={styles.valueIcon}>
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
          <div>
            <span>¿TRABAJAMOS JUNTOS?</span>
            <h2>
              Tu próximo proyecto comienza con una buena solución.
            </h2>
          </div>

          <a href="/contacto">
            Hablemos de tu proyecto
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

    </div>
  );
};
