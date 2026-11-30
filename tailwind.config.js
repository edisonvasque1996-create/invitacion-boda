/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        silk: '#F5F6F8',        // Fondo blanco perla / seda con ondas de luz
        cotton: '#FFFFFF',      // Blanco papel algodón para tarjetas
        dustyBlue: '#4E6E9E',   // Azul empolvado para el sobre y detalles
        steelBlue: '#3D5A85',   // Azul acero profundo para bordes y acentos
        navyDeep: '#223349',    // Azul marino profundo para etiquetas destacadas
        charcoal: '#2B2B2B',    // Texto principal gris carbón
        slateBlue: '#4A5568',   // Textos secundarios en azul pizarra
        sage: '#7A8F6B',        // Follaje verde salvia suave
      },
      fontFamily: {
        script: ['"Alex Brush"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        paper:
          '0 18px 42px -14px rgba(34, 51, 73, 0.16), 0 4px 12px -4px rgba(34, 51, 73, 0.08)',
        cardLayer:
          '0 12px 30px -10px rgba(34, 51, 73, 0.14), 0 3px 10px -3px rgba(61, 90, 133, 0.08)',
        vellum:
          '0 18px 40px -12px rgba(34, 51, 73, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
        polaroid:
          '0 14px 28px -8px rgba(34, 51, 73, 0.24), 0 3px 8px rgba(34, 51, 73, 0.1)',
        envelopeBlue:
          '0 28px 58px -14px rgba(34, 51, 73, 0.42), 0 12px 24px -8px rgba(34, 51, 73, 0.24), inset 0 1px 1px rgba(255, 255, 255, 0.28)',
        waxPearl:
          '0 10px 24px -4px rgba(34, 51, 73, 0.45), 0 2px 6px rgba(34, 51, 73, 0.25), inset 0 2px 6px rgba(255, 255, 255, 0.96), inset 0 -3px 7px rgba(74, 85, 104, 0.28)',
      },
    },
  },
  plugins: [],
};
