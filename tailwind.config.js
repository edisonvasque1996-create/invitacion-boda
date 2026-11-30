/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        silk: '#F8F9FA',        // Fondo principal blanco seda
        pearl: '#F2F4F7',       // Fondo secundario perla suave
        dustyBlue: '#4A6B9C',   // Azul empolvado primario
        steelBlue: '#5B7DB1',   // Azul acero primario y bordes finos
        navySlate: '#23354D',   // Azul marino pizarra (contrastes y etiquetas)
        charcoal: '#2C2C2C',    // Texto principal gris carbón oscuro
        slateGray: '#5A6B7C',   // Subtítulos azul grisáceo
        sage: '#7A8F6B',        // Follaje verde salvia suave
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        paper:
          '0 18px 44px -16px rgba(35, 53, 77, 0.16), 0 4px 14px -4px rgba(35, 53, 77, 0.08)',
        cardLayer:
          '0 12px 32px -10px rgba(35, 53, 77, 0.14), 0 2px 8px -2px rgba(74, 107, 156, 0.08)',
        vellum:
          '0 16px 38px -12px rgba(35, 53, 77, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.7)',
        polaroid:
          '0 12px 26px -8px rgba(35, 53, 77, 0.24), 0 2px 6px rgba(35, 53, 77, 0.08)',
        envelopeBlue:
          '0 28px 60px -14px rgba(35, 53, 77, 0.42), 0 12px 24px -8px rgba(35, 53, 77, 0.25), inset 0 1px 1px rgba(255, 255, 255, 0.28)',
        waxPearl:
          '0 10px 24px -4px rgba(35, 53, 77, 0.42), 0 2px 6px rgba(35, 53, 77, 0.22), inset 0 2px 5px rgba(255, 255, 255, 0.95), inset 0 -3px 6px rgba(90, 107, 124, 0.22)',
      },
    },
  },
  plugins: [],
};
