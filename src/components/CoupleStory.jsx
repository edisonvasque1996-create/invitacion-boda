import { motion } from 'framer-motion';

export default function CoupleStory({ quote, story }) {
  return (
    <section className="relative z-10 px-5 pt-2 pb-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75 }}
        className="cotton-paper border border-steelBlue/45 p-1.5 shadow-cardLayer"
      >
        <div className="border border-steelBlue/20 px-6 py-8">
          <div className="mb-8">
            <div className="w-10 h-[1px] bg-steelBlue/55 mx-auto mb-5" />
            <blockquote className="font-serif italic text-2xl leading-relaxed text-charcoal">
              {quote.text}
            </blockquote>
            <p className="mt-3 font-serif text-[10px] uppercase tracking-[0.28em] text-slateBlue">
              {quote.author}
            </p>
            <div className="w-10 h-[1px] bg-steelBlue/55 mx-auto mt-5" />
          </div>

          <div>
            <p className="font-serif text-[10px] uppercase tracking-[0.28em] text-dustyBlue">
              Nosotros
            </p>
            <h2 className="mt-1 font-script text-4xl text-navyDeep">
              {story.title}
            </h2>

            <div className="mt-4 space-y-3.5 font-serif text-base leading-relaxed text-slateBlue">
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
