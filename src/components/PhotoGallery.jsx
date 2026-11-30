import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { WatercolorRoseCluster } from './BotanicalDecorations';

export default function PhotoGallery({ photos }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const total = photos?.length || 0;

  const paginate = useCallback((newDirection) => {
    if (total <= 1) return;
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      let next = prev + newDirection;
      if (next < 0) next = total - 1;
      if (next >= total) next = 0;
      return next;
    });
  }, [total]);

  const goToSlide = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Autoplay suave cuando no está en pantalla completa
  useEffect(() => {
    if (isLightboxOpen || total <= 1) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 4500);
    return () => clearInterval(timer);
  }, [isLightboxOpen, total, paginate]);

  if (!photos || photos.length === 0) return null;

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      scale: 0.94,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 260, damping: 28 },
        opacity: { duration: 0.35 },
      },
    },
    exit: (dir) => ({
      zIndex: 0,
      x: dir > 0 ? -120 : 120,
      opacity: 0,
      scale: 0.94,
      transition: {
        x: { type: 'spring', stiffness: 260, damping: 28 },
        opacity: { duration: 0.3 },
      },
    }),
  };

  return (
    <section className="relative px-5 py-8 overflow-hidden">
      {/* Decoración floral acuarela */}
      <WatercolorRoseCluster className="pointer-events-none absolute top-10 -left-10 w-36 h-36 opacity-50" />
      <WatercolorRoseCluster className="pointer-events-none absolute bottom-4 -right-10 w-36 h-36 rotate-180 opacity-50" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center mb-6"
      >
        <p className="font-serif text-[10px] uppercase tracking-[0.28em] text-dustyBlue">
          Recuerdos
        </p>
        <h2 className="mt-1 font-script text-4xl text-navyDeep">
          Nuestros Momentos
        </h2>
      </motion.div>

      {/* Contenedor del Carrusel Estilo Marco Polaroid de Lujo */}
      <div className="relative z-10 max-w-[320px] mx-auto">
        <div className="relative bg-white p-3 pb-7 border border-steelBlue/35 shadow-polaroid rounded-sm">
          {/* Ventana de imagen con proporción 4:5 */}
          <div className="relative aspect-[4/5] overflow-hidden bg-silk border border-steelBlue/20 rounded-xs">
            <AnimatePresence initial={false} custom={direction}>
              <motion.img
                key={currentIndex}
                src={photos[currentIndex].src}
                alt={photos[currentIndex].alt || `Foto ${currentIndex + 1}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 w-full h-full object-cover cursor-pointer"
                onClick={() => setIsLightboxOpen(true)}
              />
            </AnimatePresence>

            {/* Botón flotante para ampliar */}
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Ver en pantalla completa"
              className="absolute top-2.5 right-2.5 z-20 flex items-center justify-center w-8 h-8 rounded-full bg-navyDeep/65 text-white backdrop-blur-xs hover:bg-navyDeep transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          </div>

          {/* Controles de navegación laterales */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Foto anterior"
                className="absolute left-[-16px] top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-white border border-steelBlue/35 text-navyDeep shadow-md hover:bg-silk active:scale-95 transition-all"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.8} />
              </button>

              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Foto siguiente"
                className="absolute right-[-16px] top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-white border border-steelBlue/35 text-navyDeep shadow-md hover:bg-silk active:scale-95 transition-all"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.8} />
              </button>
            </>
          )}

          {/* Indicadores / Paginación en puntos finos */}
          {total > 1 && (
            <div className="mt-4 flex items-center justify-center gap-2">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Ir a la foto ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? 'w-6 bg-navyDeep'
                      : 'w-1.5 bg-steelBlue/35 hover:bg-steelBlue/60'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Contador sutil */}
          <p className="text-center font-serif text-[11px] uppercase tracking-[0.2em] text-slateBlue mt-2">
            {currentIndex + 1} de {total}
          </p>
        </div>
      </div>

      {/* Visor Modal a Pantalla Completa (Lightbox) */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navyDeep/92 backdrop-blur-sm p-4"
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Cerrar imagen"
              className="absolute top-5 right-5 flex items-center justify-center w-11 h-11 text-silk/85 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" strokeWidth={1.5} />
            </button>

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    paginate(-1);
                  }}
                  aria-label="Foto anterior"
                  className="absolute left-2 sm:left-6 flex items-center justify-center w-11 h-11 text-silk/85 hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-7 h-7" strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    paginate(1);
                  }}
                  aria-label="Foto siguiente"
                  className="absolute right-2 sm:right-6 flex items-center justify-center w-11 h-11 text-silk/85 hover:text-white transition-colors"
                >
                  <ChevronRight className="w-7 h-7" strokeWidth={1.5} />
                </button>
              </>
            )}

            <motion.img
              key={photos[currentIndex].src}
              src={photos[currentIndex].src}
              alt={photos[currentIndex].alt || `Foto ${currentIndex + 1}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82dvh] max-w-full object-contain shadow-2xl border-4 border-white"
            />

            <span className="absolute bottom-6 font-serif text-xs tracking-[0.25em] text-silk/80">
              {currentIndex + 1} / {total}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
