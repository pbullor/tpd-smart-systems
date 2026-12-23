import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Política de privacidad de TPD Smart Systems. Cómo recopilamos, usamos y protegemos tu información.",
};

export default function PrivacidadPage() {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-tpd-darker/90 backdrop-blur-xl border-b border-tpd-border/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo-isotipo.svg"
              alt=""
              width={32}
              height={32}
              className="w-8 h-8"
            />
            <div className="flex items-baseline gap-1.5">
              <span className="text-[1.1rem] font-bold text-white tracking-tight">
                TPD
              </span>
              <span className="text-[0.8rem] font-medium text-tpd-text-muted tracking-wide">
                Smart Systems
              </span>
            </div>
          </Link>
          <Link
            href="/"
            className="text-sm text-tpd-text-muted hover:text-white transition-colors duration-200 flex items-center gap-1.5"
          >
            <ArrowLeft size={14} />
            Volver al inicio
          </Link>
        </div>
      </nav>

      <main className="pt-28 pb-20 px-6 lg:px-8">
        <article className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Política de Privacidad
          </h1>
          <p className="text-sm text-tpd-text-dim mb-12">
            Última actualización: 23 de diciembre de 2026
          </p>

          <div className="space-y-10 text-[0.95rem] leading-relaxed text-tpd-text-muted">
            <section>
              <h2 className="text-lg font-semibold text-white mb-3">
                1. Información general
              </h2>
              <p>
                TPD Smart Systems (&quot;nosotros&quot;, &quot;nuestro&quot; o
                &quot;la empresa&quot;) con domicilio en Buenos Aires,
                Argentina, se compromete a proteger la privacidad de los
                usuarios de nuestro sitio web{" "}
                <span className="text-tpd-teal-light">tpdsmart.com</span> y los
                servicios asociados. Esta política describe cómo recopilamos,
                usamos y protegemos tu información personal.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-3">
                2. Información que recopilamos
              </h2>
              <p className="mb-3">
                Podemos recopilar los siguientes tipos de información:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-tpd-text">
                    Información de contacto:
                  </strong>{" "}
                  nombre, correo electrónico, teléfono y empresa, cuando nos
                  contactás voluntariamente a través de nuestros formularios o
                  correo electrónico.
                </li>
                <li>
                  <strong className="text-tpd-text">
                    Información de navegación:
                  </strong>{" "}
                  dirección IP, tipo de navegador, páginas visitadas, tiempo de
                  permanencia y otros datos analíticos recopilados
                  automáticamente.
                </li>
                <li>
                  <strong className="text-tpd-text">Cookies:</strong> utilizamos
                  cookies y tecnologías similares para mejorar la experiencia del
                  usuario y analizar el tráfico del sitio.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-3">
                3. Uso de la información
              </h2>
              <p className="mb-3">
                La información recopilada se utiliza para:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Responder a consultas y solicitudes de contacto.</li>
                <li>
                  Mejorar nuestro sitio web, productos y servicios.
                </li>
                <li>
                  Enviar comunicaciones comerciales relevantes, solo con tu
                  consentimiento previo.
                </li>
                <li>
                  Cumplir con obligaciones legales y regulatorias.
                </li>
                <li>
                  Analizar el uso del sitio para optimizar la experiencia del
                  usuario.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-3">
                4. Compartición de datos
              </h2>
              <p>
                No vendemos, alquilamos ni compartimos tu información personal
                con terceros, excepto cuando sea necesario para: (a) proveer
                nuestros servicios a través de proveedores de confianza que
                operan bajo acuerdos de confidencialidad; (b) cumplir con
                requerimientos legales; o (c) proteger nuestros derechos o
                seguridad.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-3">
                5. Seguridad de los datos
              </h2>
              <p>
                Implementamos medidas técnicas y organizativas apropiadas para
                proteger tu información contra acceso no autorizado, alteración,
                divulgación o destrucción. Esto incluye el uso de conexiones
                cifradas (HTTPS) y controles de acceso internos.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-3">
                6. Tus derechos
              </h2>
              <p className="mb-3">
                De acuerdo con la Ley de Protección de Datos Personales N°
                25.326 de Argentina, tenés derecho a:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Acceder a tus datos personales que tengamos almacenados.
                </li>
                <li>
                  Solicitar la rectificación de datos inexactos o incompletos.
                </li>
                <li>
                  Solicitar la supresión de tus datos cuando ya no sean
                  necesarios.
                </li>
                <li>
                  Oponerte al tratamiento de tus datos para fines comerciales.
                </li>
              </ul>
              <p className="mt-3">
                Para ejercer estos derechos, podés contactarnos a{" "}
                <a
                  href="mailto:hola@tpdsmart.com"
                  className="text-tpd-teal-light hover:text-white transition-colors"
                >
                  hola@tpdsmart.com
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-3">
                7. Retención de datos
              </h2>
              <p>
                Conservamos tu información personal solo durante el tiempo
                necesario para cumplir con los fines para los que fue recopilada,
                o según lo requiera la legislación vigente.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-3">
                8. Servicios de terceros
              </h2>
              <p>
                Nuestro sitio puede utilizar servicios de análisis de terceros
                (como Google Analytics) que recopilan información de forma
                independiente. Te recomendamos revisar las políticas de
                privacidad de estos servicios para entender cómo manejan tus
                datos.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-3">
                9. Cambios en esta política
              </h2>
              <p>
                Nos reservamos el derecho de actualizar esta política de
                privacidad en cualquier momento. Los cambios serán publicados en
                esta página con la fecha de última actualización. Te
                recomendamos revisarla periódicamente.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-3">
                10. Contacto
              </h2>
              <p>
                Si tenés preguntas o inquietudes sobre esta política de
                privacidad, podés contactarnos en:
              </p>
              <div className="mt-4 p-5 rounded-xl bg-tpd-card border border-tpd-border">
                <p className="text-white font-medium">TPD Smart Systems</p>
                <p className="mt-1">Buenos Aires, Argentina</p>
                <p className="mt-1">
                  <a
                    href="mailto:hola@tpdsmart.com"
                    className="text-tpd-teal-light hover:text-white transition-colors"
                  >
                    hola@tpdsmart.com
                  </a>
                </p>
              </div>
            </section>
          </div>
        </article>
      </main>

      <footer className="border-t border-tpd-border/60 bg-tpd-darker">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-tpd-text-dim">
            &copy; {new Date().getFullYear()} TPD Smart Systems. Todos los
            derechos reservados.
          </p>
          <Link
            href="/"
            className="text-xs text-tpd-text-dim hover:text-white transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </footer>
    </>
  );
}
