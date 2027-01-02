
import { useState } from 'react';
import {
  Building2,
  Mail,
  MapPin,
  Phone,
  Send
} from 'lucide-react';

import { MailArt } from '../../components/Art/Art';
import styles from './Contacto.module.css';

export const Contact = () => {
  const [service, setService] = useState('');

  return (
    <section className={styles.contact}>
      <div className={styles.container}>

        {/* Header */}
        <div className={styles.top}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            HABLEMOS DE TU PROYECTO
          </span>

          <h1>
            Hagamos crecer tu negocio
            <span> juntos.</span>
          </h1>

          <p>
            Cuéntanos qué necesita tu empresa. Nuestro equipo
            te ayudará a encontrar la solución tecnológica adecuada.
          </p>
        </div>

        <div className={styles.art}><MailArt /></div>
        </div>

        {/* Content */}
        <div className={styles.content}>

          {/* Contact information */}
          <aside className={styles.information}>
            <div>
              <h2>Estamos para ayudarte.</h2>
              <p>
                Queremos conocer tus necesidades y ofrecerte
                una solución a la medida de tu negocio.
              </p>
            </div>

            <div className={styles.contactItems}>
              <div className={styles.contactItem}>
                <div className={styles.icon}>
                  <Phone size={20} />
                </div>
                <div>
                  <span>Teléfono</span>
                  <p>Próximamente</p>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.icon}>
                  <Mail size={20} />
                </div>
                <div>
                  <span>Correo electrónico</span>
                  <p>Próximamente</p>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.icon}>
                  <MapPin size={20} />
                </div>
                <div>
                  <span>Ubicación</span>
                  <p>Torreón, Coahuila, México</p>
                </div>
              </div>
            </div>

            <div className={styles.informationFooter}>
              <Building2 size={18} />
              <span>MORVEX SOFT · BUSINESS TECHNOLOGY</span>
            </div>
          </aside>

          {/* Contact form */}
          <div className={styles.formContainer}>
            <div className={styles.formHeading}>
              <h2>Solicita una cotización</h2>
              <p>
                Completa tus datos y cuéntanos qué estás buscando.
              </p>
            </div>

            <form className={styles.form}>
              <div className={styles.fieldGroup}>
                <label htmlFor="name">Nombre completo</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="¿Cómo te llamas?"
                  required
                />
              </div>

              <div className={styles.fields}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="company">Empresa</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Nombre de tu empresa"
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="phone">Teléfono</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Número de contacto"
                    required
                  />
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="email">Correo electrónico</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="correo@empresa.com"
                  required
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="service">¿Qué solución necesitas?</label>

                <select
                  id="service"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    Selecciona un servicio
                  </option>
                  <option value="impresion">
                    Arrendamiento de impresoras y copiadoras
                  </option>
                  <option value="computo">
                    Venta y arrendamiento de equipos de cómputo
                  </option>
                  <option value="software">
                    Desarrollo de software
                  </option>
                  <option value="otro">
                    Otra solución tecnológica
                  </option>
                </select>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="message">Cuéntanos sobre tu proyecto</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Describe brevemente qué necesitas..."
                  required
                />
              </div>

              <button type="submit" className={styles.submitButton}>
                Enviar solicitud
                <Send size={17} />
              </button>

              <span className={styles.privacy}>
                Tus datos serán utilizados únicamente para atender
                tu solicitud.
              </span>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
