import { motion } from 'framer-motion';
import { AttireSketchArt, WatercolorRoseCluster } from './BotanicalDecorations';

export default function DressCode({ dressCode }) {
  if (!dressCode) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className="relative px-5 pt-8 pb-8 text-center"
    >
      <div className="relative pt-4">
        {/* Etiqueta con silueta clásica en azul marino oscuro (#223349) */}
        <div className="relative z-20 mx-auto w-fit -mb-5 drop-shadow-[0_8px_16px_rgba(34,51,73,0.28)]">
          <div className="die-cut-badge bg-navyDeep p-1">
            <div className="die-cut-badge border border-white/60 px-7 py-2">
              <span className="font-serif text-xs uppercase tracking-[0.28em] text-white font-medium">
                {dressCode.badge || 'DRESS CODE'}
              </span>
            </div>
          </div>
        </div>

        {/* Tarjetas blancas escalonadas (die-cut) */}
        <div className="relative drop-shadow-[0_14px_28px_rgba(34,51,73,0.14)]">
          <div className="cotton-paper die-cut-stepped p-2">
            <div className="border border-steelBlue/45 p-1.5">
              <div className="relative border border-steelBlue/25 px-5 pt-10 pb-8 overflow-hidden">
                {/* Flores acuarela suaves en las esquinas inferiores */}
                <WatercolorRoseCluster className="pointer-events-none absolute -bottom-10 -left-10 w-32 h-32 -rotate-90 opacity-45" />
                <WatercolorRoseCluster className="pointer-events-none absolute -bottom-10 -right-10 w-32 h-32 rotate-180 opacity-45" />

                <h2 className="relative z-10 font-script text-4xl text-steelBlue leading-none">
                  {dressCode.title}
                </h2>

                <p className="relative z-10 mt-3 font-serif text-xl uppercase tracking-[0.32em] text-navyDeep font-medium">
                  {dressCode.label}
                </p>

                {/* Ilustración minimalista tipo boceto a lápiz (line-art) de vestido y traje */}
                <AttireSketchArt className="relative z-10 mx-auto mt-5 w-48 h-24" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
