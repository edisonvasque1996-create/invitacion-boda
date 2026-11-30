import { useState, useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import { weddingConfig } from './config/weddingConfig';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import EnvelopeIntro from './components/EnvelopeIntro';
import AudioControl from './components/AudioControl';
import HeroSection from './components/HeroSection';
import DateCards from './components/DateCards';
import EventDetails from './components/EventDetails';
import DressCode from './components/DressCode';
import Countdown from './components/Countdown';
import CoupleStory from './components/CoupleStory';
import PhotoGallery from './components/PhotoGallery';
import Footer from './components/Footer';

function getGuestNameFromUrl(defaultGuestName) {
  if (typeof window === 'undefined') return defaultGuestName;
  const params = new URLSearchParams(window.location.search);
  const rawName = params.get('invitado') || params.get('nombre');
  return rawName?.trim() || defaultGuestName;
}

function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const { isPlaying, isAvailable, play, toggle } = useAudioPlayer(
    weddingConfig.media.audioFile
  );

  const guestName = useMemo(
    () =>
      getGuestNameFromUrl(
        weddingConfig.guestPass?.defaultGuestName ?? 'Querido Invitado'
      ),
    []
  );

  const backgroundPolaroids = [
    weddingConfig.media.heroImage,
    ...(weddingConfig.media.gallery?.map((item) => item.src) || []),
    weddingConfig.media.previewImage,
  ].filter(Boolean);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] silk-satin-bg flex justify-center">
        {/* Pantalla 1: Sobre cerrado interactivo */}
        <EnvelopeIntro
          initials={weddingConfig.couple.initials}
          partner1={weddingConfig.couple.partner1}
          partner2={weddingConfig.couple.partner2}
          guestName={guestName}
          onOpen={play}
          onReveal={() => setIsEnvelopeOpen(true)}
        />

        {/* Control flotante de música cuando exista archivo de audio */}
        {isEnvelopeOpen && isAvailable && (
          <AudioControl isPlaying={isPlaying} onToggle={toggle} />
        )}

        {/* Contenedor vertical móvil (max-w-[430px]) centrado en escritorio */}
        <main className="w-full max-w-[430px] min-h-[100dvh] silk-satin-bg shadow-paper relative overflow-x-hidden">
          {/* Sección 1: Sobre abierto con forro porcelana + tarjeta escalonada + calas */}
          <HeroSection
            couple={weddingConfig.couple}
            date={weddingConfig.date}
            honorText={weddingConfig.hero.honorText}
            heroImage={weddingConfig.media.heroImage}
            isEnvelopeOpen={isEnvelopeOpen}
          />

          <DateCards date={weddingConfig.date} />

          {/* Sección 2: Tarjeta vellum sobre Polaroids (Ceremonia & Recepción) */}
          <EventDetails
            ceremony={weddingConfig.ceremony}
            itinerary={weddingConfig.itinerary}
            backgroundPhotos={backgroundPolaroids}
          />

          {/* Código de Vestimenta: Formal */}
          <DressCode dressCode={weddingConfig.dressCode} />

          {/* Sección 3: Cuenta regresiva + cartuchos blancos */}
          <Countdown targetDateIso={weddingConfig.date.iso} />

          <CoupleStory
            quote={weddingConfig.quote}
            story={weddingConfig.story}
          />

          <PhotoGallery photos={weddingConfig.media.gallery} />

          <Footer couple={weddingConfig.couple} date={weddingConfig.date} />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
