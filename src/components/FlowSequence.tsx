import React, { useRef } from 'react';
import { useScrollFrameSequence } from '../hooks/useScrollFrameSequence';
import { PROPERTY_DETAILS } from '../data/propertyData';

interface FlowSequenceProps {
  onOpenBooking: () => void;
  reducedMotion: boolean;
  onPreloaderProgress?: (progress: number, isLoaded: boolean) => void;
}

export const FlowSequence: React.FC<FlowSequenceProps> = ({
  onOpenBooking,
  reducedMotion,
  onPreloaderProgress,
}) => {
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { loadProgress, isLoaded, currentFrame } = useScrollFrameSequence({
    totalFrames: 240,
    frameDir: '/flows/flow1',
    containerRef: heroContainerRef,
    canvasRef,
    reducedMotion,
  });

  React.useEffect(() => {
    if (onPreloaderProgress) {
      onPreloaderProgress(loadProgress, isLoaded);
    }
  }, [loadProgress, isLoaded, onPreloaderProgress]);

  const progressRatio = (currentFrame - 1) / 239; // 0 to 1
  const textOpacity = Math.max(0, 1 - progressRatio * 3.5);
  const textTransformY = progressRatio * -50;

  return (
    <section id="hero" ref={heroContainerRef} className="relative w-full h-[380vh] bg-[#FDFBF7]">
      {/* Sticky Fullscreen Viewport for 3D Camera Journey */}
      <div className="sticky top-0 left-0 w-full h-screen h-[100dvh] overflow-hidden flex items-center justify-center bg-slate-900">
        {/* Render 240-Frame 3D Camera Journey Canvas */}
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover transition-transform duration-100 ease-linear block"
        />

        {/* Minimal Sunlit Edge Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 pointer-events-none" />

        {/* Hero Minimal Opening Typography */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 pointer-events-none transition-all duration-300 z-10"
          style={{
            opacity: textOpacity,
            transform: `translateY(${textTransformY}px)`,
          }}
        >
          <div className="max-w-4xl mx-auto flex flex-col items-center px-2">
            {/* Main Headline - Fully Responsive for Mobile (320px+) to Desktop */}
            <h1 className="font-outfit text-4xl sm:text-7xl lg:text-9xl font-black tracking-tight text-white leading-[0.98] mb-4 sm:mb-6 drop-shadow-lg max-w-full">
              FIND YOUR <br />
              <span className="bg-gradient-to-r from-sky-400 via-amber-300 to-sky-200 bg-clip-text text-transparent">
                PLACE TO GROW.
              </span>
            </h1>

            {/* Supporting Subtitle */}
            <p className="text-sm sm:text-lg md:text-xl text-slate-100 font-medium max-w-xl leading-relaxed mb-6 sm:mb-10 drop-shadow px-2">
              {PROPERTY_DETAILS.heroSubtext}
            </p>

            {/* Scroll Indicator */}
            <div className="flex flex-col items-center space-y-2 opacity-90 animate-bounce">
              <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-[0.3em] font-bold text-white shadow-sm">
                SCROLL TO WALKTHROUGH
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
