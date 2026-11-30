import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { WatercolorRoseCluster } from './BotanicalDecorations';

export default function PhotoGallery({ photos }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  if (!photos || photos.length === 0) return null;

  const isSinglePhoto = photos.length === 1;
  const openLightbox = (index) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const showPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const showNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative px-5 py-8 overflow-hidden">
      {/* Decoración floral acuarela en ambos lados de la galería */}
      <WatercolorRoseCluster className="pointer-events-none absolute top-14 -left-10 w-36 h-36 opacity-50" />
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

      <div
        className={
          isSinglePhoto
            ? 'relative z-10 max-w-[280px] mx-auto grid grid-cols-1'
            : 'relative z-10 grid grid-cols-2 gap-3.5'
        }
      >
        {photos.map((photo, index) => (
          <motion.button
            key={`${photo.src}-${index}`}
            type="button"
            onClick={() => openLightbox(index)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: (index % 2) * 0.12 }}
            className="group bg-white p-2 pb-6 border border-steelBlue/35 shadow-polaroid cursor-pointer focus:outline-none active:scale-[0.99] transition-transform"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-silk border border-steelBlue/20">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-navyDeep/0 transition-colors duration-300 group-hover:bg-navyDeep/10" />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navyDeep/92 backdrop-blur-sm p-4"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Cerrar imagen"
              className="absolute top-5 right-5 flex items-center justify-center w-11 h-11 text-silk/85 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" strokeWidth={1.5} />
            </button>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Foto anterior"
                  className="absolute left-2 sm:left-6 flex items-center justify-center w-11 h-11 text-silk/85 hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-7 h-7" strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Foto siguiente"
                  className="absolute right-2 sm:right-6 flex items-center justify-center w-11 h-11 text-silk/85 hover:text-white transition-colors"
                >
                  <ChevronRight className="w-7 h-7" strokeWidth={1.5} />
                </button>
              </>
            )}

            <motion.img
              key={photos[selectedIndex].src}
              src={photos[selectedIndex].src}
              alt={photos[selectedIndex].alt}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82dvh] max-w-full object-contain shadow-2xl border-4 border-white"
            />

            <span className="absolute bottom-6 font-serif text-xs tracking-[0.25em] text-silk/80">
              {selectedIndex + 1} / {photos.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
