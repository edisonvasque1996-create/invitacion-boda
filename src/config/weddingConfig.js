export const weddingConfig = {
  // Nombres e iniciales
  couple: {
    partner1: 'Edison',
    partner2: 'Estefy',
    initials: 'E & E',
  },

  // Pase personalizado debajo del sobre (soporta ?invitado=Nombre en la URL)
  guestPass: {
    defaultGuestName: 'Querido Invitado',
  },

  // Fecha y hora exacta (Formato ISO para el contador y tarjetas)
  date: {
    iso: '2026-12-11T09:30:00',
    day: '11',
    month: 'Diciembre',
    year: '2026',
    dayOfWeek: 'Viernes',
    time: '09:30 AM',
    city: 'Quito, Ecuador',
  },

  // Textos de la tarjeta principal
  hero: {
    honorText: 'TENEMOS EL HONOR DE INVITARTE A LA BODA DE',
  },

  // Frase romántica e historia de los novios
  quote: {
    text: '“Elegirnos cada día es la historia más sencilla y hermosa que hemos escrito.”',
    author: 'Nuestra boda civil',
  },

  story: {
    title: 'Nuestra Historia',
    paragraphs: [
      'Lo que comenzó como una coincidencia cotidiana se transformó poco a poco en nuestro lugar favorito del mundo.',
      'Hoy damos este paso rodeados de las personas que han sido parte esencial de nuestro camino, celebrando el amor en su forma más simple y verdadera.',
    ],
  },

  // Detalles de la ceremonia (Registro Civil de Pomasqui, Quito)
  ceremony: {
    sectionTitle: 'Ceremonia',
    title: 'Ceremonia Civil',
    venue: 'Registro Civil de Pomasqui',
    time: '09:30 AM',
    address: 'Registro Civil de Pomasqui · Quito, Ecuador',
    note: 'Agradecemos llegar 15 minutos antes de la hora indicada.',
    mapsUrl: 'https://maps.app.goo.gl/vXp4DZ9YXpb7HS679',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=-0.0552015,-78.4542821&z=17&output=embed',
  },

  // Itinerario / Recepción (Brindis y bocadillos en Pomasqui, Barrio San José)
  itinerary: {
    sectionTitle: 'Recepción',
    title: 'Brindis y Bocadillos',
    subtitle: 'Así celebraremos este día',
    items: [
      {
        step: '01',
        time: '09:30 AM',
        title: 'Ceremonia Civil',
        location: 'Registro Civil de Pomasqui · Quito',
        description:
          'El momento en que formalizamos nuestra unión acompañados de nuestra familia y seres queridos.',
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
          'Compartiremos un pequeño brindis y bocadillos para celebrar juntos este gran paso.',
        icon: 'toast',
        mapsUrl: 'https://maps.app.goo.gl/PdQ7GTcvtckwvDqd6',
      },
    ],
  },

  // Código de vestimenta
  dressCode: {
    badge: 'DRESS CODE',
    title: 'Código de Vestimenta',
    label: 'FORMAL',
  },

  // Archivos multimedia (ubicados en la carpeta public/)
  media: {
    heroImage: '/images/portada.png',
    previewImage: '/images/og-preview.png',
    audioFile: '/audio/melodia-boda.mp3',
    gallery: [
      {
        src: '/images/galeria/foto-1.jpeg',
        alt: 'Edison y Estefy 1',
      },
      {
        src: '/images/galeria/foto-2.jpeg',
        alt: 'Edison y Estefy 2',
      },
      {
        src: '/images/galeria/foto-3.jpeg',
        alt: 'Edison y Estefy 3',
      },
      {
        src: '/images/galeria/foto-4.jpeg',
        alt: 'Edison y Estefy 4',
      },
      {
        src: '/images/galeria/foto-5.jpg',
        alt: 'Edison y Estefy 5',
      },
    ],
  },
};
