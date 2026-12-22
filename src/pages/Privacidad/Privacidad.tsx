import s from './Privacidad.module.css';

/*
 * IMPORTANTE: texto base orientativo. Antes de publicar el sitio, que un
 * abogado lo revise y lo adapte (razón social, domicilio, correo de contacto
 * y medios para ejercer derechos ARCO) conforme a la ley mexicana vigente.
 */
export const Privacidad = () => (
  <section className={s.page}>
    <div className={s.wrap}>
      <h1>Aviso de privacidad</h1>
      <p><b>Morvex Soft</b>, con ubicación en Torreón, Coahuila, México, es responsable del tratamiento de los datos personales que usted proporcione a través de este sitio.</p>

      <h2>Datos que recabamos</h2>
      <p>Nombre, empresa, teléfono, correo electrónico y el mensaje que usted escriba en el formulario de contacto.</p>

      <h2>Finalidad</h2>
      <p>Utilizamos sus datos únicamente para responder su solicitud, preparar cotizaciones y dar seguimiento a la relación comercial.</p>

      <h2>Transferencia de datos</h2>
      <p>No vendemos ni compartimos sus datos personales con terceros, salvo obligación legal.</p>

      <h2>Derechos ARCO</h2>
      <p>Usted puede solicitar el acceso, rectificación o cancelación de sus datos, o oponerse a su uso, escribiéndonos mediante el formulario de contacto de este sitio.</p>

      <h2>Cambios al aviso</h2>
      <p>Cualquier modificación se publicará en esta misma página.</p>
    </div>
  </section>
);
