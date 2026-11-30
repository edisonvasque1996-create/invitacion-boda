import { useState, useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import { weddingConfig } from './config/weddingConfig';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import EnvelopeIntro from './components/EnvelopeIntro';
import AudioControl from './components/AudioControl';
import HeroSection from './components/HeroSection';
import DateCards from './components/DateCards';
import Countdown from './components/Countdown';
import CoupleStory from './components/CoupleStory';
import EventDetails from './components/EventDetails';
import Itinerary from './components/Itinerary';
import DressCode from './components/DressCode';
import PhotoGallery from './components/PhotoGallery';
import Footer from './components/Footer';

function getReservedSeats(defaultSeats) {
  if (typeof window === 'undefined') return defaultSeats;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('cupos') || params.get('pases');
  const parsed = Number.parseInt(raw || '', 10);
  if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 10) {
    return parsed;
  }
  return defaultSeats;
}

function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const { isPlaying, isAvailable, play, toggle } = useAudioPlayer(
    weddingConfig.media.audioFile
  );

  const reservedSeats = useMemo(
    () => getReservedSeats(weddingConfig.guestPass?.defaultSeats ?? 2),
    []
  );

  const backgroundPolaroids = [
    weddingConfig.media.heroImage,
    ...(weddingConfig.media.gallery?.map((item) => item.src) || []),
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] pearl-backdrop-texture flex justify-center">
        {/* Sobre inicial animado en azul empolvado */}
        <EnvelopeIntro
          initials={weddingConfig.couple.initials}
          coupleNames={`${weddingConfig.couple.partner1} & ${weddingConfig.couple.partner2}`}
          dateText={`${weddingConfig.date.day} de ${weddingConfig.date.month}, ${weddingConfig.date.year}`}
          seats={reservedSeats}
          passNote={weddingConfig.guestPass?.note}
          onOpen={play}
          onReveal={() => setIsEnvelopeOpen(true)}
        />

        {/* Botón flotante de música cuando exista archivo de audio */}
        {isEnvelopeOpen && isAvailable && (
          <AudioControl isPlaying={isPlaying} onToggle={toggle} />
        )}

        {/* Lienzo vertical optimizado para móvil y centrado en escritorio */}
        <main className="w-full max-w-[430px] min-h-[100dvh] silk-paper-texture shadow-paper relative overflow-x-hidden">
          <HeroSection
            couple={weddingConfig.couple}
            date={weddingConfig.date}
            heroImage={weddingConfig.media.heroImage}
            isEnvelopeOpen={isEnvelopeOpen}
          />

          <DateCards date={weddingConfig.date} />

          <Countdown targetDateIso={weddingConfig.date.iso} />

          <CoupleStory
            quote={weddingConfig.quote}
            story={weddingConfig.story}
          />

          <EventDetails
            ceremony={weddingConfig.ceremony}
            backgroundPhotos={backgroundPolaroids}
          />

          <Itinerary
            itinerary={weddingConfig.itinerary}
            backgroundPhotos={backgroundPolaroids}
          />

          <DressCode dressCode={weddingConfig.dressCode} />

          <PhotoGallery photos={weddingConfig.media.gallery} />

          <Footer couple={weddingConfig.couple} date={weddingConfig.date} />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
