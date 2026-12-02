/**
 * Política de tratamiento de datos, privacidad y cookies.
 *
 * @author Cristian Deysdayr Jimenez
 */

import { useEffect, useRef } from "react";
import { FormWindow } from "../../../components/ui/FormWindow.tsx";

type Part = "terminos" | "cookies";

type Props = {
  part: Part;
  onClose: () => void;
};

const SECTIONS = [
  ["responsable", "Quién es el responsable"],
  ["datos", "Qué datos se tratan"],
  ["fines", "Para qué se usan"],
  ["base", "Base legal"],
  ["encargados", "Con quién se comparten"],
  ["cookies", "Cookies y almacenamiento"],
  ["conservacion", "Cuánto tiempo se guardan"],
  ["derechos", "Tus derechos"],
  ["seguridad", "Seguridad"],
  ["menores", "Menores de edad"],
  ["cambios", "Cambios a esta política"],
] as const;

/**
 * Ventana con la política. La X cierra.
 * @param props - Tramo al que se abre y cierre.
 * @returns Modal de privacidad y cookies.
 */
export function PolicyWindow({ part, onClose }: Readonly<Props>) {
  const cookiesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (part === "cookies") cookiesRef.current?.scrollIntoView({ block: "start" });
  }, [part]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  };

  return (
    <FormWindow title="Privacidad y cookies" onClose={onClose} wide>
      <div className="form-window__body policy-text">
        <p className="policy-lead">
          Aquí te contamos, en palabras claras, qué datos se usan cuando visitas
          AGROTECH-T o creas una cuenta para operar una finca, para qué, con
          quién se comparten y cómo puedes pedir verlos, corregirlos o borrarlos.
        </p>
        <p className="policy-updated">Última actualización: 1 de diciembre de 2026</p>
        <p className="policy-index">Contenido</p>
        <nav className="policy-nav" aria-label="Contenido de la política">
          {SECTIONS.map(([id, label], index) => (
            <button key={id} type="button" onClick={() => go(id)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {label}
            </button>
          ))}
        </nav>

        <section id="responsable">
          <h3><span>01</span> Quién es el responsable</h3>
          <p>
            El responsable del tratamiento es quien opera AGROTECH-T, el servicio
            para llevar la cuenta, el inventario, el galpón, la bitácora y los
            sensores de una finca.
          </p>
          <p>
            Para una pregunta sobre esta política o sobre tus datos, pídelo al
            administrador de la plataforma. Si ya tienes cuenta, el nombre, el
            celular y el correo los actualizas en tu perfil. Lo que corresponde
            a una persona invitada lo atiende el administrador de esa finca.
          </p>
        </section>

        <section id="datos">
          <h3><span>02</span> Qué datos se tratan</h3>
          <p>Esta política cubre a quien crea una cuenta, a quien entra, a quien administra, opera o consulta una finca, a quien recibe o acepta una invitación, y a quien solo abre la página de acceso.</p>
          <p>De la cuenta se piden el primer nombre, el primer apellido, el número de identificación, el celular y el correo. La contraseña no se guarda como se escribe: solo queda una huella.</p>
          <p>De la finca se guarda lo que cada rol registre según su permiso: inventario, movimientos, fotos de productos, galpones, lotes, bitácora, invitaciones y lecturas de los sensores de esa finca. En una invitación se usan el correo y el rol que indique el administrador.</p>
          <p>Para comprobar la cuenta se puede enviar un código al correo, al celular por mensaje o por WhatsApp. Ese código solo sirve para esa comprobación.</p>
          <p>También se tratan datos técnicos de la visita, que registran los servicios que hacen funcionar el sitio: la dirección IP, el tipo de navegador y dispositivo, y la fecha y hora de la visita.</p>
          <p>No se piden datos sensibles, como datos de salud. No los escribas en la bitácora ni en otros campos libres.</p>
        </section>

        <section id="fines">
          <h3><span>03</span> Para qué se usan</h3>
          <ul>
            <li>Crear la cuenta y comprobar que quien entra es el titular.</li>
            <li>Enviar el código de acceso, de verificación o de recuperación.</li>
            <li>Operar inventario, galpón, bitácora y sensores de la finca.</li>
            <li>Enviar y aceptar invitaciones, y limitar cada rol a lo que puede ver o cambiar.</li>
            <li>Conservar la trazabilidad de lo que ocurrió en la finca.</li>
            <li>Mostrar el sitio, mantenerlo seguro y protegerlo de usos abusivos.</li>
            <li>Atender una solicitud de consulta, corrección o supresión.</li>
          </ul>
          <p>Los datos no se venden ni se usan para publicidad.</p>
        </section>

        <section id="base">
          <h3><span>04</span> Base legal</h3>
          <p>Tus datos se tratan conforme a la Ley 1581 de 2012 y al Decreto 1377 de 2013.</p>
          <p>
            La base es la autorización que das al marcar el cuadro antes de crear
            la cuenta. Esa autorización es necesaria para prestarte el servicio:
            sin la cuenta no hay sesión ni código. Quien ya tiene cuenta y sigue
            usándola mantiene el tratamiento descrito aquí. Quien solo abre la
            página de acceso no crea cuenta y no entrega nombre, identificación,
            celular ni correo.
          </p>
          <p>
            Los datos técnicos se tratan para que el sitio funcione y sea seguro.
            Cerrar el aviso de cookies no es esa autorización: solo oculta el aviso.
            Puedes revocar la autorización en cualquier momento, como se explica
            en la sección de tus derechos.
          </p>
        </section>

        <section id="encargados">
          <h3><span>05</span> Con quién se comparten</h3>
          <p>
            AGROTECH-T no entrega la base a terceros para que hagan su propio uso.
            Sí usa encargados que prestan una parte del servicio y tratan los
            datos solo para eso. Algunos están fuera de Colombia, así que los
            datos pueden transferirse a otros países, con el deber de guardarlos
            y de no usarlos para otro fin.
          </p>
          <div className="policy-table-wrap">
            <table className="policy-table">
              <thead>
                <tr>
                  <th>Servicio</th>
                  <th>Para qué</th>
                  <th>Qué recibe</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Render</td>
                  <td>Alojamiento del sitio y de la aplicación</td>
                  <td>IP, navegador, fecha y hora, y los datos que la aplicación guarda para funcionar</td>
                </tr>
                <tr>
                  <td>Base de datos</td>
                  <td>Guardar cuentas, fincas y la operación</td>
                  <td>Los datos de la cuenta y de la finca</td>
                </tr>
                <tr>
                  <td>Brevo</td>
                  <td>Correo, mensaje de texto y WhatsApp del código o del aviso</td>
                  <td>Correo o celular, y el texto de ese mensaje</td>
                </tr>
                <tr>
                  <td>Cloudflare R2</td>
                  <td>Fotos de los productos</td>
                  <td>La imagen del producto</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Solo se entregarían datos a una autoridad si una ley o una orden judicial lo exige.</p>
        </section>

        <section id="cookies" ref={cookiesRef}>
          <h3><span>06</span> Cookies y almacenamiento</h3>
          <p>
            Las cookies son pequeños archivos que un sitio guarda en el navegador.
            AGROTECH-T no usa cookies propias, ni cookies de analítica, de
            seguimiento o de publicidad.
          </p>
          <p>Lo que sí se guarda en este navegador es lo necesario para funcionar:</p>
          <ul>
            <li>
              En la pestaña, con el nombre <code>agrotech.token</code>, la sesión
              que permite reconocerte mientras esa pestaña sigue abierta. Se
              borra al cerrarla. No viaja como cookie. La aplicación la usa en
              cada solicitud a su servidor.
            </li>
            <li>
              También en la pestaña: <code>agrotech.token-at</code> (cuándo se
              abrió la sesión), <code>agrotech.pendingInvitation</code> (una
              invitación que aún no se acepta) y <code>agrotech-t.flash</code>
              (un aviso breve después de entrar). Se borran al cerrar la pestaña.
            </li>
            <li>
              En el almacenamiento local, con el nombre <code>agrotech.cookies</code>,
              la nota de que ya cerraste este aviso, para no mostrarlo en cada
              visita. No te identifica y no se envía a ningún servidor.
            </li>
            <li>
              En el almacenamiento local, con el nombre <code>agrotech-t.farm-inventories</code>,
              los grupos de inventario armados en este equipo, para volver a
              abrirlos. Puedes borrarlos limpiando los datos del sitio.
            </li>
          </ul>
          <p>
            Puedes bloquear o borrar el almacenamiento desde la configuración
            del navegador. El sitio sigue abriendo. Si borras la nota del aviso,
            volverá a mostrarse. Si borras la sesión, tendrás que entrar de nuevo.
          </p>
        </section>

        <section id="conservacion">
          <h3><span>07</span> Cuánto tiempo se guardan</h3>
          <ul>
            <li>Datos de la cuenta: mientras la cuenta siga activa. Puedes pedir que se borren.</li>
            <li>Datos de la finca: el tiempo necesario para la trazabilidad de la operación.</li>
            <li>Códigos de acceso: solo el tiempo necesario para comprobar la cuenta.</li>
            <li>Fotos de productos: mientras el producto siga en el inventario.</li>
            <li>Datos técnicos: el tiempo que los conserva cada servicio según su política, normalmente días o pocas semanas.</li>
            <li>Lo guardado en el navegador: hasta que cierres la pestaña o borres los datos del sitio.</li>
          </ul>
          <p>Si pides la supresión, se eliminan salvo lo que una norma obligue a conservar.</p>
        </section>

        <section id="derechos">
          <h3><span>08</span> Tus derechos</h3>
          <p>Según la Ley 1581 de 2012 puedes, en cualquier momento y sin costo:</p>
          <ul>
            <li>Conocer, actualizar y rectificar tus datos.</li>
            <li>Pedir prueba de la autorización que diste.</li>
            <li>Ser informado del uso que se les ha dado.</li>
            <li>Revocar la autorización y pedir la supresión, cuando no exista un deber legal de conservarlos.</li>
            <li>Presentar una queja ante la Superintendencia de Industria y Comercio.</li>
          </ul>
          <p>
            El nombre, el celular y el correo se actualizan desde el perfil. La
            identificación no se cambia en la aplicación, porque es la llave de
            la cuenta. La supresión de la cuenta y la revocación se piden al
            administrador de la plataforma. El administrador de la finca atiende
            lo que corresponda a las personas que invitó.
          </p>
        </section>

        <section id="seguridad">
          <h3><span>09</span> Seguridad</h3>
          <p>
            El sitio se sirve por conexión cifrada (HTTPS). La contraseña no se
            guarda en claro. Cada rol solo alcanza lo que su permiso permite. La
            sesión vive en la pestaña y se cierra con ella.
          </p>
          <p>
            No compartas la contraseña ni el código: quien los tenga entra como
            tú. Estas medidas reducen el riesgo. Ningún servicio en internet
            puede prometer un riesgo cero.
          </p>
        </section>

        <section id="menores">
          <h3><span>10</span> Menores de edad</h3>
          <p>
            El servicio está pensado para la operación de una finca. No está
            dirigido a menores de edad. No se tratan a sabiendas datos de
            menores sin la autorización de su representante. Si un registro de
            la finca incluye datos de un menor, quien lo carga debe contar con
            esa autorización.
          </p>
        </section>

        <section id="cambios">
          <h3><span>11</span> Cambios a esta política</h3>
          <p>
            Si cambia la forma de tratar los datos, se actualiza este texto y la
            fecha de arriba antes de aplicar el cambio. El texto vigente es el
            que se muestra en la aplicación. La autorización ya dada cubre las
            finalidades de esta página.
          </p>
        </section>
      </div>
    </FormWindow>
  );
}
