import { motion } from 'framer-motion';
import { useCountdown } from '../hooks/useCountdown';
import { CallaLilyCluster } from './BotanicalDecorations';

export default function Countdown({ targetDateIso }) {
  const { days, hours, minutes, seconds } = useCountdown(targetDateIso);

  const units = [
    { value: days, label: 'Días' },
    { value: hours, label: 'Horas' },
    { value: minutes, label: 'Min' },
    { value: seconds, label: 'Seg' },
  ];

  const padZero = (num) => String(num).padStart(2, '0');

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7 }}
      className="px-5 py-6"
    >
      <div className="relative bg-white border border-steelBlue/40 p-1.5 shadow-cardLayer">
        <div className="border border-steelBlue/25 px-4 pt-7 pb-3 text-center silk-paper-texture">
          <h2 className="font-script text-4xl text-navySlate leading-none">
            Faltan
          </h2>

          <div className="mt-6 grid grid-cols-4 divide-x divide-steelBlue/25">
            {units.map((unit) => (
              <div key={unit.label} className="flex flex-col items-center px-1">
                <span className="font-serif font-normal text-4xl sm:text-[42px] leading-none text-navySlate tabular-nums">
                  {padZero(unit.value)}
                </span>
                <span className="mt-2 font-serif text-[10px] uppercase tracking-[0.22em] text-slateGray">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          {/* Detalles florales de cartuchos blancos y hojas salvia en la parte inferior */}
          <CallaLilyCluster className="mx-auto mt-4 w-44 h-14" />
        </div>
      </div>
    </motion.section>
  );
}
