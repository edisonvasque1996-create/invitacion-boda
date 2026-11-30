import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import {
  CallaLilyBouquet,
  WatercolorRoseCluster,
} from './BotanicalDecorations';

export default function HeroSection({
  couple,
  date,
  honorText,
  heroImage,
  isEnvelopeOpen,
}) {
  return (
    <section className="relative px-4 pt-6 pb-8 overflow-hidden">
      {/* Flores acuarela suaves en las esquinas superiores vacías de la portada */}
      <WatercolorRoseCluster className="pointer-events-none absolute -top-6 -left-10 w-44 h-44 opacity-80" />
      <span className="pointer-events-none absolute top-5 right-6 font-script text-2xl text-steelBlue/60">
        {couple.initials}
      </span>
      {/* Parte superior: Sobre abierto en azul empolvado revelando el forro floral porcelana */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isEnvelopeOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-full max-w-[376px]"
      >
        {/* Solapa superior abierta hacia arriba con forro Toile de Jouy azul y blanco */}
        <div className="relative mx-auto w-[92%] h-24">
          <div
            className="w-full h-full toile-porcelain-lining border-x border-t border-steelBlue/35 shadow-sm"
            style={{
              clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
            }}
          />
          <svg
            viewBox="0 0 100 40"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            <polyline
              points="0,40 50,0 100,40"
              fill="none"
              stroke="rgba(61,90,133,0.42)"
              strokeWidth="0.7"
            />
          </svg>
        </div>

        {/* Cuerpo posterior del sobre abierto con el interior porcelana visible */}
        <div className="relative -mt-[1px] mx-auto w-[92%] rounded-b-md envelope-matte-blue px-2.5 pt-2 pb-4 shadow-envelopeBlue">
          <div className="toile-porcelain-lining rounded-sm pt-3 px-2 pb-6 border border-steelBlue/30">
            {/* Tarjeta principal saliendo del interior del sobre: silueta clásica escalonada (die-cut) */}
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={
                isEnvelopeOpen ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }
              }
              transition={{
                duration: 0.95,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative -mx-4 mt-1 drop-shadow-[0_18px_32px_rgba(34,51,73,0.2)]"
            >
              <div className="cotton-paper die-cut-stepped p-2.5">
                {/* Doble línea de borde en azul acero */}
                <div className="border border-steelBlue/50 p-1.5">
                  <div className="border border-steelBlue/25 px-5 pt-7 pb-8 text-center">
                    <p className="font-serif text-[10px] uppercase tracking-[0.26em] text-slateBlue leading-relaxed max-w-[230px] mx-auto">
                      {honorText}
                    </p>

                    <h1 className="mt-3 font-script text-[46px] leading-tight text-navyDeep">
                      {couple.partner1}{' '}
                      <span className="text-dustyBlue">&amp;</span>{' '}
                      {couple.partner2}
                    </h1>

                    {/* Retrato editorial de los novios dentro de la tarjeta */}
                    <div className="mt-5 mx-auto w-44 aspect-[4/5] p-1 border border-steelBlue/40 bg-white shadow-sm">
                      <div className="w-full h-full overflow-hidden border border-steelBlue/20 bg-silk">
                        <motion.img
                          src={heroImage}
                          alt={`${couple.partner1} y ${couple.partner2}`}
                          initial={{ scale: 1.07 }}
                          animate={
                            isEnvelopeOpen ? { scale: 1 } : { scale: 1.07 }
                          }
                          transition={{
                            duration: 1.8,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    </div>

                    <div className="w-10 h-[1px] bg-steelBlue/45 mx-auto mt-5 mb-3" />

                    <p className="font-serif text-xs uppercase tracking-[0.22em] text-charcoal">
                      {date.city} — {date.day} de {date.month}, {date.year}
                    </p>
                  </div>
                </div>
              </div>

              {/* Ramillete floral de cartuchos blancos (calas) y follaje verde salvia en el borde izquierdo */}
              <CallaLilyBouquet className="pointer-events-none absolute -left-5 bottom-4 w-28 h-48 z-20 drop-shadow-[0_6px_12px_rgba(34,51,73,0.16)]" />
            </motion.div>
          </div>

          {/* Solapa inferior frontal del sobre abrazando la base */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-[#4E6E9E]/95 rounded-b-md"
            style={{
              clipPath: 'polygon(0 0, 50% 62%, 100% 0, 100% 100%, 0 100%)',
            }}
          />
        </div>
      </motion.div>

      {/* Indicador sutil de desplazamiento */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isEnvelopeOpen ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.85 }}
        className="mt-6 flex flex-col items-center text-slateBlue"
      >
        <span className="font-serif text-[10px] uppercase tracking-[0.26em] mb-1">
          Desliza
        </span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-dustyBlue" strokeWidth={1.6} />
        </motion.div>
      </motion.div>
    </section>
  );
}
