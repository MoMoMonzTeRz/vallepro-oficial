import React from 'react';
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Calculator,
} from 'lucide-react';
import { ValleProLogo } from './ValleProLogo';

interface FooterProps {
  onOpenCotizador?: () => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCotizador }) => {
  const whatsappNumber = '56991825700';

  const handleOpenCotizador = () => {
    if (onOpenCotizador) {
      onOpenCotizador();
    } else {
      window.dispatchEvent(new CustomEvent('open-cotizador'));
    }
  };

  return (
    <footer id="contacto" className="bg-[#060709] border-t border-slate-800/80 text-slate-400 text-xs pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="inline-block" title="Valle Pro • Tecnología Física-Digital">
              <ValleProLogo size="md" showSubtext={true} />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-normal pt-1">
              Estudio tecnológico y agencia digital del Valle del Aconcagua especialista en soportes NFC inteligentes, cartas web interactivas, blindaje de reputación y optimización de Google Maps.
            </p>
            <div className="text-[11px] font-mono text-amber-400">
              vallepro.cl • Los Andes &amp; San Felipe, Chile
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <div className="font-bold text-white font-display text-sm mb-3">Estudio &amp; Hardware</div>
            <ul className="space-y-2 text-xs">
              <li><a href="#hero" className="hover:text-amber-400 transition">Inicio</a></li>
              <li><a href="#live-mirror" className="hover:text-amber-400 transition">Demos en Vivo</a></li>
              <li><a href="#filtro-resenas" className="hover:text-amber-400 transition">Sistema de Blindaje de Reseñas</a></li>
              <li><a href="#hardware" className="hover:text-amber-400 transition">Stands Acrílicos T Invertida 14x10 cm</a></li>
              <li><a href="#planes" className="hover:text-amber-400 transition">Planes e Inversión CLP</a></li>
              <li>
                <button
                  type="button"
                  onClick={handleOpenCotizador}
                  className="text-amber-400 hover:text-amber-300 font-bold transition flex items-center gap-1.5"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Cotizador en Línea</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Demos */}
          <div className="space-y-2">
            <div className="font-bold text-white font-display text-sm mb-3">Demos de Clientes</div>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://menu.vallepro.cl/?rest=la-montana-coffeebar&table=mesa-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 transition flex items-center gap-1.5"
                >
                  <span>La Montaña Coffee Bar</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://menu.vallepro.cl/?rest=barberia-aconcagua&table=estacion-matias"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 transition flex items-center gap-1.5"
                >
                  <span>Barbería Aconcagua</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://menu.vallepro.cl/?rest=lukoton-los-andes&table=mesa-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 transition flex items-center gap-1.5"
                >
                  <span>Lukotón Los Andes</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <span className="text-[11px] text-slate-500 font-mono">
                  Soportes calibrados en Aconcagua
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-3">
            <div className="font-bold text-white font-display text-sm mb-3">Soporte &amp; Instalación</div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Valle del Aconcagua, Región de Valparaíso</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola Valle Pro, me gustaría cotizar sus servicios para mi local.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition underline font-mono font-bold text-emerald-300"
              >
                WhatsApp Oficial
              </a>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <a
                href={`tel:+${whatsappNumber}`}
                className="hover:text-white transition"
              >
                +56 9 9182 5700
              </a>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
              <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
              <a
                href="mailto:contacto@vallepro.cl"
                className="hover:text-white transition"
              >
                contacto@vallepro.cl
              </a>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleOpenCotizador}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-md transition active:scale-95"
                title="Calcular cotización interactiva en CLP"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Cotizar en Línea</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <div>
            © {new Date().getFullYear()} Valle Pro • reseñas del valle (vallepro.cl) • Todos los derechos reservados.
          </div>
          <div className="flex items-center gap-3 text-slate-500">
            <span>Hardware &amp; software diseñado para Los Andes y San Felipe</span>
          </div>
        </div>
      </div>
    </footer>
  );
};