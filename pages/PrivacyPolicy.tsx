import React from 'react';
import { LegalLayout, LegalLink, LegalList, LegalNote, LegalP, LegalSection, LegalStrong } from '../components/LegalLayout';
import { CONTACT_EMAIL, LEGAL_ROUTES, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../components/legalInfo';

const sections: LegalSection[] = [
  {
    id: 'responsable',
    title: 'Quién es responsable de tus datos',
    content: (
      <>
        <LegalP>
          El responsable del tratamiento de los datos personales relacionados con este sitio web es la Academia{' '}
          <LegalStrong>«Futuristas de la Radio»</LegalStrong> (en adelante, «Futuristas de la Radio» o «nosotros»), con sede central
          en La Campiña, Caracas, Venezuela.
        </LegalP>
        <LegalP>Puedes comunicarte con nosotros por cualquiera de estos medios:</LegalP>
        <LegalList
          items={[
            <>
              Correo electrónico: <LegalLink to={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink>
            </>,
            <>
              WhatsApp: <LegalLink to={buildWhatsAppUrl()}>{WHATSAPP_DISPLAY}</LegalLink>
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'resumen',
    title: 'Resumen',
    content: (
      <LegalList
        items={[
          'El sitio no tiene registro de usuarios, ni formularios que envíen o guarden datos en nuestros servidores, ni pagos en línea.',
          'No usamos cookies, ni herramientas de análisis, publicidad o seguimiento.',
          'Solo guardamos en tu navegador la elección que hagas en el aviso de cookies.',
          'Si nos escribes por WhatsApp o por correo electrónico, usamos tus datos para responderte y, si te inscribes, para gestionar tu inscripción.',
          'Como cualquier sitio web, el servidor y nuestro proveedor de red registran datos técnicos mínimos de cada visita por motivos de seguridad.',
        ]}
      />
    ),
  },
  {
    id: 'datos',
    title: 'Qué datos tratamos y para qué',
    content: (
      <>
        <h3 className="text-xl font-bold text-white mt-6 mb-3">a) Datos técnicos de la visita</h3>
        <LegalP>
          Al visitar el sitio, tu navegador envía automáticamente cierta información técnica: dirección IP, fecha y hora, página
          solicitada, página de procedencia, tipo de navegador y sistema operativo, y el resultado de la solicitud. El servidor que
          aloja el sitio y nuestro proveedor de red y seguridad (Cloudflare) la registran para entregar las páginas, prevenir abusos y
          ataques, y diagnosticar errores. No la usamos para crear perfiles ni para identificarte, salvo que sea necesario para
          investigar un incidente de seguridad.
        </LegalP>

        <h3 className="text-xl font-bold text-white mt-6 mb-3">b) Formulario de orientación y mensajes por WhatsApp</h3>
        <LegalP>
          En la página de inicio puedes pedir orientación o dejarnos una duda, un comentario o una sugerencia. El formulario te pide tu
          nombre, el curso que te interesa, la modalidad que prefieres (opcional), el tipo de mensaje y el mensaje.{' '}
          <LegalStrong>El sitio no envía ni guarda esos datos</LegalStrong>: al pulsar «Enviar por WhatsApp», tu navegador abre el
          WhatsApp oficial de la academia con el texto ya escrito, para que lo revises y decidas si lo envías. Si cierras WhatsApp sin
          enviarlo, no recibimos nada. Lo mismo ocurre con los botones de inscripción, de consulta y el botón flotante de WhatsApp, que
          solo abren la conversación con un texto sugerido (por ejemplo, el nombre del curso).
        </LegalP>
        <LegalP>
          Si envías el mensaje, recibiremos lo que escribiste, tu número de teléfono y el nombre y la foto de tu perfil de WhatsApp
          (según tu configuración). Usamos esos datos para responder tu consulta, orientarte sobre los cursos que te interesan y, si
          decides inscribirte, gestionar tu inscripción. No los usamos para enviarte publicidad que no hayas pedido.
        </LegalP>

        <h3 className="text-xl font-bold text-white mt-6 mb-3">c) Mensajes por correo electrónico</h3>
        <LegalP>
          Si nos escribes a {CONTACT_EMAIL}, tratamos tu dirección de correo, tu nombre y el contenido del mensaje con los mismos fines.
        </LegalP>

        <h3 className="text-xl font-bold text-white mt-6 mb-3">d) Inscripciones y pagos</h3>
        <LegalP>
          Las inscripciones y los pagos no se realizan en este sitio: se coordinan directamente con nuestro equipo por WhatsApp. Los datos
          que nos facilites en ese proceso se usan para gestionar tu inscripción, tu participación en el curso y las obligaciones
          administrativas que correspondan.
        </LegalP>

        <h3 className="text-xl font-bold text-white mt-6 mb-3">e) Tu elección sobre cookies</h3>
        <LegalP>
          Guardamos en el almacenamiento local de tu navegador la elección que haces en el aviso de cookies (versión, fecha y categorías
          aceptadas o rechazadas). Ese dato no sale de tu dispositivo ni lo recibimos. Más detalles en la{' '}
          <LegalLink to={LEGAL_ROUTES.cookies}>Política de Cookies</LegalLink>.
        </LegalP>
        <LegalNote>
          Hoy el sitio no usa herramientas de análisis ni de publicidad. Si en el futuro incorporamos una herramienta de análisis (por
          ejemplo, para contar visitas de forma agregada), la describiremos en estas políticas y{' '}
          <LegalStrong>solo se cargará si das tu consentimiento</LegalStrong> en el aviso de cookies. Podrás retirarlo cuando quieras.
        </LegalNote>

        <h3 className="text-xl font-bold text-white mt-6 mb-3">f) Egresados que aparecen en el sitio</h3>
        <LegalP>
          Si eres egresado y apareces en el sitio con tu nombre, fotografía o testimonio y quieres que corrijamos o retiremos esa
          información, escríbenos y lo atenderemos.
        </LegalP>
      </>
    ),
  },
  {
    id: 'base',
    title: 'Por qué podemos tratarlos',
    content: (
      <LegalList
        items={[
          <>
            <LegalStrong>Tu solicitud:</LegalStrong> cuando nos escribes, tratamos tus datos para responderte y, si te inscribes, para
            cumplir lo acordado contigo.
          </>,
          <>
            <LegalStrong>Interés legítimo:</LegalStrong> mantener el sitio seguro y funcionando (datos técnicos de la visita).
          </>,
          <>
            <LegalStrong>Tu consentimiento:</LegalStrong> para cualquier cookie o herramienta opcional que pudiéramos usar en el futuro.
            Hoy no usamos ninguna.
          </>,
          <>
            <LegalStrong>Obligaciones legales:</LegalStrong> cuando una norma o una autoridad competente nos exija conservar o
            comunicar información.
          </>,
        ]}
      />
    ),
  },
  {
    id: 'terceros',
    title: 'Con quién se comparten',
    content: (
      <>
        <LegalP>No vendemos ni alquilamos tus datos personales. Solo intervienen los proveedores necesarios para operar:</LegalP>
        <LegalList
          items={[
            <>
              <LegalStrong>Proveedor de alojamiento:</LegalStrong> el servidor privado virtual (VPS) contratado por nosotros, donde
              funciona el servidor web del sitio.
            </>,
            <>
              <LegalStrong>Cloudflare, Inc.:</LegalStrong> red de distribución y protección que recibe las solicitudes al sitio antes de
              que lleguen a nuestro servidor. Trata los datos técnicos de la visita conforme a su propia política de privacidad.
            </>,
            <>
              <LegalStrong>WhatsApp (Meta Platforms):</LegalStrong> si eliges escribirnos por WhatsApp, la comunicación se rige también
              por las condiciones y la política de privacidad de WhatsApp.
            </>,
            <>
              <LegalStrong>Google (Gmail):</LegalStrong> si nos escribes por correo electrónico, el mensaje se gestiona en el servicio de
              correo de Google.
            </>,
            <>
              <LegalStrong>Autoridades:</LegalStrong> únicamente cuando la ley lo exija.
            </>,
          ]}
        />
        <LegalP>
          Algunos de estos proveedores operan servidores fuera de Venezuela, por ejemplo en Estados Unidos o en la Unión Europea, por lo
          que tus datos pueden tratarse en otros países. Trabajamos solo con proveedores reconocidos que aplican medidas de seguridad.
        </LegalP>
      </>
    ),
  },
  {
    id: 'enlaces',
    title: 'Enlaces y servicios de terceros',
    content: (
      <>
        <LegalP>
          Las fuentes tipográficas, las imágenes y el código del sitio se sirven desde nuestro propio servidor. El sitio no inserta
          videos, mapas, botones sociales ni otros contenidos que se carguen automáticamente desde terceros.
        </LegalP>
        <LegalP>
          Los accesos a Instagram, Facebook y WhatsApp son enlaces simples: solo se abren si los pulsas. A partir de ese momento sales de
          nuestro sitio y se aplican las condiciones y políticas de privacidad de esas plataformas.
        </LegalP>
      </>
    ),
  },
  {
    id: 'conservacion',
    title: 'Cuánto tiempo los conservamos',
    content: (
      <LegalList
        items={[
          'Datos técnicos de la visita: durante un periodo limitado, el necesario para la seguridad y el diagnóstico del sitio.',
          'Conversaciones por WhatsApp o correo: mientras sean necesarias para atender tu consulta o tu relación académica con nosotros y, después, solo el tiempo que exijan las obligaciones legales, o hasta que solicites su eliminación cuando proceda.',
          'Tu elección sobre cookies: en tu navegador, hasta que la cambies o borres los datos del sitio. Si cambiamos el uso de cookies, te pediremos de nuevo tu elección.',
        ]}
      />
    ),
  },
  {
    id: 'derechos',
    title: 'Tus derechos',
    content: (
      <>
        <LegalP>
          Cualquier persona, resida o no en Venezuela, puede pedirnos en todo momento y sin costo:
        </LegalP>
        <LegalList
          items={[
            <>
              <LegalStrong>Acceso:</LegalStrong> saber si tratamos datos tuyos, cuáles, para qué y de dónde los obtuvimos.
            </>,
            <>
              <LegalStrong>Rectificación y actualización:</LegalStrong> corregir datos inexactos o incompletos.
            </>,
            <>
              <LegalStrong>Eliminación:</LegalStrong> borrar tus datos cuando ya no sean necesarios o cuando no exista una obligación
              legal de conservarlos.
            </>,
            <>
              <LegalStrong>Oposición y retiro del consentimiento:</LegalStrong> dejar de recibir mensajes nuestros o revocar un permiso
              que nos hayas dado, sin que ello afecte lo realizado antes.
            </>,
          ]}
        />
        <LegalNote>
          En Venezuela, la Constitución reconoce el derecho de toda persona a acceder a la información y a los datos que sobre sí misma
          consten en registros oficiales o privados, a conocer el uso que se haga de ellos y su finalidad, y a solicitar su
          actualización, rectificación o destrucción si fuesen erróneos o afectasen ilegítimamente sus derechos (artículo 28), así como
          el derecho a la protección de su honor, vida privada, intimidad, propia imagen, confidencialidad y reputación (artículo 60).
        </LegalNote>
        <LegalP>
          Si te encuentras en la Unión Europea o en el Espacio Económico Europeo, el Reglamento General de Protección de Datos (RGPD)
          puede reconocerte además los derechos de limitación del tratamiento y de portabilidad, y el derecho a presentar una reclamación
          ante la autoridad de protección de datos de tu país. Si te encuentras en otro país, atenderemos tu solicitud en los mismos
          términos y respetaremos los derechos que te reconozca tu legislación.
        </LegalP>
        <LegalP>
          Para ejercer tus derechos, escríbenos a <LegalLink to={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink> o por WhatsApp
          al {WHATSAPP_DISPLAY}, indicando «Privacidad» y lo que solicitas. Podemos pedirte datos adicionales para confirmar tu
          identidad. Responderemos lo antes posible y, como máximo, dentro de los 30 días siguientes.
        </LegalP>
        <LegalP>
          Ten en cuenta que borrar una conversación de WhatsApp en tu teléfono no elimina la copia que recibimos: si quieres que la
          borremos, pídenoslo.
        </LegalP>
      </>
    ),
  },
  {
    id: 'menores',
    title: 'Menores de edad',
    content: (
      <LegalP>
        Nuestros cursos no tienen límite de edad. Si eres menor de 18 años, contáctanos con la participación de tu madre, padre o
        representante legal. Si detectamos que hemos recibido datos de un menor sin esa participación, los eliminaremos.
      </LegalP>
    ),
  },
  {
    id: 'seguridad',
    title: 'Seguridad',
    content: (
      <LegalP>
        Aplicamos medidas técnicas razonables para proteger el sitio y la información: conexión cifrada (HTTPS), una política de
        seguridad de contenidos que impide cargar código de terceros y un servidor que no almacena datos de los visitantes más allá de
        los registros técnicos. Ningún sistema es infalible; si detectamos un incidente que afecte tus datos, actuaremos para
        contenerlo y te informaremos cuando corresponda.
      </LegalP>
    ),
  },
  {
    id: 'cambios',
    title: 'Cambios en esta política',
    content: (
      <LegalP>
        Podemos actualizar esta política para reflejar cambios en el sitio o en la normativa. Publicaremos la nueva versión en esta
        página con su fecha de actualización. Si un cambio afecta al uso de cookies o herramientas opcionales, te pediremos de nuevo tu
        elección antes de activarlas.
      </LegalP>
    ),
  },
];

export const PrivacyPolicy: React.FC = () => (
  <LegalLayout
    path={LEGAL_ROUTES.privacy}
    title="Política de Privacidad"
    seoTitle="Política de Privacidad"
    seoDescription="Cómo trata Futuristas de la Radio los datos personales de quienes visitan su sitio web o la contactan por WhatsApp o correo, y cómo ejercer tus derechos."
    intro={
      <LegalP>
        En Futuristas de la Radio respetamos tu privacidad. Esta política explica qué datos personales se tratan cuando visitas{' '}
        <LegalStrong>futuristasdelaradio.com</LegalStrong> (el «sitio») o nos contactas desde él, con qué fines, con quién se comparten
        y cómo puedes ejercer tus derechos. Describe lo que el sitio hace realmente hoy.
      </LegalP>
    }
    sections={sections}
  />
);
