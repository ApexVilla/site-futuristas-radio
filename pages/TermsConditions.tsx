import React from 'react';
import { LegalLayout, LegalLink, LegalList, LegalNote, LegalP, LegalSection, LegalStrong } from '../components/LegalLayout';
import { CONTACT_EMAIL, LEGAL_ROUTES, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../components/legalInfo';

const sections: LegalSection[] = [
  {
    id: 'objeto',
    title: 'Objeto y aceptación',
    content: (
      <>
        <LegalP>
          Estos términos regulan el acceso y el uso del sitio web <LegalStrong>futuristasdelaradio.com</LegalStrong> (el «sitio»),
          titularidad de la Academia «Futuristas de la Radio» («nosotros»). Al navegar por el sitio aceptas estos términos. Si no estás
          de acuerdo con ellos, te pedimos que no lo uses.
        </LegalP>
        <LegalP>
          Las condiciones de cada curso (calendario, pagos, asistencia y certificación) se informan al momento de la inscripción y
          prevalecen sobre la información general del sitio.
        </LegalP>
      </>
    ),
  },
  {
    id: 'cursos',
    title: 'Información sobre cursos, precios y promociones',
    content: (
      <>
        <LegalP>
          La información sobre los cursos (contenidos, duración, horas, modalidades, sedes, certificaciones, precios, formas de pago y
          promociones) es orientativa y puede cambiar sin previo aviso. Los precios se muestran en dólares estadounidenses (USD) como
          referencia.
        </LegalP>
        <LegalNote>
          Antes de inscribirte, confirma por WhatsApp al <LegalLink to={buildWhatsAppUrl()}>{WHATSAPP_DISPLAY}</LegalLink> las
          condiciones vigentes: fecha de inicio, horario, sede o modalidad, disponibilidad de cupos, precio final y forma de pago. La
          información del sitio no constituye por sí sola una oferta vinculante; la inscripción se formaliza con la confirmación de
          nuestro equipo y el pago acordado.
        </LegalNote>
      </>
    ),
  },
  {
    id: 'uso',
    title: 'Uso permitido del sitio',
    content: (
      <>
        <LegalP>Puedes usar el sitio para informarte sobre nuestra academia y nuestros cursos. Al hacerlo te comprometes a no:</LegalP>
        <LegalList
          items={[
            'usarlo con fines ilícitos o contrarios a estos términos;',
            'intentar acceder sin autorización a sus sistemas, interferir en su funcionamiento o introducir código malicioso;',
            'extraer su contenido de forma masiva o automatizada;',
            'hacerte pasar por Futuristas de la Radio, por su equipo o por otra persona.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'propiedad',
    title: 'Propiedad intelectual',
    content: (
      <>
        <LegalP>
          Los textos, los artículos del blog, las fotografías, el logotipo, la marca «Futuristas de la Radio», el diseño y los demás
          contenidos del sitio pertenecen a Futuristas de la Radio o a sus respectivos titulares, y están protegidos por la legislación
          venezolana sobre derecho de autor y propiedad industrial y por los tratados internacionales aplicables.
        </LegalP>
        <LegalP>
          Puedes compartir enlaces a nuestras páginas y citar fragmentos breves indicando la fuente y enlazando al sitio. Cualquier otra
          reproducción, distribución, modificación o uso comercial requiere nuestra autorización previa por escrito.
        </LegalP>
      </>
    ),
  },
  {
    id: 'blog',
    title: 'Contenido educativo del blog',
    content: (
      <LegalP>
        Los artículos del blog tienen fines educativos y divulgativos generales. No sustituyen la orientación profesional individual
        (por ejemplo, la de un especialista en salud vocal) ni garantizan un resultado concreto.
      </LegalP>
    ),
  },
  {
    id: 'enlaces',
    title: 'Enlaces y plataformas externas',
    content: (
      <LegalP>
        El sitio enlaza con plataformas de terceros como WhatsApp, Instagram y Facebook. No controlamos esas plataformas ni somos
        responsables de sus contenidos, condiciones o prácticas de privacidad. Los mensajes que nos envíes por ellas se rigen también
        por sus propias condiciones.
      </LegalP>
    ),
  },
  {
    id: 'responsabilidad',
    title: 'Disponibilidad y responsabilidad',
    content: (
      <>
        <LegalP>
          Procuramos que el sitio esté disponible y que su información sea correcta y esté actualizada, pero no podemos garantizar que
          esté libre de errores ni de interrupciones. Podemos modificar, suspender o retirar cualquier parte del sitio en cualquier
          momento.
        </LegalP>
        <LegalP>
          En la medida en que la ley lo permita, no somos responsables de los daños derivados del uso del sitio o de la imposibilidad de
          usarlo, ni de decisiones tomadas solo con base en la información publicada sin confirmarla con nosotros. Nada de lo anterior
          limita los derechos que la ley te reconozca como consumidor o usuario, ni la responsabilidad que no pueda excluirse legalmente.
        </LegalP>
      </>
    ),
  },
  {
    id: 'privacidad',
    title: 'Privacidad y cookies',
    content: (
      <LegalP>
        El tratamiento de tus datos personales se explica en la <LegalLink to={LEGAL_ROUTES.privacy}>Política de Privacidad</LegalLink>{' '}
        y el uso del almacenamiento del navegador, en la <LegalLink to={LEGAL_ROUTES.cookies}>Política de Cookies</LegalLink>.
      </LegalP>
    ),
  },
  {
    id: 'cambios',
    title: 'Cambios en estos términos',
    content: (
      <LegalP>
        Podemos actualizar estos términos. La versión vigente es siempre la publicada en esta página, con su fecha de actualización. Si
        sigues usando el sitio después de un cambio, se entiende que aceptas la nueva versión.
      </LegalP>
    ),
  },
  {
    id: 'ley',
    title: 'Ley aplicable',
    content: (
      <LegalP>
        Estos términos se rigen por las leyes de la República Bolivariana de Venezuela. Ante cualquier desacuerdo, te invitamos a
        escribirnos primero para buscar una solución amistosa. Si resides fuera de Venezuela, esto no te priva de la protección que te
        otorguen las normas imperativas de tu país de residencia.
      </LegalP>
    ),
  },
  {
    id: 'contacto',
    title: 'Contacto',
    content: (
      <LegalP>
        Para cualquier consulta sobre estos términos, escríbenos a{' '}
        <LegalLink to={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink> o por WhatsApp al{' '}
        <LegalLink to={buildWhatsAppUrl()}>{WHATSAPP_DISPLAY}</LegalLink>.
      </LegalP>
    ),
  },
];

export const TermsConditions: React.FC = () => (
  <LegalLayout
    path={LEGAL_ROUTES.terms}
    title="Términos y Condiciones de Uso"
    seoTitle="Términos y Condiciones"
    seoDescription="Condiciones de uso del sitio web de Futuristas de la Radio: información de cursos y precios, propiedad intelectual, enlaces externos y responsabilidad."
    intro={
      <LegalP>
        Te pedimos que leas estos términos antes de usar el sitio. Están escritos para ser claros: si algo no se entiende, escríbenos y
        te lo explicamos.
      </LegalP>
    }
    sections={sections}
  />
);
