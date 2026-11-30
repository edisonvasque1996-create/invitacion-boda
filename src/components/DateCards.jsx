import { motion } from 'framer-motion';
import { WatercolorRoseCluster } from './BotanicalDecorations';

export default function DateCards({ date }) {
  const items = [
    { value: date.day, label: 'Día' },
    { value: date.month, label: 'Mes' },
    { value: date.year, label: 'Año' },
  ];

  return (
    <section className="relative px-5 py-6 text-center overflow-hidden">
      {/* Ramillete acuarela suave en la esquina inferior derecha */}
      <WatercolorRoseCluster className="pointer-events-none absolute -bottom-8 -right-8 w-36 h-36 rotate-180 opacity-45" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 cotton-paper border border-steelBlue/45 p-1.5 shadow-cardLayer"
      >
        <div className="relative border border-steelBlue/20 px-4 py-6 overflow-hidden">
          <WatercolorRoseCluster className="pointer-events-none absolute -top-10 -left-10 w-28 h-28 opacity-35" />

          <p className="relative z-10 font-serif text-[10px] uppercase tracking-[0.28em] text-slateBlue">
            Reserva la fecha
          </p>
          <h2 className="relative z-10 mt-1 font-script text-4xl text-navyDeep">
            {date.dayOfWeek}
          </h2>

          <div className="relative z-10 mt-5 grid grid-cols-3 gap-2.5">
            {items.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="bg-silk/70 border border-steelBlue/35 p-1 shadow-sm"
              >
                <div className="border border-steelBlue/20 py-3.5 px-1 flex flex-col items-center justify-center bg-white">
                  <span className="font-serif text-2xl font-medium text-navyDeep tracking-wide">
                    {item.value}
                  </span>
                  <span className="mt-1 font-serif text-[10px] uppercase tracking-[0.22em] text-slateBlue">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
