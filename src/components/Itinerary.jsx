import { motion } from 'framer-motion';
import { Heart, Wine, MapPin, Clock, Navigation } from 'lucide-react';

const ICONS = {
  ceremony: Heart,
  toast: Wine,
};

export default function Itinerary({ itinerary, backgroundPhotos = [] }) {
  if (!itinerary || !itinerary.items?.length) return null;

  const polaroidOne = backgroundPhotos[0] || '/images/galeria/foto-1.jpeg';
  const polaroidTwo = backgroundPhotos[1] || '/images/portada.png';

  return (
    <section className="relative px-5 py-10 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 bottom-6 flex flex-col justify-between"
      >
        <div className="self-end mr-1 w-32 rotate-[7deg] bg-white p-1.5 pb-6 shadow-polaroid border border-steelBlue/20 opacity-90">
          <img
            src={polaroidOne}
            alt=""
            className="w-full h-24 object-cover"
          />
        </div>
        <div className="self-start ml-1 w-32 -rotate-[6deg] bg-white p-1.5 pb-6 shadow-polaroid border border-steelBlue/20 opacity-90">
          <img
            src={polaroidTwo}
            alt=""
            className="w-full h-24 object-cover"
          />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 vellum-sheet border border-steelBlue/45 p-1.5 shadow-vellum"
      >
        <div className="border border-steelBlue/25 px-4 py-8">
          <div className="text-center mb-7">
            <p className="font-serif text-[10px] uppercase tracking-[0.28em] text-dustyBlue">
              {itinerary.subtitle}
            </p>
            <h2 className="mt-1 font-script text-[42px] leading-none text-navyDeep">
              {itinerary.sectionTitle || 'Recepción'}
            </h2>
            <p className="mt-1 font-serif text-xs uppercase tracking-[0.22em] text-slateBlue">
              {itinerary.title}
            </p>
            <div className="w-10 h-[1px] bg-steelBlue/50 mx-auto mt-4" />
          </div>

          <div className="relative pl-6 space-y-5">
            <div
              aria-hidden="true"
              className="absolute left-[15px] top-5 bottom-5 w-[1px] bg-gradient-to-b from-steelBlue/20 via-steelBlue/60 to-steelBlue/20"
            />

            {itinerary.items.map((item, index) => {
              const IconComponent = ICONS[item.icon] || Heart;

              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.14 }}
                  className="relative"
                >
                  <div className="absolute -left-6 top-4 flex items-center justify-center w-8 h-8 rounded-full bg-white border border-steelBlue/55 shadow-sm z-10">
                    <IconComponent
                      className="w-3.5 h-3.5 text-dustyBlue"
                      strokeWidth={1.6}
                    />
                  </div>

                  <div className="ml-3 bg-white/80 border border-steelBlue/30 rounded-sm p-4 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-dustyBlue font-medium">
                        <Clock className="w-3 h-3" strokeWidth={1.6} />
                        <span>{item.time}</span>
                      </span>
                      <span className="font-serif italic text-xs text-slateBlue">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-2xl text-navyDeep">
                      {item.title}
                    </h3>

                    <div className="mt-2 flex items-start gap-2 text-xs text-charcoal font-normal leading-relaxed">
                      <MapPin
                        className="w-3.5 h-3.5 text-dustyBlue shrink-0 mt-0.5"
                        strokeWidth={1.6}
                      />
                      <span>{item.location}</span>
                    </div>

                    {item.description && (
                      <p className="mt-2 text-xs font-light text-slateBlue leading-relaxed">
                        {item.description}
                      </p>
                    )}

                    {item.mapsUrl && (
                      <a
                        href={item.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-navyDeep/80 bg-transparent px-4 py-1.5 text-[10px] uppercase tracking-[0.18em] text-navyDeep transition-colors hover:bg-navyDeep hover:text-white"
                      >
                        <Navigation className="w-3 h-3" strokeWidth={1.7} />
                        <span>UBICACIÓN</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
