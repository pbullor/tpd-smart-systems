import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-tpd-border/60 bg-tpd-darker">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5 mb-4">
              <Image src="/logo-isotipo.svg" alt="" width={32} height={32} className="w-8 h-8" />
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-bold text-white tracking-tight">
                  TPD
                </span>
                <span className="text-xs font-medium text-tpd-text-muted tracking-wide">
                  Smart Systems
                </span>
              </div>
            </div>
            <p className="text-sm text-tpd-text-muted leading-relaxed">
              Tecnología propia para infraestructura inteligente.
            </p>
            <p className="text-xs text-tpd-text-dim mt-1">
              Industrial IoT Solutions
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <div>
              <div className="text-xs text-tpd-text-dim tracking-widest uppercase mb-4">
                Soluciones
              </div>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="https://lockers.tpdsmart.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-tpd-text-muted hover:text-white transition-colors duration-200"
                  >
                    Smart Lockers
                  </a>
                </li>
                {["Smart ESL", "Smart Access", "Smart Platform"].map((s) => (
                  <li key={s}>
                    <a
                      href="#soluciones"
                      className="text-sm text-tpd-text-muted hover:text-white transition-colors duration-200"
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs text-tpd-text-dim tracking-widest uppercase mb-4">
                Contacto
              </div>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="mailto:hola@tpdsmart.com"
                    className="flex items-center gap-2 text-sm text-tpd-text-muted hover:text-white transition-colors duration-200"
                  >
                    <Mail size={14} strokeWidth={1.5} />
                    hola@tpdsmart.com
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-sm text-tpd-text-muted hover:text-white transition-colors duration-200"
                  >
                    <ExternalLink size={14} strokeWidth={1.5} />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/tpdsmart"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-tpd-text-muted hover:text-white transition-colors duration-200"
                  >
                    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-tpd-border/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-tpd-text-dim">
            &copy; {new Date().getFullYear()} TPD Smart Systems. Todos los
            derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="text-xs text-tpd-text-dim hover:text-white transition-colors duration-200"
            >
              Política de Privacidad
            </Link>
            <span className="text-tpd-border">|</span>
            <p className="text-xs text-tpd-text-dim">
              Buenos Aires, Argentina
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
