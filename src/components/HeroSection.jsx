import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { CallaLilyEdge } from './BotanicalDecorations';

export default function HeroSection({
  couple,
  date,
  heroImage,
  isEnvelopeOpen,
}) {
  return (
    <section className="relative px-4 pt-6 pb-8">
      {/* Tarjeta principal con silueta clásica/escalonada y sombra física */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={isEnvelopeOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative drop-shadow-[0_18px_32px_rgba(35,53,77,0.16)]"
      >
        <div className="relative stepped-card-clip silk-paper-texture p-2.5">
          {/* Doble borde fino en azul acero */}
          <div className="relative border border-steelBlue/45 p-1.5">
            <div className="relative border border-steelBlue/25 overflow-hidden bg-pearl">
              {/* Fotografía principal */}
              <div className="relative h-[62dvh] min-h-[380px] max-h-[520px] w-full overflow-hidden">
                <motion.img
                  src={heroImage}
                  alt={`${couple.partner1} y ${couple.partner2}`}
                  initial={{ scale: 1.07 }}
                  animate={isEnvelopeOpen ? { scale: 1 } : { scale: 1.07 }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover object-center"
                />

                {/* Degradado perlado inferior para legibilidad sobre blanco seda */}
                <div className="absolute inset-0 bg-gradient-to-b from-navySlate/15 via-transparent via-45% to-silk to-95%" />
              </div>

              {/* Bloque tipográfico sobre la base de la tarjeta */}
              <div className="relative bg-silk px-5 pt-2 pb-8 text-center">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={
                    isEnvelopeOpen
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 10 }
                  }
                  transition={{ duration: 0.75, delay: 0.25 }}
                  className="font-serif text-[11px] uppercase tracking-[0.3em] text-slateGray"
                >
                  Nos casamos
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={
                    isEnvelopeOpen
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 14 }
                  }
                  transition={{ duration: 0.85, delay: 0.42 }}
                  className="mt-2 font-script text-[48px] leading-none text-navySlate"
                >
                  {couple.partner1}{' '}
                  <span className="text-steelBlue font-script">&amp;</span>{' '}
                  {couple.partner2}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={isEnvelopeOpen ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.75, delay: 0.6 }}
                  className="mt-3 font-serif text-xs uppercase tracking-[0.26em] text-slateGray"
                >
                  {date.day} · {date.month} · {date.year}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isEnvelopeOpen ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.75, delay: 0.85 }}
                  className="mt-5 flex flex-col items-center text-slateGray/80"
                >
                  <span className="text-[9px] uppercase tracking-[0.28em] mb-1">
                    Desliza
                  </span>
                  <motion.div
                    animate={{ y: [0, 4, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <ChevronDown
                      className="w-4 h-4 text-dustyBlue"
                      strokeWidth={1.6}
                    />
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Detalle floral minimalista (cartuchos blancos y follaje verde salvia) en el borde izquierdo */}
        <CallaLilyEdge className="pointer-events-none absolute -left-2 bottom-6 w-20 h-36 z-20 drop-shadow-sm" />
      </motion.div>
    </section>
  );
}
