import { motion } from 'framer-motion';
import { AttireLineArt } from './BotanicalDecorations';

export default function DressCode({ dressCode }) {
  if (!dressCode) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7 }}
      className="px-5 py-6 text-center"
    >
      <div className="bg-white border border-steelBlue/40 p-1.5 shadow-cardLayer">
        <div className="border border-steelBlue/25 px-5 py-8 silk-paper-texture">
          <h2 className="font-script text-4xl text-navySlate leading-none">
            {dressCode.title}
          </h2>

          {/* Etiqueta destacada en azul marino pizarra (#23354D) con tipografía blanca */}
          <div className="mt-4 inline-block bg-navySlate text-white px-5 py-2 rounded-full shadow-sm">
            <span className="font-serif text-xs uppercase tracking-[0.24em]">
              {dressCode.label}
            </span>
          </div>

          {/* Ilustraciones minimalistas tipo boceto (line-art) de traje y vestido */}
          <AttireLineArt className="mx-auto mt-5 w-44 h-20" />

          <p className="mt-3 text-sm font-light text-slateGray leading-relaxed max-w-xs mx-auto">
            {dressCode.description}
          </p>

          {/* Muestras visuales de paleta sugerida */}
          {dressCode.palette && (
            <div className="mt-5 flex items-center justify-center gap-3">
              {dressCode.palette.map((hex) => (
                <span
                  key={hex}
                  style={{ backgroundColor: hex }}
                  className="w-6 h-6 rounded-full border border-navySlate/20 shadow-sm"
                  title={hex}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
