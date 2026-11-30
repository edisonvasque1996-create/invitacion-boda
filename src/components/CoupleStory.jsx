import { motion } from 'framer-motion';

export default function CoupleStory({ quote, story }) {
  return (
    <section className="px-5 py-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75 }}
        className="bg-white border border-steelBlue/40 p-1.5 shadow-cardLayer"
      >
        <div className="border border-steelBlue/25 px-6 py-9 silk-paper-texture">
          {/* Bloque de frase romántica */}
          <div className="mb-10">
            <div className="w-10 h-[1px] bg-steelBlue/60 mx-auto mb-5" />
            <blockquote className="font-serif italic text-2xl leading-relaxed text-charcoal">
              {quote.text}
            </blockquote>
            <p className="mt-3 font-serif text-[11px] uppercase tracking-[0.26em] text-slateGray">
              {quote.author}
            </p>
            <div className="w-10 h-[1px] bg-steelBlue/60 mx-auto mt-5" />
          </div>

          {/* Historia de la pareja */}
          <div>
            <p className="font-serif text-[11px] uppercase tracking-[0.28em] text-dustyBlue">
              Nosotros
            </p>
            <h2 className="mt-1 font-script text-4xl text-navySlate">
              {story.title}
            </h2>

            <div className="mt-5 space-y-4 font-serif text-base leading-relaxed text-slateGray">
              {story.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
