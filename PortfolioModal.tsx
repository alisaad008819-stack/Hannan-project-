import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, Minimize2, X } from 'lucide-react';
import { PortfolioItem } from '../data/siteData';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onInquire: (service: string) => void;
}

export function PortfolioModal({ item, onClose, onInquire }: PortfolioModalProps) {
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    if (!item) return;
    setFullscreen(false);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/92 backdrop-blur-md ${fullscreen ? 'p-0' : 'p-4 sm:p-6'}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative bg-charcoal overflow-y-auto transition-all duration-300 ${
          fullscreen ? 'w-screen h-screen max-w-none max-h-none border-none' : 'w-full max-w-4xl max-h-[90vh] border hairline'
        }`}
      >
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFullscreen((prev) => !prev)}
            aria-label={fullscreen ? 'Exit full-screen view' : 'Enter full-screen view'}
            className="w-10 h-10 bg-obsidian/80 border hairline text-ivory hover:text-brass hover:border-brass flex items-center justify-center transition-colors"
          >
            {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 bg-obsidian/80 border hairline text-ivory hover:text-brass hover:border-brass flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className={`${fullscreen ? 'h-[62vh]' : 'aspect-[16/9]'} overflow-hidden bg-obsidian relative`}>
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
        </div>

        <div className="p-7 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] tracking-[0.24em] uppercase text-brass">{item.category}</span>
            <span className="text-[11px] tracking-[0.2em] uppercase text-stone border hairline px-3 py-1">{item.label}</span>
          </div>
          <h3 className="font-serif text-3xl sm:text-4xl text-ivory">{item.title}</h3>
          <p className="text-stone text-base leading-relaxed font-light">{item.brief}</p>
          <p className="text-xs tracking-[0.18em] uppercase text-ivory/90 pt-2">
            <span className="text-brass">Scope:</span> {item.scope}
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(item.serviceMatch);
              }}
              className="btn-gold px-7 py-3.5 bg-brass text-obsidian text-xs font-medium tracking-[0.2em] uppercase hover:bg-brass-light transition-colors inline-flex items-center gap-2"
            >
              Start a Similar Project
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-7 py-3.5 border hairline text-ivory text-xs tracking-[0.2em] uppercase hover:border-brass transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
