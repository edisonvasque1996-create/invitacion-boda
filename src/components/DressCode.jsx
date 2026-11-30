import { motion } from 'framer-motion';
import { AttireSketchArt } from './BotanicalDecorations';

export default function DressCode({ dressCode }) {
  if (!dressCode) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className="px-5 pt-8 pb-8 text-center"
    >
      <div className="relative pt-4">
        {/* Etiqueta con silueta clásica en azul marino oscuro (#223349) superpuesta en el centro superior */}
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
              <div className="border border-steelBlue/25 px-5 pt-10 pb-8">
                <h2 className="font-script text-4xl text-steelBlue leading-none">
                  {dressCode.title}
                </h2>

                <p className="mt-2 font-serif text-sm uppercase tracking-[0.24em] text-navyDeep font-medium">
                  {dressCode.label}
                </p>

                {/* Ilustración minimalista tipo boceto a lápiz (line-art) de vestido de gala y traje */}
                <AttireSketchArt className="mx-auto mt-5 w-48 h-24" />

                <p className="mt-3 font-serif text-sm text-slateBlue leading-relaxed max-w-xs mx-auto">
                  {dressCode.description}
                </p>

                {dressCode.palette && (
                  <div className="mt-5 flex items-center justify-center gap-3">
                    {dressCode.palette.map((hex) => (
                      <span
                        key={hex}
                        style={{ backgroundColor: hex }}
                        className="w-6 h-6 rounded-full border border-navyDeep/20 shadow-sm"
                        title={hex}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
