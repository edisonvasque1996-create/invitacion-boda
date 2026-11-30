import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LIGHT_PARTICLES = [
  { id: 1, x: -56, delay: 0.55, duration: 1.5, size: 5 },
  { id: 2, x: -22, delay: 0.72, duration: 1.35, size: 6 },
  { id: 3, x: 10, delay: 0.62, duration: 1.6, size: 4 },
  { id: 4, x: 42, delay: 0.8, duration: 1.4, size: 6 },
  { id: 5, x: 60, delay: 0.68, duration: 1.5, size: 4 },
  { id: 6, x: -6, delay: 0.9, duration: 1.3, size: 5 },
];

export default function EnvelopeIntro({
  initials,
  coupleNames,
  dateText,
  seats,
  passNote,
  onOpen,
  onReveal,
}) {
  const [isOpening, setIsOpening] = useState(false);
  const [isFlapBehind, setIsFlapBehind] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isVisible]);

  const handleOpenEnvelope = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen?.();

    setTimeout(() => {
      setIsFlapBehind(true);
    }, 680);

    setTimeout(() => {
      onReveal?.();
    }, 2200);

    setTimeout(() => {
      setIsVisible(false);
    }, 2550);
  };

  const seatLabel = seats === 1 ? 'cupo' : 'cupos';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="envelope-overlay"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center pearl-backdrop-texture px-5 overflow-hidden select-none"
        >
          {/* Resplandor ambiental blanco perla y azul suave */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.35, scale: 0.92 }}
            animate={
              isOpening
                ? { opacity: 0.95, scale: 1.45 }
                : { opacity: 0.45, scale: 1 }
            }
            transition={{ duration: 1.8, ease: 'easeOut' }}
            className="pointer-events-none absolute w-[420px] h-[420px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(91,125,177,0.22) 48%, transparent 74%)',
            }}
          />

          {/* Encabezado sobre el sobre: Caligrafía + Serif en mayúsculas finas */}
          <motion.div
            animate={
              isOpening
                ? { opacity: 0, y: -10 }
                : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.45 }}
            className="relative z-20 mb-7 text-center"
          >
            <p className="font-serif text-[10px] uppercase tracking-[0.34em] text-slateGray">
              Nuestra Boda Civil
            </p>
            <h1 className="mt-1.5 font-script text-4xl sm:text-[42px] text-navySlate leading-tight">
              {coupleNames}
            </h1>
            <p className="mt-1 font-serif text-[11px] uppercase tracking-[0.26em] text-steelBlue">
              {dateText}
            </p>
          </motion.div>

          {/* Sobre digital interactivo en azul empolvado */}
          <div className="relative w-full max-w-[356px] aspect-[4/3] envelope-perspective">
            {/* Luz cálida-perlada emergiendo desde el interior al abrir */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scaleY: 0.35 }}
              animate={
                isOpening
                  ? { opacity: [0, 0.95, 0.85], scaleY: [0.35, 1.15, 1.35] }
                  : { opacity: 0, scaleY: 0.35 }
              }
              transition={{ duration: 1.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'bottom center' }}
              className="pointer-events-none absolute -top-40 -inset-x-10 h-60 z-10 blur-xl"
            >
              <div
                className="w-full h-full"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 95%, rgba(255,255,255,0.98) 0%, rgba(212,226,245,0.68) 40%, rgba(212,226,245,0) 78%)',
                }}
              />
            </motion.div>

            {/* Destellos luminosos flotando hacia arriba */}
            {isOpening &&
              LIGHT_PARTICLES.map((particle) => (
                <motion.span
                  key={particle.id}
                  aria-hidden="true"
                  initial={{ opacity: 0, y: 12, x: particle.x, scale: 0.5 }}
                  animate={{
                    opacity: [0, 0.95, 0],
                    y: -145,
                    scale: [0.5, 1.15, 0.4],
                  }}
                  transition={{
                    duration: particle.duration,
                    delay: particle.delay,
                    ease: 'easeOut',
                  }}
                  style={{
                    width: particle.size,
                    height: particle.size,
                    left: '50%',
                    top: '28%',
                  }}
                  className="pointer-events-none absolute z-30 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.95)]"
                />
              ))}

            {/* Cuerpo base del sobre con forro floral estilo porcelana */}
            <div className="relative w-full h-full rounded-md envelope-blue-texture shadow-envelopeBlue border border-navySlate/30">
              {/* Forro interior con patrón floral botánico azul y blanco (porcelana) */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.7 }}
                animate={isOpening ? { opacity: 1 } : { opacity: 0.7 }}
                transition={{ duration: 0.9, delay: 0.25 }}
                className="absolute inset-1 rounded-sm porcelain-lining border border-steelBlue/25"
              />

              {/* Tarjeta interior blanca seda que emerge del sobre */}
              <motion.div
                initial={{ y: 10, scale: 0.95, opacity: 0.92 }}
                animate={
                  isOpening
                    ? { y: -90, scale: 1.03, opacity: 1 }
                    : { y: 10, scale: 0.95, opacity: 0.92 }
                }
                transition={{
                  duration: 1.25,
                  delay: 0.72,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-x-4 top-3 bottom-3 z-20 rounded-sm silk-paper-texture border border-steelBlue/45 shadow-paper flex flex-col items-center justify-center px-4 text-center"
              >
                <div className="w-full h-full border border-steelBlue/25 flex flex-col items-center justify-center px-3 py-2">
                  <p className="font-serif text-[10px] uppercase tracking-[0.28em] text-steelBlue">
                    Te invitamos a celebrar
                  </p>
                  <p className="mt-1 font-script text-3xl text-navySlate">
                    {coupleNames}
                  </p>
                  <p className="mt-1 font-serif italic text-xs text-slateGray">
                    {dateText}
                  </p>
                </div>
              </motion.div>

              {/* Bolsillo frontal en azul empolvado */}
              <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-md">
                {/* Solapa izquierda */}
                <div
                  className="absolute inset-y-0 left-0 w-[56%] bg-[#4E6FA1]"
                  style={{
                    clipPath: 'polygon(0 0, 100% 52%, 0 100%)',
                  }}
                />
                {/* Solapa derecha */}
                <div
                  className="absolute inset-y-0 right-0 w-[56%] bg-[#446493]"
                  style={{
                    clipPath: 'polygon(100% 0, 0 52%, 100% 100%)',
                  }}
                />
                {/* Solapa inferior frontal */}
                <div
                  className="absolute inset-x-0 bottom-0 h-[62%] bg-[#5577AA] drop-shadow-[0_-5px_12px_rgba(35,53,77,0.28)]"
                  style={{
                    clipPath: 'polygon(0 100%, 50% 18%, 100% 100%)',
                  }}
                />
                {/* Ribete fino claro en el pliegue V */}
                <svg
                  viewBox="0 0 100 62"
                  preserveAspectRatio="none"
                  className="absolute inset-x-0 bottom-0 w-full h-[62%]"
                >
                  <polyline
                    points="0,62 50,11 100,62"
                    fill="none"
                    stroke="rgba(255,255,255,0.28)"
                    strokeWidth="0.6"
                  />
                </svg>
              </div>

              {/* Solapa superior 3D con forro interior de porcelana */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={isOpening ? { rotateX: 176 } : { rotateX: 0 }}
                transition={{
                  duration: 1.3,
                  delay: 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformOrigin: 'top center',
                  zIndex: isFlapBehind ? 10 : 30,
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[58%] preserve-3d"
              >
                {/* Cara exterior azul empolvado */}
                <div
                  className="absolute inset-0 backface-hidden envelope-blue-texture drop-shadow-[0_10px_16px_rgba(35,53,77,0.34)]"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  }}
                >
                  <svg
                    viewBox="0 0 100 58"
                    preserveAspectRatio="none"
                    className="w-full h-full"
                  >
                    <polyline
                      points="0,0 50,58 100,0"
                      fill="none"
                      stroke="rgba(255,255,255,0.26)"
                      strokeWidth="0.7"
                    />
                  </svg>
                </div>

                {/* Cara interior: patrón floral porcelana en azul y blanco */}
                <div
                  className="absolute inset-0 backface-hidden porcelain-lining"
                  style={{
                    transform: 'rotateX(180deg)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  }}
                >
                  <svg
                    viewBox="0 0 100 58"
                    preserveAspectRatio="none"
                    className="w-full h-full"
                  >
                    <polyline
                      points="0,0 50,58 100,0"
                      fill="none"
                      stroke="rgba(74,107,156,0.35)"
                      strokeWidth="0.7"
                    />
                  </svg>
                </div>
              </motion.div>

              {/* Sello de lacre circular en blanco perla */}
              <motion.div
                animate={
                  isOpening
                    ? { opacity: 0, scale: 0.78, y: -6 }
                    : { opacity: 1, scale: 1, y: 0 }
                }
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="absolute top-[56%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40"
              >
                {!isOpening && (
                  <motion.span
                    aria-hidden="true"
                    animate={{
                      scale: [1, 1.24, 1],
                      opacity: [0.45, 0.85, 0.45],
                    }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute -inset-2 rounded-full bg-white/45 blur-md"
                  />
                )}

                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  aria-label="Abrir invitación de Edison y Estefy"
                  className="relative flex items-center justify-center w-[86px] h-[86px] rounded-full shadow-waxPearl overflow-hidden transition-transform duration-300 active:scale-95 hover:scale-105 cursor-pointer"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F2F4F7 58%, #DDE3EC 100%)',
                  }}
                >
                  <span className="absolute inset-1.5 rounded-full border border-steelBlue/35" />
                  <span className="pointer-events-none absolute inset-y-0 w-8 bg-white/60 blur-[2px] wax-shimmer" />
                  <span className="relative font-serif italic text-xl font-medium tracking-wider text-navySlate">
                    {initials}
                  </span>
                </button>
              </motion.div>
            </div>
          </div>

          {/* Debajo del sobre: Pase personalizado + indicación */}
          <motion.div
            animate={
              isOpening
                ? { opacity: 0, y: 10 }
                : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.4 }}
            className="mt-8 w-full max-w-[330px] text-center"
          >
            <p className="text-[10px] uppercase tracking-[0.26em] text-steelBlue animate-pulse mb-4">
              Toca el sello para abrir
            </p>

            <div className="silk-paper-texture border border-steelBlue/40 p-1 shadow-cardLayer">
              <div className="border border-steelBlue/25 px-4 py-3.5">
                <p className="font-serif text-[11px] uppercase tracking-[0.24em] text-navySlate font-medium">
                  Pase Personalizado
                </p>
                <p className="mt-1.5 font-serif text-base text-charcoal">
                  Hemos reservado{' '}
                  <span className="inline-flex items-center justify-center min-w-[24px] px-1.5 py-0.5 mx-0.5 rounded-full bg-navySlate text-white text-xs font-sans font-medium">
                    {seats}
                  </span>{' '}
                  {seatLabel} para ti
                </p>
                {passNote && (
                  <p className="mt-1 text-[11px] font-light text-slateGray">
                    {passNote}
                  </p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Velo luminoso suave hacia la tarjeta principal */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={isOpening ? { opacity: 0.95 } : { opacity: 0 }}
            transition={{ duration: 0.65, delay: 1.85, ease: 'easeInOut' }}
            className="pointer-events-none fixed inset-0 z-50 bg-silk"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
