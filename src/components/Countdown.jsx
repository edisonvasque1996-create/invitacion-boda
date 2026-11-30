import { motion } from 'framer-motion';
import { useCountdown } from '../hooks/useCountdown';
import { CallaLilyBaseCluster } from './BotanicalDecorations';

export default function Countdown({ targetDateIso }) {
  const { days, hours, minutes } = useCountdown(targetDateIso);

  const units = [
    { value: days, label: 'DÍAS' },
    { value: hours, label: 'HORAS' },
    { value: minutes, label: 'MINUTOS' },
  ];

  const padZero = (num) => String(num).padStart(2, '0');

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7 }}
      className="relative px-5 pt-10 pb-0 text-center"
    >
      <div className="px-2">
        <h2 className="font-script text-[52px] leading-none text-steelBlue">
          Faltan
        </h2>

        <div className="mt-5 grid grid-cols-3 divide-x divide-steelBlue/25 max-w-[330px] mx-auto">
          {units.map((unit) => (
            <div key={unit.label} className="flex flex-col items-center px-2">
              <span className="font-serif font-light text-5xl leading-none text-navyDeep tabular-nums">
                {padZero(unit.value)}
              </span>
              <span className="mt-2 font-serif text-[10px] uppercase tracking-[0.24em] text-charcoal">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-6 font-serif text-[11px] uppercase tracking-[0.3em] text-slateBlue">
          PARA NUESTRO GRAN DÍA
        </p>
      </div>

      {/* Flores de cartuchos blancos emergiendo detrás de la siguiente tarjeta */}
      <div className="relative z-0 mt-3 -mb-7 flex justify-center pointer-events-none">
        <CallaLilyBaseCluster className="w-64 h-24 drop-shadow-[0_4px_10px_rgba(34,51,73,0.12)]" />
      </div>
    </motion.section>
  );
}
