import { useCallback, useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';

interface IntroScreenProps {
  onEntered?: () => void;
}

const SESSION_KEY = 'ahp_intro_seen_v1';

export function IntroScreen({ onEntered }: IntroScreenProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(20);

  const handleEnter = useCallback(() => {
    if (exiting || !visible) return;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage restrictions
    }
    setExiting(true);
    window.setTimeout(() => {
      setVisible(false);
      onEntered?.();
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 40 : 850);
  }, [exiting, visible, onEntered]);

  // Track ONLY eager images + document readyState + fonts (ignores offscreen loading="lazy" images!)
  useEffect(() => {
    if (!visible) return;
    let done = false;

    const updateProgress = () => {
      if (done) return;
      if (document.readyState === 'complete') {
        done = true;
        setProgress(100);
        return;
      }
      const eagerImgs = Array.from(document.images).filter((im) => im.getAttribute('loading') !== 'lazy');
      const total = eagerImgs.length;
      const loaded = eagerImgs.filter((im) => im.complete).length;
      const imgPct = total > 0 ? (loaded / total) * 100 : 85;
      const docFloor = document.readyState === 'interactive' ? 70 : 35;
      setProgress(Math.round(Math.min(100, Math.max(docFloor, imgPct))));
    };

    updateProgress();
    const eagerImgs = Array.from(document.images).filter((im) => im.getAttribute('loading') !== 'lazy');
    eagerImgs.forEach((im) => {
      if (!im.complete) {
        im.addEventListener('load', updateProgress, { once: true });
        im.addEventListener('error', updateProgress, { once: true });
      }
    });

    const onLoad = () => {
      done = true;
      setProgress(100);
    };
    document.addEventListener('readystatechange', updateProgress);
    window.addEventListener('load', onLoad, { once: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (document.readyState !== 'loading') {
          done = true;
          setProgress(100);
        }
      });
    }

    // Safety fallback so slow third-party resources never trap the bar mid-way
    const fallbackTimer = window.setTimeout(() => {
      done = true;
      setProgress(100);
    }, 1800);

    return () => {
      window.clearTimeout(fallbackTimer);
      document.removeEventListener('readystatechange', updateProgress);
      window.removeEventListener('load', onLoad);
    };
  }, [visible]);

  // Keyboard Enter & Escape + scroll lock while intro is open
  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, handleEnter]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="A.Hannan.Production Studio Intro"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center px-8 overflow-hidden transition-all duration-700 ease-out ${
        exiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        background: 'radial-gradient(circle at 50% 42%, #11100d 0%, #050506 58%, #000000 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[48vw] h-[48vw] max-w-[560px] max-h-[560px] rounded-full blur-2xl"
        style={{
          background: 'radial-gradient(circle, rgba(200,169,126,0.13) 0%, transparent 68%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div
          className="font-serif font-medium leading-none tracking-[0.28em] pl-[0.28em] select-none"
          style={{
            fontSize: 'clamp(3.4rem, 11vw, 7.5rem)',
            background:
              'linear-gradient(115deg, #7d623e 0%, #c8a97e 28%, #f3e4c8 50%, #c8a97e 72%, #7d623e 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            filter: 'drop-shadow(0 0 28px rgba(200,169,126,0.28))',
          }}
        >
          A . H . P
        </div>

        <p className="mt-5 text-[11px] sm:text-xs tracking-[0.44em] pl-[0.44em] uppercase text-ivory/75">
          A.HANNAN.PRODUCTION
        </p>

        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="mt-9 w-[min(260px,68vw)] h-px bg-ivory/15 relative overflow-hidden"
        >
          <div
            className="absolute inset-y-0 left-0 transition-all duration-500 ease-out"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #8a6c44, #d8be96, #f8ecd4)',
              boxShadow: '0 0 12px rgba(216,190,150,0.75)',
            }}
          />
        </div>

        <div className="mt-12 flex flex-col items-center gap-3.5">
          <button
            type="button"
            onClick={handleEnter}
            className="text-[11px] tracking-[0.34em] pl-[0.34em] uppercase text-brass hover:text-ivory transition-colors"
          >
            Enter Studio
          </button>
          <button
            type="button"
            onClick={handleEnter}
            aria-label="Enter Studio"
            className="w-12 h-12 rounded-full border border-brass/50 bg-obsidian/60 text-brass flex items-center justify-center hover:bg-brass hover:text-obsidian hover:shadow-[0_0_30px_rgba(200,169,126,0.45)] transition-all duration-300 animate-bounce motion-reduce:animate-none"
          >
            <ArrowDown className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </div>
  );
}
