import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Navigation, Copy, Check } from 'lucide-react';

export default function EventDetails({ ceremony, backgroundPhotos = [] }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(ceremony.mapsUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.open(ceremony.mapsUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const photoLeft = backgroundPhotos[0] || '/images/portada.png';
  const photoRight = backgroundPhotos[1] || photoLeft;

  return (
    <section className="relative px-5 py-10 overflow-hidden">
      {/* Fotos estilo Polaroid inclinadas sutilmente en el fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-3 bottom-3 flex items-center justify-between px-1"
      >
        <div className="w-28 -rotate-6 -translate-y-24 bg-white p-1.5 pb-5 shadow-polaroid border border-steelBlue/20 opacity-85">
          <img
            src={photoLeft}
            alt=""
            className="w-full h-24 object-cover"
          />
        </div>
        <div className="w-28 rotate-6 translate-y-28 bg-white p-1.5 pb-5 shadow-polaroid border border-steelBlue/20 opacity-85">
          <img
            src={photoRight}
            alt=""
            className="w-full h-24 object-cover"
          />
        </div>
      </div>

      {/* Tarjeta translúcida tipo papel vegetal (vellum) superpuesta */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 vellum-card border border-steelBlue/45 p-1.5 shadow-vellum"
      >
        <div className="border border-steelBlue/25 px-5 py-8 text-center">
          <p className="font-serif text-[10px] uppercase tracking-[0.28em] text-dustyBlue">
            Dónde y Cuándo
          </p>
          <h2 className="mt-1 font-script text-[42px] leading-none text-navySlate">
            {ceremony.sectionTitle || 'Ceremonia'}
          </h2>
          <p className="mt-1 font-serif text-xs uppercase tracking-[0.22em] text-slateGray">
            {ceremony.title}
          </p>

          <div className="w-10 h-[1px] bg-steelBlue/50 mx-auto my-5" />

          <p className="font-serif italic text-2xl text-charcoal">
            {ceremony.venue}
          </p>

          <div className="mt-4 flex flex-col items-center space-y-2 text-sm text-slateGray font-light">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-dustyBlue" strokeWidth={1.6} />
              <span>{ceremony.time}</span>
            </div>

            <div className="flex items-start justify-center gap-2 max-w-xs">
              <MapPin
                className="w-4 h-4 text-dustyBlue shrink-0 mt-0.5"
                strokeWidth={1.6}
              />
              <span>{ceremony.address}</span>
            </div>
          </div>

          {ceremony.note && (
            <p className="mt-4 text-xs italic text-slateGray/90 px-2">
              {ceremony.note}
            </p>
          )}

          {/* Mapa interactivo de Google Maps integrado */}
          {ceremony.mapsEmbedUrl && (
            <div className="mt-6 overflow-hidden rounded-sm border border-steelBlue/40 bg-white shadow-sm">
              <div className="relative w-full h-52">
                <iframe
                  title={`Ubicación en Google Maps - ${ceremony.venue}`}
                  src={ceremony.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-3 py-2 bg-silk/95 border-t border-steelBlue/20 flex items-center justify-between text-[11px] text-slateGray">
                <span className="truncate">{ceremony.venue}</span>
                <span className="text-dustyBlue uppercase tracking-[0.16em] text-[9px] shrink-0 ml-2 font-medium">
                  Google Maps
                </span>
              </div>
            </div>
          )}

          {/* Botones de ubicación en forma de píldora con borde fino oscuro y fondo transparente */}
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={ceremony.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[46px] rounded-full border border-navySlate bg-transparent inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-navySlate font-medium transition-colors duration-300 hover:bg-navySlate hover:text-white active:scale-[0.99]"
            >
              <Navigation className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Ver ubicación en Google Maps</span>
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="w-full min-h-[42px] rounded-full border border-charcoal/50 bg-transparent inline-flex items-center justify-center gap-2 px-5 py-2 text-[10px] uppercase tracking-[0.2em] text-charcoal transition-colors duration-300 hover:border-navySlate hover:bg-navySlate/5 active:scale-[0.99] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-sage" strokeWidth={1.9} />
                  <span>¡Enlace copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-dustyBlue" strokeWidth={1.6} />
                  <span>Copiar enlace de ubicación</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
