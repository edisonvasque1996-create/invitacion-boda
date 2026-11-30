import { motion } from 'framer-motion';

export default function DateCards({ date }) {
  const items = [
    { value: date.day, label: 'Día' },
    { value: date.month, label: 'Mes' },
    { value: date.year, label: 'Año' },
  ];

  return (
    <section className="px-5 py-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="cotton-paper border border-steelBlue/45 p-1.5 shadow-cardLayer"
      >
        <div className="border border-steelBlue/20 px-4 py-6">
          <p className="font-serif text-[10px] uppercase tracking-[0.28em] text-slateBlue">
            Reserva la fecha
          </p>
          <h2 className="mt-1 font-script text-4xl text-navyDeep">
            {date.dayOfWeek}
          </h2>

          <div className="mt-5 grid grid-cols-3 gap-2.5">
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
