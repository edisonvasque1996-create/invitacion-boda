import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Copy, Check } from 'lucide-react';

export default function EventDetails({
  ceremony,
  itinerary,
  backgroundPhotos = [],
}) {
  const [copiedMap, setCopiedMap] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const receptionItem = itinerary?.items?.[1];

  const handleCopy = async (text, setter, fallbackUrl) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 2500);
    } catch {
      if (fallbackUrl) {
        window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
      }
    }
  };

  const renderCalligraphicHeader = (word) => {
    const initial = word.charAt(0);
    const rest = word.slice(1);
    return (
      <h2 className="flex items-baseline justify-center">
        <span className="font-script text-[48px] leading-none text-steelBlue -mr-0.5">
          {initial}
        </span>
        <span className="font-serif text-lg uppercase tracking-[0.24em] text-navyDeep">
          {rest}
        </span>
      </h2>
    );
  };

  const polaroid1 = backgroundPhotos[0] || '/images/portada.png';
  const polaroid2 = backgroundPhotos[1] || '/images/galeria/foto-1.jpeg';
  const polaroid3 = backgroundPhotos[2] || '/images/og-preview.png';

  return (
    <section className="relative px-5 pt-14 pb-10 overflow-hidden">
      {/* 3 fotos estilo Polaroid inclinadas y superpuestas en el fondo superior izquierdo y derecho */}
      <div aria-hidden="true" className="pointer-events-none relative h-28 mb-[-86px]">
        <div className="absolute -left-2 top-0 w-28 -rotate-[11deg] bg-white p-1.5 pb-6 shadow-polaroid border border-steelBlue/15">
          <img src={polaroid1} alt="" className="w-full h-24 object-cover" />
        </div>
        <div className="absolute left-16 top-4 w-28 rotate-[6deg] bg-white p-1.5 pb-6 shadow-polaroid border border-steelBlue/15 z-[1]">
          <img src={polaroid2} alt="" className="w-full h-24 object-cover" />
        </div>
        <div className="absolute right-2 top-2 w-24 rotate-[12deg] bg-white p-1.5 pb-5 shadow-polaroid border border-steelBlue/15">
          <img src={polaroid3} alt="" className="w-full h-20 object-cover" />
        </div>
      </div>

      {/* Tarjeta translúcida rectangular tipo papel vegetal (Vellum) */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 vellum-sheet border border-steelBlue/40 p-1.5 shadow-vellum"
      >
        <div className="border border-steelBlue/20 px-5 py-8 text-center">
          {/* Bloque 1: Ceremonia */}
          <div>
            {renderCalligraphicHeader(ceremony.sectionTitle || 'Ceremonia')}

            <p className="mt-2 font-serif italic text-2xl text-charcoal">
              {ceremony.venue}
            </p>

            <div className="mt-3 flex flex-col items-center space-y-1.5 text-sm text-slateBlue">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-dustyBlue" strokeWidth={1.6} />
                <span>{ceremony.time}</span>
              </div>
              <div className="flex items-start justify-center gap-1.5 max-w-xs">
                <MapPin
                  className="w-3.5 h-3.5 text-dustyBlue shrink-0 mt-1"
                  strokeWidth={1.6}
                />
                <span>{ceremony.address}</span>
              </div>
            </div>

            {ceremony.note && (
              <p className="mt-3 text-xs italic text-slateBlue/90">
                {ceremony.note}
              </p>
            )}

            {/* Mapa interactivo embebido de Google Maps */}
            {ceremony.mapsEmbedUrl && (
              <div className="mt-5 overflow-hidden border border-steelBlue/35 bg-white shadow-sm">
                <div className="w-full h-44">
                  <iframe
                    title={`Ubicación en Google Maps - ${ceremony.venue}`}
                    src={ceremony.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            )}

            {/* Botón píldora UBICACIÓN transparente con borde fino oscuro */}
            <div className="mt-5 flex flex-col items-center gap-2.5">
              <a
                href={ceremony.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-w-[180px] rounded-full border border-navyDeep bg-transparent px-7 py-2.5 font-serif text-[11px] uppercase tracking-[0.26em] text-navyDeep transition-colors duration-300 hover:bg-navyDeep hover:text-white active:scale-[0.98]"
              >
                UBICACIÓN
              </a>

              <button
                type="button"
                onClick={() =>
                  handleCopy(ceremony.mapsUrl, setCopiedMap, ceremony.mapsUrl)
                }
                className="inline-flex items-center gap-1.5 text-[11px] text-slateBlue hover:text-navyDeep transition-colors cursor-pointer"
              >
                {copiedMap ? (
                  <>
                    <Check className="w-3 h-3 text-sage" strokeWidth={2} />
                    <span>¡Enlace de Google Maps copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-dustyBlue" strokeWidth={1.6} />
                    <span>Copiar enlace de ubicación</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Separador fino entre Ceremonia y Recepción */}
          {receptionItem && (
            <>
              <div className="w-16 h-[1px] bg-steelBlue/40 mx-auto my-8" />

              {/* Bloque 2: Recepción / Brindis y bocadillos */}
              <div>
                {renderCalligraphicHeader(
                  itinerary.sectionTitle || 'Recepción'
                )}

                <p className="mt-2 font-serif italic text-2xl text-charcoal">
                  {receptionItem.title}
                </p>

                <div className="mt-3 flex flex-col items-center space-y-1.5 text-sm text-slateBlue">
                  <div className="flex items-center gap-1.5">
                    <Clock
                      className="w-3.5 h-3.5 text-dustyBlue"
                      strokeWidth={1.6}
                    />
                    <span>{receptionItem.time}</span>
                  </div>
                  <div className="flex items-start justify-center gap-1.5 max-w-xs">
                    <MapPin
                      className="w-3.5 h-3.5 text-dustyBlue shrink-0 mt-1"
                      strokeWidth={1.6}
                    />
                    <span>{receptionItem.location}</span>
                  </div>
                </div>

                {receptionItem.description && (
                  <p className="mt-3 text-xs font-light text-slateBlue leading-relaxed max-w-xs mx-auto">
                    {receptionItem.description}
                  </p>
                )}

                {/* Botón píldora UBICACIÓN para Recepción */}
                <div className="mt-5 flex flex-col items-center gap-2">
                  <a
                    href={
                      receptionItem.mapsUrl ||
                      'https://maps.app.goo.gl/PdQ7GTcvtckwvDqd6'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-w-[180px] rounded-full border border-navyDeep bg-transparent px-7 py-2.5 font-serif text-[11px] uppercase tracking-[0.26em] text-navyDeep transition-colors duration-300 hover:bg-navyDeep hover:text-white active:scale-[0.98]"
                  >
                    UBICACIÓN
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        receptionItem.mapsUrl || receptionItem.location,
                        setCopiedAddress,
                        receptionItem.mapsUrl
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-[11px] text-slateBlue hover:text-navyDeep transition-colors cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3 h-3 text-sage" strokeWidth={2} />
                        <span>¡Enlace copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="w-3 h-3 text-dustyBlue"
                          strokeWidth={1.6}
                        />
                        <span>Copiar enlace de ubicación</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </section>
  );
}
