import { ArrowUp } from 'lucide-react';

export default function Footer({ couple, date }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="px-6 pt-10 pb-14 text-center border-t border-steelBlue/25 mt-4">
      <div className="w-14 h-14 rounded-full border border-steelBlue/45 bg-white shadow-sm flex items-center justify-center mx-auto mb-4">
        <span className="font-script text-xl text-navyDeep">
          {couple.initials}
        </span>
      </div>

      <p className="font-script text-4xl text-navyDeep">
        {couple.partner1} &amp; {couple.partner2}
      </p>

      <p className="mt-1.5 font-serif text-xs uppercase tracking-[0.26em] text-slateBlue">
        {date.day} · 12 · {date.year}
      </p>

      <p className="mt-4 font-serif italic text-sm text-slateBlue">
        Con cariño, te esperamos para compartir este momento.
      </p>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Volver al inicio"
        className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-navyDeep/75 bg-transparent px-5 py-2 font-serif text-[10px] uppercase tracking-[0.24em] text-navyDeep hover:bg-navyDeep hover:text-white transition-colors cursor-pointer"
      >
        <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.6} />
        <span>Volver arriba</span>
      </button>
    </footer>
  );
}
