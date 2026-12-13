import React, { useState } from 'react';
import { X } from 'lucide-react';
import { PORTFOLIO_CONFIG, type GalleryPhoto } from '../../data/portfolio';

export const PhotosApp: React.FC = () => {
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);
  const photos = PORTFOLIO_CONFIG.photos;

  return (
    <div className="relative flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-black/8 bg-black/[0.03] px-5 py-3 dark:border-white/10 dark:bg-white/[0.02]">
        <div>
          <h2 className="text-sm font-semibold tracking-tight">Photos</h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {photos.length} photos · Click any photo to enlarge
          </p>
        </div>
      </div>

      <div className="mac-scroll flex-1 overflow-auto p-5">
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelected(photo)}
              className="group overflow-hidden rounded-2xl border border-black/8 bg-white/50 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10 dark:bg-white/5"
            >
              <div className="aspect-square w-full overflow-hidden">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="absolute inset-0 z-20 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-full max-w-2xl overflow-hidden rounded-2xl bg-black shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/85"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={selected.imageUrl}
              alt={selected.title}
              className="max-h-[420px] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
