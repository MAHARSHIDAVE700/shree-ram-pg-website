import { useEffect, useRef, useState, useCallback } from 'react';

interface UseScrollFrameSequenceOptions {
  totalFrames?: number;
  frameDir?: string;
  containerRef: React.RefObject<HTMLElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  reducedMotion?: boolean;
}

export function useScrollFrameSequence({
  totalFrames = 240,
  frameDir = '/flows/flow1',
  containerRef,
  canvasRef,
  reducedMotion = false,
}: UseScrollFrameSequenceOptions) {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [useProceduralFallback, setUseProceduralFallback] = useState(false);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastRenderedImgRef = useRef<HTMLImageElement | null>(null);
  const currentFrameRef = useRef<number>(1);
  const targetFrameRef = useRef<number>(1);
  const rafIdRef = useRef<number | null>(null);

  const getFrameUrl = useCallback(
    (index: number) => {
      const paddedIndex = String(index).padStart(4, '0');
      return `${frameDir}/${paddedIndex}.jpg`;
    },
    [frameDir]
  );

  // Procedural 3D Canvas Fallback
  const drawProceduralFrame = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, frameIndex: number) => {
      const progress = (frameIndex - 1) / (totalFrames - 1);

      const grad = ctx.createLinearGradient(0, 0, 0, height);
      if (progress < 0.35) {
        grad.addColorStop(0, '#E0F2FE');
        grad.addColorStop(0.5, '#F0F9FF');
        grad.addColorStop(1, '#FDFBF7');
      } else if (progress < 0.7) {
        grad.addColorStop(0, '#FDFBF7');
        grad.addColorStop(0.5, '#FEF9C3');
        grad.addColorStop(1, '#F0F9FF');
      } else {
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.5, '#F8FAFC');
        grad.addColorStop(1, '#FDFBF7');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      const cx = width / 2;
      const cy = height * 0.48;

      const zOffset = progress * 20;

      const sunGlow = ctx.createRadialGradient(cx, cy - height * 0.1, 10, cx, cy, width * 0.6);
      sunGlow.addColorStop(0, `rgba(250, 204, 21, ${0.25 + Math.sin(progress * Math.PI) * 0.2})`);
      sunGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = `rgba(14, 165, 233, ${0.15 + progress * 0.1})`;
      ctx.lineWidth = 2;

      const lineCount = 14;
      for (let i = 0; i <= lineCount; i++) {
        const angle = (i / lineCount) * Math.PI - Math.PI / 2;
        const x2 = cx + Math.cos(angle) * width * 1.5;
        const y2 = cy + Math.sin(angle) * height * 1.5;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      if (progress >= 0.25 && progress <= 0.7) {
        const doorProgress = Math.min(1, Math.max(0, (progress - 0.35) / 0.25));
        const doorWidth = width * 0.36 * (1 + doorProgress * 0.6);
        const doorHeight = height * 0.6 * (1 + doorProgress * 0.6);
        const doorX = cx - doorWidth / 2;
        const doorY = cy - doorHeight * 0.3;

        ctx.strokeStyle = '#0284C7';
        ctx.lineWidth = 3;
        ctx.fillStyle = 'rgba(224, 242, 254, 0.4)';

        const leftDoorX = doorX - doorProgress * (doorWidth * 0.45);
        ctx.fillRect(leftDoorX, doorY, doorWidth / 2, doorHeight);
        ctx.strokeRect(leftDoorX, doorY, doorWidth / 2, doorHeight);

        const rightDoorX = doorX + doorWidth / 2 + doorProgress * (doorWidth * 0.45);
        ctx.fillRect(rightDoorX, doorY, doorWidth / 2, doorHeight);
        ctx.strokeRect(rightDoorX, doorY, doorWidth / 2, doorHeight);
      }

      ctx.fillStyle = 'rgba(14, 165, 233, 0.3)';
      for (let p = 0; p < 35; p++) {
        const px = (cx + Math.sin(p * 77 + zOffset) * width * 0.55) % width;
        const py = (cy + Math.cos(p * 22 + zOffset) * height * 0.55) % height;
        const size = (p % 3) + 1.5;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    },
    [totalFrames]
  );

  // Helper to draw an HTMLImageElement centered/object-cover on canvas
  const drawImageToCanvas = useCallback(
    (ctx: CanvasRenderingContext2D, img: HTMLImageElement, width: number, height: number) => {
      ctx.clearRect(0, 0, width, height);

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = width / height;

      let drawWidth = width;
      let drawHeight = height;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawHeight = width / imgRatio;
        offsetY = (height - drawHeight) / 2;
      } else {
        drawWidth = height * imgRatio;
        offsetX = (width - drawWidth) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    },
    []
  );

  // Render Frame function - Guaranteed NO WHITE CANVAS
  const renderFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;
      if (width === 0 || height === 0) return;

      const idx = Math.min(totalFrames - 1, Math.max(0, frameIndex - 1));
      const img = imagesRef.current[idx];

      if (img && img.complete && img.naturalWidth > 0 && !useProceduralFallback) {
        drawImageToCanvas(ctx, img, width, height);
        lastRenderedImgRef.current = img;
      } else if (lastRenderedImgRef.current && !useProceduralFallback) {
        // Fall back to last rendered frame to PREVENT white/blank canvas flicker
        drawImageToCanvas(ctx, lastRenderedImgRef.current, width, height);
      } else {
        drawProceduralFrame(ctx, width, height, frameIndex);
      }
    },
    [canvasRef, totalFrames, useProceduralFallback, drawImageToCanvas, drawProceduralFrame]
  );

  // Resize Listener & Canvas DPR setup - recalculates without resetting state
  const updateCanvasDimensions = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const targetWidth = Math.max(300, rect.width * dpr);
    const targetHeight = Math.max(300, rect.height * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    renderFrame(Math.round(currentFrameRef.current));
  }, [canvasRef, renderFrame]);

  useEffect(() => {
    updateCanvasDimensions();
    window.addEventListener('resize', updateCanvasDimensions);
    window.addEventListener('orientationchange', updateCanvasDimensions);
    return () => {
      window.removeEventListener('resize', updateCanvasDimensions);
      window.removeEventListener('orientationchange', updateCanvasDimensions);
    };
  }, [updateCanvasDimensions]);

  // Preload Images - runs once, does NOT restart on resize
  useEffect(() => {
    let isCancelled = false;
    let loadedCounter = 0;
    let errorCounter = 0;

    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);

      img.onload = () => {
        if (isCancelled) return;
        loadedCounter++;
        const percent = Math.min(100, Math.floor((loadedCounter / totalFrames) * 100));
        setLoadProgress(percent);

        // Render frame 1 immediately when ready
        if (i === 1 || loadedCounter === 1) {
          renderFrame(1);
        }

        if (loadedCounter + errorCounter >= totalFrames) {
          setIsLoaded(true);
          renderFrame(Math.round(currentFrameRef.current));
        }
      };

      img.onerror = () => {
        if (isCancelled) return;
        errorCounter++;
        if (errorCounter > 30) {
          setUseProceduralFallback(true);
          setLoadProgress(100);
          setIsLoaded(true);
          renderFrame(Math.round(currentFrameRef.current));
        }
      };

      images.push(img);
    }

    imagesRef.current = images;

    const safetyTimer = setTimeout(() => {
      if (!isLoaded) {
        setIsLoaded(true);
        setLoadProgress(100);
        renderFrame(Math.round(currentFrameRef.current));
      }
    }, 1200);

    return () => {
      isCancelled = true;
      clearTimeout(safetyTimer);
    };
  }, [totalFrames, getFrameUrl, renderFrame, isLoaded]);

  // Viewport-Aware Scroll Progress Calculation & RAF Animation Loop
  useEffect(() => {
    if (reducedMotion) {
      renderFrame(1);
      return;
    }

    const calculateScrollProgress = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const totalScrollableHeight = rect.height - viewportHeight;

      if (totalScrollableHeight <= 0) return;

      // Viewport-aware scroll position relative to container top
      const currentScrollY = -rect.top;

      // Clamp scrollProgress between 0 (start) and 1 (end)
      const scrollProgress = Math.min(1, Math.max(0, currentScrollY / totalScrollableHeight));

      // Deterministic mapping: 0 -> frame 1, 1 -> frame totalFrames (240)
      const calculatedFrame = Math.min(
        totalFrames,
        Math.max(1, Math.round(scrollProgress * (totalFrames - 1)) + 1)
      );
      targetFrameRef.current = calculatedFrame;
    };

    const animate = () => {
      if (Math.abs(targetFrameRef.current - currentFrameRef.current) > 0.01) {
        currentFrameRef.current += (targetFrameRef.current - currentFrameRef.current) * 0.3;
        const roundedFrame = Math.min(totalFrames, Math.max(1, Math.round(currentFrameRef.current)));
        renderFrame(roundedFrame);
      }
      rafIdRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('scroll', calculateScrollProgress, { passive: true });
    window.addEventListener('resize', calculateScrollProgress, { passive: true });
    window.addEventListener('orientationchange', calculateScrollProgress, { passive: true });

    rafIdRef.current = requestAnimationFrame(animate);

    calculateScrollProgress();

    return () => {
      window.removeEventListener('scroll', calculateScrollProgress);
      window.removeEventListener('resize', calculateScrollProgress);
      window.removeEventListener('orientationchange', calculateScrollProgress);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [containerRef, totalFrames, renderFrame, reducedMotion]);

  return {
    loadProgress,
    isLoaded,
    currentFrame: Math.round(currentFrameRef.current),
    targetFrame: targetFrameRef.current,
    useProceduralFallback,
  };
}
