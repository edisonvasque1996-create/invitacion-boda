import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WatercolorRoseCluster } from './BotanicalDecorations';

export default function EnvelopeIntro({
  initials,
  partner1,
  partner2,
  guestName,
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
    }, 620);

    setTimeout(() => {
      onReveal?.();
    }, 1850);

    setTimeout(() => {
      setIsVisible(false);
    }, 2250);
  };

  const renderInitialHeading = (name) => {
    const first = name.charAt(0);
    const rest = name.slice(1).toUpperCase();
    return (
      <span className="inline-flex items-baseline">
        <span className="font-script text-[46px] leading-none text-steelBlue -mr-0.5">
          {first}
        </span>
        <span className="font-serif font-normal text-[17px] tracking-[0.28em] text-charcoal">
          {rest}
        </span>
      </span>
    );
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="envelope-overlay"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center silk-satin-bg px-5 overflow-hidden select-none"
        >
          {/* Marco floral acuarela en las esquinas vacías (estilo lámina editorial) */}
          <div className="pointer-events-none fixed inset-0 mx-auto max-w-[430px] overflow-hidden">
            {/* Esquina superior izquierda */}
            <WatercolorRoseCluster className="absolute -top-6 -left-8 w-56 h-56 opacity-90 drop-shadow-sm" />

            {/* Monograma caligráfico sutil arriba a la derecha */}
            <span className="absolute top-6 right-6 font-script text-2xl text-steelBlue/60 tracking-wider">
              {initials}
            </span>

            {/* Esquina inferior izquierda */}
            <WatercolorRoseCluster className="absolute -bottom-8 -left-8 w-52 h-52 -rotate-90 opacity-85 drop-shadow-sm" />

            {/* Esquina inferior derecha */}
            <WatercolorRoseCluster className="absolute -bottom-8 -right-8 w-44 h-44 rotate-180 opacity-80 drop-shadow-sm" />
          </div>

          {/* Encabezado: EDISON & ESTEFY con iniciales E en caligrafía */}
          <motion.div
            animate={
              isOpening ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.45 }}
            className="relative z-20 mb-7 text-center"
          >
            <div className="flex items-baseline justify-center gap-2.5 flex-wrap">
              {renderInitialHeading(partner1)}
              <span className="font-script text-3xl text-dustyBlue mx-0.5">
                &amp;
              </span>
              {renderInitialHeading(partner2)}
            </div>
          </motion.div>

          {/* Sobre horizontal realista en azul empolvado (#4E6E9E) */}
          <div className="relative z-20 w-full max-w-[342px] aspect-[1.45/1] envelope-perspective">
            {/* Luz suave blanca-perla al abrir la solapa */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scaleY: 0.35 }}
              animate={
                isOpening
                  ? { opacity: [0, 0.95, 0.85], scaleY: [0.35, 1.15, 1.35] }
                  : { opacity: 0, scaleY: 0.35 }
              }
              transition={{ duration: 1.35, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'bottom center' }}
              className="pointer-events-none absolute -top-36 -inset-x-8 h-52 z-10 blur-xl"
            >
              <div
                className="w-full h-full"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 95%, rgba(255,255,255,0.96) 0%, rgba(226,234,245,0.65) 45%, rgba(226,234,245,0) 78%)',
                }}
              />
            </motion.div>

            {/* Contenedor clicable del sobre completo */}
            <div
              role="button"
              tabIndex={0}
              onClick={handleOpenEnvelope}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenEnvelope();
                }
              }}
              aria-label="Da click para abrir la invitación"
              className="relative w-full h-full rounded-[4px] envelope-matte-blue shadow-envelopeBlue border border-navyDeep/25 cursor-pointer focus:outline-none focus:ring-2 focus:ring-steelBlue/50"
            >
              {/* Forro interior Toile de Jouy azul y blanco */}
              <div className="absolute inset-1 rounded-[2px] toile-porcelain-lining border border-steelBlue/25" />

              {/* Tarjeta blanca escalonada emergiendo del interior */}
              <motion.div
                initial={{ y: 8, scale: 0.95, opacity: 0.92 }}
                animate={
                  isOpening
                    ? { y: -72, scale: 1.02, opacity: 1 }
                    : { y: 8, scale: 0.95, opacity: 0.92 }
                }
                transition={{
                  duration: 1.15,
                  delay: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-x-4 top-2.5 bottom-2.5 z-20 cotton-paper die-cut-stepped border border-steelBlue/40 shadow-paper flex flex-col items-center justify-center px-4 text-center"
              >
                <p className="font-serif text-[8px] uppercase tracking-[0.28em] text-slateBlue">
                  Tenemos el honor de invitarte
                </p>
                <p className="mt-1 font-script text-3xl text-navyDeep">
                  {partner1} &amp; {partner2}
                </p>
              </motion.div>

              {/* Pliegues triangulares sombreados frontales */}
              <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[4px]">
                <div
                  className="absolute inset-y-0 left-0 w-[55%] bg-[#476797]"
                  style={{
                    clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
                  }}
                />
                <div
                  className="absolute inset-y-0 right-0 w-[55%] bg-[#3F5E8C]"
                  style={{
                    clipPath: 'polygon(100% 0, 0 50%, 100% 100%)',
                  }}
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-[62%] bg-[#5475A6] drop-shadow-[0_-6px_14px_rgba(34,51,73,0.28)]"
                  style={{
                    clipPath: 'polygon(0 100%, 50% 16%, 100% 100%)',
                  }}
                />

                <svg
                  viewBox="0 0 100 62"
                  preserveAspectRatio="none"
                  className="absolute inset-x-0 bottom-0 w-full h-[62%]"
                >
                  <polyline
                    points="0,62 50,10 100,62"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="0.55"
                  />
                </svg>

                <motion.p
                  animate={isOpening ? { opacity: 0 } : { opacity: 0.92 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-x-0 bottom-3.5 text-center font-serif text-[9px] uppercase tracking-[0.26em] text-white"
                >
                  DA CLICK PARA ABRIR
                </motion.p>
              </div>

              {/* Solapa superior 3D con forro interior Toile de Jouy */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={isOpening ? { rotateX: 176 } : { rotateX: 0 }}
                transition={{
                  duration: 1.2,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformOrigin: 'top center',
                  zIndex: isFlapBehind ? 10 : 30,
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[58%] preserve-3d"
              >
                <div
                  className="absolute inset-0 backface-hidden envelope-matte-blue drop-shadow-[0_10px_18px_rgba(34,51,73,0.34)]"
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
                      stroke="rgba(255,255,255,0.24)"
                      strokeWidth="0.65"
                    />
                  </svg>
                </div>

                <div
                  className="absolute inset-0 backface-hidden toile-porcelain-lining"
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
                      stroke="rgba(61,90,133,0.35)"
                      strokeWidth="0.65"
                    />
                  </svg>
                </div>
              </motion.div>

              {/* Sello de lacre circular en blanco perla con relieve sutil */}
              <motion.div
                animate={
                  isOpening
                    ? { opacity: 0, scale: 0.78, y: -6 }
                    : { opacity: 1, scale: 1, y: 0 }
                }
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40"
              >
                {!isOpening && (
                  <motion.span
                    aria-hidden="true"
                    animate={{
                      scale: [1, 1.22, 1],
                      opacity: [0.35, 0.75, 0.35],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute -inset-2 rounded-full bg-white/45 blur-md"
                  />
                )}

                <div
                  className="relative flex items-center justify-center w-[76px] h-[76px] rounded-full shadow-waxPearl overflow-hidden transition-transform duration-300 hover:scale-105 active:scale-95"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 26%, #FFFFFF 0%, #F1F4F8 54%, #DCE2EC 100%)',
                  }}
                >
                  <span className="absolute inset-1.5 rounded-full border border-slateBlue/25 shadow-[inset_0_1px_3px_rgba(34,51,73,0.16)]" />
                  <span className="pointer-events-none absolute inset-y-0 w-7 bg-white/65 blur-[2px] wax-shimmer" />
                  <span className="relative font-script text-xl text-navyDeep tracking-wide">
                    {initials}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Pie: Nombre del invitado en caligrafía + texto sin cantidad */}
          <motion.div
            animate={
              isOpening ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.4 }}
            className="relative z-20 mt-7 text-center px-4"
          >
            <p className="font-script text-4xl text-navyDeep leading-tight">
              {guestName}
            </p>
            <p className="mt-3 font-serif italic text-sm text-slateBlue leading-relaxed max-w-[280px] mx-auto text-center">
              Lo que Dios une con amor, nada lo separa. Edison y Estefy te invitan a celebrar el día en que unimos nuestras vidas en una sola historia.
            </p>
          </motion.div>

          {/* Velo perlado de transición suave hacia la Sección 1 */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={isOpening ? { opacity: 0.94 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 1.6, ease: 'easeInOut' }}
            className="pointer-events-none fixed inset-0 z-50 bg-silk"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
