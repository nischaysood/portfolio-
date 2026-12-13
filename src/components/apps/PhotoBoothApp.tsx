import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Download,
  FlipHorizontal2,
  Sparkles,
  Trash2,
  Video,
  VideoOff,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

interface FilterPreset {
  id: string;
  label: string;
  css: string;
}

const FILTERS: FilterPreset[] = [
  { id: 'normal', label: 'Normal', css: 'none' },
  { id: 'bw', label: 'B&W', css: 'grayscale(100%) contrast(1.15)' },
  { id: 'sepia', label: 'Sepia', css: 'sepia(85%) contrast(1.05)' },
  { id: 'thermal', label: 'Thermal', css: 'hue-rotate(180deg) saturate(2.5) contrast(1.3)' },
  { id: 'xray', label: 'X-Ray', css: 'invert(100%) grayscale(40%) contrast(1.2)' },
  { id: 'pop', label: 'Pop Art', css: 'saturate(3) contrast(1.4) hue-rotate(35deg)' },
  { id: 'vintage', label: 'Vintage', css: 'sepia(40%) saturate(1.4) brightness(0.95) contrast(1.1)' },
  { id: 'cool', label: 'Cool', css: 'hue-rotate(195deg) saturate(1.3)' },
];

interface CapturedShot {
  id: string;
  dataUrl: string;
  filterLabel: string;
  timestamp: string;
  gradient?: string;
}

const INITIAL_SHOTS: CapturedShot[] = PORTFOLIO_CONFIG.photos.map((p) => ({
  id: p.id,
  dataUrl: p.imageUrl || '',
  filterLabel: p.title,
  timestamp: p.caption,
  gradient: p.gradient,
}));

export const PhotoBoothApp: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraState, setCameraState] = useState<'idle' | 'active' | 'denied'>('idle');
  const [activeFilter, setActiveFilter] = useState<FilterPreset>(FILTERS[0]);
  const [mirrored, setMirrored] = useState(true);
  const [showEffects, setShowEffects] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [flashing, setFlashing] = useState(false);
  const [shots, setShots] = useState<CapturedShot[]>(INITIAL_SHOTS);
  const [selectedShot, setSelectedShot] = useState<CapturedShot | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraState('active');
    } catch {
      setCameraState('denied');
    }
  };

  useEffect(() => {
    startCamera();
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  useEffect(() => {
    if (cameraState === 'active' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [cameraState, selectedShot]);

  const captureFrame = () => {
    const canvas = document.createElement('canvas');
    const width = 960;
    const height = 540;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    if (activeFilter.css !== 'none') {
      ctx.filter = activeFilter.css;
    }

    if (cameraState === 'active' && videoRef.current && videoRef.current.readyState >= 2) {
      if (mirrored) {
        ctx.translate(width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(videoRef.current, 0, 0, width, height);
    } else {
      // Fallback artistic snapshot if camera isn't available
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#3b82f6');
      grad.addColorStop(0.5, '#8b5cf6');
      grad.addColorStop(1, '#ec4899');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.font = 'bold 42px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Photo Booth Snapshot', width / 2, height / 2 - 10);
      ctx.font = '22px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.fillText(`Effect: ${activeFilter.label}`, width / 2, height / 2 + 34);
    }
    ctx.restore();

    setFlashing(true);
    setTimeout(() => setFlashing(false), 180);

    const dataUrl = canvas.toDataURL('image/png');
    const newShot: CapturedShot = {
      id: `${Date.now()}`,
      dataUrl,
      filterLabel: activeFilter.label,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setShots((prev) => [newShot, ...prev]);
  };

  const handleShutterClick = () => {
    if (countdown !== null) return;
    setSelectedShot(null);
    setCountdown(3);
  };

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setCountdown(null);
      captureFrame();
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => (c !== null ? c - 1 : null)), 750);
    return () => clearTimeout(timer);
  }, [countdown]);

  const deleteShot = (id: string) => {
    setShots((prev) => prev.filter((s) => s.id !== id));
    if (selectedShot?.id === id) setSelectedShot(null);
  };

  return (
    <div className="flex h-full flex-col bg-zinc-950 text-white">
      {/* Main Viewfinder */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black">
        {selectedShot ? (
          !selectedShot.dataUrl || brokenImages[selectedShot.id] ? (
            <div
              className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${
                selectedShot.gradient || 'from-sky-500 to-indigo-600'
              } p-6 text-center text-white`}
            >
              <Camera className="h-10 w-10 opacity-90" />
              <span className="mt-2 text-sm font-semibold">{selectedShot.filterLabel}</span>
              <span className="mt-1 text-xs opacity-80">
                Add {selectedShot.dataUrl.replace('/', 'public/')}
              </span>
            </div>
          ) : (
            <img
              src={selectedShot.dataUrl}
              alt={selectedShot.filterLabel}
              onError={() =>
                setBrokenImages((prev) => ({ ...prev, [selectedShot.id]: true }))
              }
              className="h-full w-full object-contain"
            />
          )
        ) : cameraState === 'active' ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{
              filter: activeFilter.css,
              transform: mirrored ? 'scaleX(-1)' : 'none',
            }}
            className="h-full w-full object-cover transition-[filter] duration-200"
          />
        ) : (
          <div
            style={{ filter: activeFilter.css }}
            className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-zinc-900 to-black p-6 text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
              {cameraState === 'denied' ? (
                <VideoOff className="h-7 w-7 text-rose-400" />
              ) : (
                <Video className="h-7 w-7 text-sky-400" />
              )}
            </div>
            <h3 className="mt-4 text-sm font-semibold">
              {cameraState === 'denied'
                ? 'Camera access unavailable or denied'
                : 'Connecting to camera...'}
            </h3>
            <p className="mt-1 max-w-xs text-xs text-zinc-400">
              Allow camera permission in your browser to take live snapshots, or click the shutter to capture a styled demo card.
            </p>
            {cameraState === 'denied' && (
              <button
                type="button"
                onClick={startCamera}
                className="mt-4 rounded-xl bg-white/15 px-3.5 py-1.5 text-xs font-medium transition hover:bg-white/25"
              >
                Retry Camera
              </button>
            )}
          </div>
        )}

        {/* Countdown Overlay */}
        {countdown !== null && countdown > 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
            <span className="text-7xl font-bold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
              {countdown}
            </span>
          </div>
        )}

        {/* White Flash Overlay */}
        {flashing && (
          <div className="pointer-events-none absolute inset-0 bg-white opacity-90 transition-opacity" />
        )}

        {/* Effects Drawer */}
        {showEffects && !selectedShot && (
          <div className="absolute right-3 bottom-3 left-3 rounded-2xl border border-white/15 bg-zinc-900/85 p-3 backdrop-blur-xl">
            <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-zinc-300">
              <span>Photo Booth Effects</span>
              <span className="text-zinc-400">Active: {activeFilter.label}</span>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
              {FILTERS.map((preset) => {
                const isSelected = activeFilter.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setActiveFilter(preset)}
                    className={`flex flex-col items-center gap-1 rounded-xl p-1.5 text-[10px] transition ${
                      isSelected
                        ? 'bg-blue-500 text-white ring-2 ring-blue-300'
                        : 'bg-white/10 text-zinc-200 hover:bg-white/20'
                    }`}
                  >
                    <div
                      style={{ filter: preset.css }}
                      className="h-7 w-full rounded-md bg-gradient-to-br from-sky-400 via-fuchsia-500 to-amber-400"
                    />
                    <span className="truncate">{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Selected Shot Action Bar */}
        {selectedShot && (
          <div className="absolute top-3 right-3 flex items-center gap-2">
            <a
              href={selectedShot.dataUrl}
              download={`photobooth-${selectedShot.id}.png`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-medium text-white shadow-md transition hover:bg-blue-500"
            >
              <Download className="h-3.5 w-3.5" />
              Save
            </a>
            <button
              type="button"
              onClick={() => deleteShot(selectedShot.id)}
              className="inline-flex items-center gap-1 rounded-xl bg-rose-600/90 px-2.5 py-1.5 text-xs font-medium text-white shadow-md transition hover:bg-rose-500"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setSelectedShot(null)}
              className="rounded-xl bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-black/80"
            >
              Back to Live
            </button>
          </div>
        )}
      </div>

      {/* Filmstrip (if any shots taken) */}
      {shots.length > 0 && (
        <div className="mac-scroll flex items-center gap-2 overflow-x-auto border-t border-white/10 bg-zinc-900/90 px-3 py-2">
          {shots.map((shot) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setSelectedShot(shot)}
              className={`group relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition ${
                selectedShot?.id === shot.id
                  ? 'border-blue-400 ring-2 ring-blue-400/50'
                  : 'border-white/15 opacity-85 hover:opacity-100'
              }`}
            >
              {!shot.dataUrl || brokenImages[shot.id] ? (
                <div
                  className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${
                    shot.gradient || 'from-sky-500 to-indigo-600'
                  } px-1 text-center text-[9px] font-medium text-white`}
                >
                  {shot.filterLabel}
                </div>
              ) : (
                <img
                  src={shot.dataUrl}
                  alt={shot.filterLabel}
                  onError={() =>
                    setBrokenImages((prev) => ({ ...prev, [shot.id]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              )}
            </button>
          ))}
        </div>
      )}

      {/* Bottom Controls Bar */}
      <div className="flex items-center justify-between border-t border-white/10 bg-zinc-900 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setMirrored((m) => !m)}
          title="Mirror camera"
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
            mirrored
              ? 'bg-white/15 text-white'
              : 'bg-white/5 text-zinc-400 hover:bg-white/10'
          }`}
        >
          <FlipHorizontal2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Mirror</span>
        </button>

        {/* Red Photo Booth Shutter Button */}
        <button
          type="button"
          onClick={handleShutterClick}
          disabled={countdown !== null}
          aria-label="Take Photo"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-600 text-white shadow-lg ring-4 ring-white/20 transition hover:scale-105 hover:bg-rose-500 active:scale-95 disabled:opacity-50"
        >
          <Camera className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setShowEffects((s) => !s)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
            showEffects
              ? 'bg-blue-600 text-white'
              : 'bg-white/10 text-zinc-200 hover:bg-white/20'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Effects</span>
        </button>
      </div>
    </div>
  );
};
