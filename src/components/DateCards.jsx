import { motion } from 'framer-motion';

export default function DateCards({ date }) {
  const items = [
    { value: date.day, label: 'Día' },
    { value: date.month, label: 'Mes' },
    { value: date.year, label: 'Año' },
  ];

  return (
    <section className="px-5 py-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="relative bg-white border border-steelBlue/40 p-1.5 shadow-cardLayer"
      >
        <div className="border border-steelBlue/25 px-4 py-7 silk-paper-texture">
          <p className="font-serif text-[11px] uppercase tracking-[0.28em] text-slateGray">
            Reserva la fecha
          </p>
          <h2 className="mt-1 font-script text-4xl text-navySlate">
            {date.dayOfWeek}
          </h2>

          <div className="mt-6 grid grid-cols-3 gap-2.5">
            {items.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="bg-white border border-steelBlue/35 p-1 shadow-sm"
              >
                <div className="border border-steelBlue/20 py-4 px-1 flex flex-col items-center justify-center bg-pearl/55">
                  <span className="font-serif text-2xl sm:text-[26px] font-medium text-navySlate tracking-wide">
                    {item.value}
                  </span>
                  <span className="mt-1.5 text-[9px] uppercase tracking-[0.24em] text-slateGray">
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
