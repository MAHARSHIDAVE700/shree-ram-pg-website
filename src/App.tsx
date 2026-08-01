import React, { useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { FlowSequence } from './components/FlowSequence';
import { LiveStudyGrow } from './components/LiveStudyGrow';
import { Rooms } from './components/Rooms';
import { Amenities } from './components/Amenities';
import { YourDay } from './components/YourDay';
import { CommonArea } from './components/CommonArea';
import { Lifestyle } from './components/Lifestyle';
import { Food } from './components/Food';
import { Location } from './components/Location';
import { Reviews } from './components/Reviews';
import { BookingSection } from './components/Booking';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [preloaderProgress, setPreloaderProgress] = useState(0);
  const [isPreloaderLoaded, setIsPreloaderLoaded] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState('Single');

  const handlePreloaderProgress = (progress: number, isLoaded: boolean) => {
    setPreloaderProgress(progress);
    setIsPreloaderLoaded(isLoaded);
  };

  const handleOpenBookingWithRoom = (roomName: string) => {
    setSelectedRoomForBooking(roomName);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-slate-800 font-sans selection:bg-sky-500/20 selection:text-sky-900 overflow-x-hidden w-full max-w-full">
      {/* 1. Preloader Overlay */}
      <Preloader progress={preloaderProgress} isLoaded={isPreloaderLoaded} />

      {/* 2. Modern Navbar */}
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 3. Section 1: Hero 240-Frame Camera Journey (Core Flow 1 animation completely untouched) */}
      <FlowSequence
        onOpenBooking={() => setIsBookingOpen(true)}
        reducedMotion={false}
        onPreloaderProgress={handlePreloaderProgress}
      />

      {/* 4. Section 2: LIVE. STUDY. GROW. */}
      <LiveStudyGrow />

      {/* 5. Section 3: Rooms Interactive 3D Perspective Switcher */}
      <Rooms onSelectRoomToBook={handleOpenBookingWithRoom} />

      {/* 6. Section 4: Interactive Floating Amenities */}
      <Amenities />

      {/* 7. Section 5: Your Day at Shree Ram PG Timeline */}
      <YourDay />

      {/* 8. Section 6: Space to Connect */}
      <CommonArea />

      {/* 9. Section 7: Focus When It Matters */}
      <Lifestyle />

      {/* 10. Section 8: Good Food. Good Days. */}
      <Food />

      {/* 11. Section 9: Right Where You Need To Be (Location) */}
      <Location />

      {/* 12. Resident Reviews */}
      <Reviews />

      {/* 13. Section 10: Your Next Chapter Starts Here (Booking CTA) */}
      <BookingSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 14. Footer */}
      <Footer />

      {/* 15. Visit Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedRoom={selectedRoomForBooking}
      />
    </div>
  );
}
