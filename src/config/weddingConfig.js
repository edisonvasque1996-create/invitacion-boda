export const weddingConfig = {
  // Nombres e iniciales para el sello de lacre
  couple: {
    partner1: 'Edison',
    partner2: 'Estefy',
    initials: 'E & E',
  },

  // Pase personalizado debajo del sobre (soporta ?cupos=X o ?pases=X en la URL)
  guestPass: {
    defaultSeats: 2,
    note: 'Agradecemos confirmar tu asistencia con cariño.',
  },

  // Fecha y hora exacta (Formato ISO para el contador y tarjetas)
  date: {
    iso: '2026-12-11T09:00:00',
    day: '11',
    month: 'Diciembre',
    year: '2026',
    dayOfWeek: 'Viernes',
    time: '09:00 a. m.',
  },

  // Frase romántica principal
  quote: {
    text: '“Elegirnos cada día es la historia más sencilla y hermosa que hemos escrito.”',
    author: 'Nuestra boda civil',
  },

  // Historia breve de los novios
  story: {
    title: 'Nuestra Historia',
    paragraphs: [
      'Lo que comenzó como una coincidencia cotidiana se transformó poco a poco en nuestro lugar favorito del mundo.',
      'Hoy damos este paso rodeados de las personas que han sido parte esencial de nuestro camino, celebrando el amor en su forma más simple y verdadera.',
    ],
  },

  // Detalles de la ceremonia y ubicación exacta en Google Maps
  ceremony: {
    sectionTitle: 'Ceremonia',
    title: 'Ceremonia Civil',
    venue: 'Registro Civil de Pomasqui',
    time: '09:00 a. m.',
    address: 'Registro Civil de Pomasqui, Quito',
    note: 'Agradecemos llegar 15 minutos antes de la hora indicada.',
    mapsUrl: 'https://maps.app.goo.gl/vXp4DZ9YXpb7HS679',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=-0.0552015,-78.4542821&z=17&output=embed',
  },

  // Itinerario del evento (Ceremonia y Recepción)
  itinerary: {
    sectionTitle: 'Recepción',
    title: 'Itinerario del Evento',
    subtitle: 'Así celebraremos este día',
    items: [
      {
        step: '01',
        time: '09:00 a. m.',
        title: 'Ceremonia Civil',
        location: 'Registro Civil de Pomasqui',
        description:
          'Acompáñanos en este momento tan especial donde formalizaremos nuestra unión.',
        icon: 'ceremony',
        mapsUrl: 'https://maps.app.goo.gl/vXp4DZ9YXpb7HS679',
      },
      {
        step: '02',
        time: 'Posterior a la ceremonia',
        title: 'Pequeño Brindis y Bocadillos',
        location:
          'Nuestro domicilio · Pomasqui, Barrio San José, calle Buen Pastor',
        description:
          'Celebraremos juntos con un brindis íntimo y bocadillos para compartir en familia.',
        icon: 'toast',
      },
    ],
  },

  // Código de vestimenta
  dressCode: {
    title: 'Código de Vestimenta',
    label: 'Formal · Elegante de Día',
    description:
      'Sugerimos tonos azul marino, azul acero, perla o neutros suaves acordes a una ceremonia matutina.',
    palette: ['#F8F9FA', '#5B7DB1', '#4A6B9C', '#23354D', '#7A8F6B'],
  },

  // Archivos multimedia (ubicados en la carpeta public/)
  media: {
    heroImage: '/images/portada.png',
    audioFile: '/audio/melodia-boda.mp3',
    // Fotos provisionales conectadas desde public/images/galeria/
    gallery: [
      {
        src: '/images/galeria/foto-1.jpeg',
        alt: 'Edison y Estefy',
      },
    ],
  },
};
