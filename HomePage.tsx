import { lazy, Suspense, useRef } from 'react';
import { ArrowRight, ArrowUpRight, Camera, Clapperboard, Cpu, Eye, Film, Layers, Play, Scissors, Sparkles, Video } from 'lucide-react';
import { ExternalLink } from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { TiltCard } from '../components/TiltCard';
import logoCircle from '../assets/ahp-logo-circle.jpg';
import btsCreative from '../assets/service-creative-content.jpg';
import { IMAGES, PORTFOLIO, PortfolioItem, PROCESS_STEPS, RouteKey, SERVICES, ServiceItem } from '../data/siteData';
import { useScrollStorytelling } from '../hooks/useMotion';

const HeroEmblemScene = lazy(() =>
  import('../components/three/HeroEmblemScene').then((m) => ({ default: m.HeroEmblemScene }))
);
const CinemaLensScene = lazy(() =>
  import('../components/three/CinemaLensScene').then((m) => ({ default: m.CinemaLensScene }))
);

interface HomePageProps {
  onNavigate: (route: RouteKey) => void;
  onInquireService: (service: string) => void;
  onSelectProject: (item: PortfolioItem) => void;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'w-4 h-4 stroke-[1.5]';
  switch (icon) {
    case 'video': return <Video className={cls} />;
    case 'clapperboard': return <Clapperboard className={cls} />;
    case 'sparkles': return <Sparkles className={cls} />;
    case 'film': return <Film className={cls} />;
    case 'camera': return <Camera className={cls} />;
    case 'scissors': return <Scissors className={cls} />;
  }
}

export function HomePage({ onNavigate, onInquireService, onSelectProject }: HomePageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollStorytelling(rootRef);

  return (
    <div ref={rootRef}>
      {/* Hero — Cinematic 3D Experience */}
      <section id="hero-section" className="relative min-h-[90vh] flex items-end overflow-hidden border-b hairline">
        <img
          id="hero-bg-img"
          src={IMAGES.heroSoundstage}
          alt="Cinematic film production soundstage with anamorphic camera dolly and warm tungsten lighting"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-obsidian/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/55 to-obsidian/20" />
        <div className="light-streak" />

        <Suspense fallback={null}>
          <HeroEmblemScene />
        </Suspense>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="hero-anim inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-brass mb-6">
              <span className="w-8 h-px bg-brass" />
              Creative Media &amp; Production Agency &mdash; Islamabad
            </p>
            <h1 className="hero-anim font-serif text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.06] text-ivory tracking-tight">
              Stories crafted with <em className="italic text-brass font-light">cinematic</em> precision and modern intelligence.
            </h1>
            <p className="hero-anim mt-6 text-base sm:text-lg text-stone max-w-xl leading-relaxed font-light">
              A.Hannan.Production partners with brands, entrepreneurs, creators, and organizations to produce films, AI documentaries, advertisements, and refined visual stories.
            </p>
            <div className="hero-anim mt-9 flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="btn-gold px-8 py-4 bg-brass text-obsidian text-xs font-medium tracking-[0.22em] uppercase hover:bg-brass-light transition-colors inline-flex items-center justify-center gap-2.5"
              >
                Request a Consultation
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="px-8 py-4 border hairline bg-obsidian/40 backdrop-blur-sm text-ivory text-xs font-medium tracking-[0.22em] uppercase hover:border-brass hover:text-brass transition-colors inline-flex items-center justify-center gap-2.5"
              >
                <Play className="w-3.5 h-3.5" />
                Explore Showcase
              </button>
            </div>
          </div>

          <div className="hero-anim mt-14 pt-6 border-t hairline flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-[0.2em] uppercase text-stone">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brass" />
              I-14, Islamabad, Pakistan
            </span>
            <div className="flex flex-wrap gap-6">
              <span>Filmmaking</span>
              <span>AI Documentaries</span>
              <span>Advertisements</span>
              <span>Post-Production</span>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Intro + Interactive 3D Cinema Camera Lens */}
      <section className="py-20 sm:py-28 border-b hairline bg-charcoal grain-overlay relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6 gs-reveal">
            <p className="text-[11px] tracking-[0.28em] uppercase text-brass">The Studio &bull; Interactive Optics</p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-tight">
              Where traditional cinema meets next-generation storytelling.
            </h2>
            <p className="text-stone text-base sm:text-lg leading-relaxed font-light">
              Built in Islamabad for ambitious brands and storytellers, A.Hannan.Production blends director-led filmmaking with AI-enhanced documentary workflows and meticulous editorial craft. Every frame is shaped to hold attention, earn trust, and elevate how your audience perceives your work.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-xs tracking-[0.22em] uppercase text-brass hover:text-brass-light inline-flex items-center gap-2 transition-colors"
              >
                More About the Agency
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-[10px] tracking-[0.24em] uppercase text-stone/70 border hairline px-3 py-1">
                Real-Time 3D &bull; Move Pointer
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 gs-reveal">
            <Suspense fallback={<div className="h-[360px] sm:h-[420px] border hairline bg-obsidian/90" />}>
              <CinemaLensScene />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Core Services with 3D Tilt Cards */}
      <section className="py-20 sm:py-28 border-b hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 gs-reveal">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-brass">Capabilities</p>
              <h2 className="font-serif text-3xl sm:text-5xl mt-3 leading-tight">Core Production Disciplines</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="text-xs tracking-[0.22em] uppercase text-stone hover:text-brass inline-flex items-center gap-2 transition-colors self-start md:self-auto"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <TiltCard key={service.num} className="border hairline bg-charcoal/85 p-8 sm:p-10 group flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] tracking-[0.25em] text-brass/80 font-mono">{service.num}</span>
                    <span className="w-9 h-9 border hairline-brass/60 flex items-center justify-center text-brass bg-obsidian/60">
                      <ServiceIcon icon={service.icon} />
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-ivory mt-7 mb-3 group-hover:text-brass transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-stone leading-relaxed mb-6">{service.summary}</p>
                </div>
                <div className="pt-4 border-t hairline">
                  <button
                    type="button"
                    onClick={() => onInquireService(service.title)}
                    className="text-[11px] tracking-[0.2em] uppercase text-brass hover:text-brass-light inline-flex items-center gap-2"
                  >
                    Inquire <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Showcase */}
      <section className="py-20 sm:py-28 border-b hairline bg-charcoal">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 gs-reveal">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-brass">Selected Directions</p>
              <h2 className="font-serif text-3xl sm:text-5xl mt-3 leading-tight">Featured Showcase</h2>
              <p className="text-xs text-stone mt-2">
                Representative visual concepts ready to be replaced with your published client films and reels.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="text-xs tracking-[0.22em] uppercase text-brass hover:text-brass-light inline-flex items-center gap-2"
            >
              Open Full Portfolio
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PORTFOLIO.slice(0, 4).map((item) => (
              <TiltCard
                key={item.id}
                onClick={() => onSelectProject(item)}
                className="group cursor-pointer border hairline bg-obsidian overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover img-zoom" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 text-[10px] tracking-[0.22em] uppercase bg-obsidian/75 backdrop-blur-sm border hairline px-3 py-1 text-brass">
                    {item.category}
                  </span>
                </div>
                <div className="p-6 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl text-ivory group-hover:text-brass transition-colors">{item.title}</h3>
                    <p className="text-xs text-stone mt-1 tracking-wide">{item.scope}</p>
                  </div>
                  <span className="w-10 h-10 border hairline flex items-center justify-center text-stone group-hover:text-obsidian group-hover:bg-brass group-hover:border-brass transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us & Process */}
      <section className="py-20 sm:py-28 border-b hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5 gs-reveal">
            <p className="text-[11px] tracking-[0.28em] uppercase text-brass">Why A.Hannan.Production</p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 leading-tight">Crafted with discipline, guided by story.</h2>
            <p className="text-stone mt-5 text-sm sm:text-base leading-relaxed font-light">
              We focus on lasting visual quality rather than rushed templates. Every project receives dedicated creative direction and a structured workflow built for clarity and on-time delivery.
            </p>
            <div className="mt-8 space-y-5">
              <div className="flex gap-4 items-start border-b hairline pb-5">
                <Eye className="w-5 h-5 text-brass mt-0.5 shrink-0 stroke-[1.5]" />
                <div>
                  <h4 className="text-sm uppercase tracking-[0.14em] text-ivory font-medium">Art-Directed Visual Language</h4>
                  <p className="text-sm text-stone mt-1">Cohesive lighting, framing, color palette, and pacing aligned to your brand identity.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start border-b hairline pb-5">
                <Cpu className="w-5 h-5 text-brass mt-0.5 shrink-0 stroke-[1.5]" />
                <div>
                  <h4 className="text-sm uppercase tracking-[0.14em] text-ivory font-medium">AI + Cinema Hybrid Workflow</h4>
                  <p className="text-sm text-stone mt-1">Combining real-world production sensibility with modern AI documentary tools where they elevate the narrative.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Layers className="w-5 h-5 text-brass mt-0.5 shrink-0 stroke-[1.5]" />
                <div>
                  <h4 className="text-sm uppercase tracking-[0.14em] text-ivory font-medium">Multi-Platform Delivery</h4>
                  <p className="text-sm text-stone mt-1">Mastered exports ready for widescreen cinema, YouTube, web heroes, and vertical social channels.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8 gs-reveal">
            <p className="text-[11px] tracking-[0.28em] uppercase text-brass mb-6">Production Process</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PROCESS_STEPS.map((step) => (
                <TiltCard key={step.num} className="border hairline bg-charcoal p-7">
                  <span className="font-serif text-3xl text-brass/80">{step.num}</span>
                  <h3 className="text-sm uppercase tracking-[0.16em] text-ivory mt-4 font-medium">{step.title}</h3>
                  <p className="text-sm text-stone mt-2 leading-relaxed">{step.desc}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Behind The Scenes & Color Grade Comparison */}
      <section className="py-20 sm:py-28 border-b hairline bg-charcoal gs-reveal">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-brass">Behind The Scenes</p>
              <h2 className="font-serif text-3xl sm:text-5xl mt-3 leading-tight">Inside the Production Floor</h2>
            </div>
            <span className="text-[10px] tracking-[0.24em] uppercase text-brass border hairline-brass px-3 py-1.5 self-start md:self-auto">
              Drag Slider Below
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            <TiltCard className="border hairline bg-obsidian overflow-hidden group">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={IMAGES.heroSoundstage} alt="Cinema dolly camera setup" loading="lazy" className="w-full h-full object-cover img-zoom" />
              </div>
              <div className="p-5">
                <p className="text-[10px] tracking-[0.22em] uppercase text-brass">Equipment &amp; Rig</p>
                <p className="font-serif text-xl text-ivory mt-1">Soundstage &amp; Dolly Setup</p>
              </div>
            </TiltCard>
            <TiltCard className="border hairline bg-obsidian overflow-hidden group">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={btsCreative} alt="Natural-light studio setup" loading="lazy" className="w-full h-full object-cover img-zoom" />
              </div>
              <div className="p-5">
                <p className="text-[10px] tracking-[0.22em] uppercase text-brass">Environment</p>
                <p className="font-serif text-xl text-ivory mt-1">Natural-Light Creative Set</p>
              </div>
            </TiltCard>
            <TiltCard className="border hairline bg-obsidian overflow-hidden group">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={IMAGES.aboutFilmmaker} alt="Blue-hour location filming" loading="lazy" className="w-full h-full object-cover img-zoom" />
              </div>
              <div className="p-5">
                <p className="text-[10px] tracking-[0.22em] uppercase text-brass">Field Craft</p>
                <p className="font-serif text-xl text-ivory mt-1">Blue-Hour Location Shoot</p>
              </div>
            </TiltCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-10 border-t hairline">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-[11px] tracking-[0.28em] uppercase text-brass">Post-Production Preview</p>
              <h3 className="font-serif text-3xl text-ivory leading-tight">Log Footage vs. Final Cinema Grade</h3>
              <p className="text-sm text-stone leading-relaxed font-light">
                Slide across the frame to preview how flat RAW/Log imagery transforms into rich, filmic contrast and warm amber tone.
              </p>
            </div>
            <div className="lg:col-span-8">
              <BeforeAfterSlider />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Showreel Circle */}
      <section className="py-20 sm:py-28 border-b hairline bg-obsidian gs-reveal">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11px] tracking-[0.28em] uppercase text-brass">Showreel &amp; Videos</p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-tight">
              We Create. <em className="italic text-brass font-light">You Inspire.</em>
            </h2>
            <p className="text-stone text-base font-light leading-relaxed">
              Watch our featured production showcase and reel collection.
            </p>
            <a
              href="https://share.gemini.google/FMBRcVPxO2xH"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-7 py-3.5 bg-brass text-obsidian text-xs font-medium tracking-[0.2em] uppercase hover:bg-brass-light transition-colors inline-flex items-center gap-2"
            >
              Open Shared Video Reel
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <div className="lg:col-span-7 flex justify-center">
            <a
              href="https://share.gemini.google/FMBRcVPxO2xH"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-72 h-72 sm:w-96 sm:h-96 rounded-full flex items-center justify-center border border-brass/35 p-4 transition-all duration-700 hover:border-brass hover:shadow-[0_0_60px_rgba(200,169,126,0.28)]"
            >
              <span className="absolute inset-0 rounded-full border border-dashed border-brass/30 emblem-fallback pointer-events-none" />
              <div className="w-full h-full rounded-full overflow-hidden relative bg-obsidian border hairline">
                <img src={logoCircle} alt="A.Hannan.Production Official Circular Emblem" className="w-full h-full object-cover img-zoom" />
                <div className="absolute inset-0 bg-obsidian/35 group-hover:bg-obsidian/15 transition-colors flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-obsidian/80 border border-brass flex items-center justify-center text-brass group-hover:bg-brass group-hover:text-obsidian transition-all duration-300">
                    <Play className="w-6 h-6 ml-0.5" />
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32 relative overflow-hidden gs-reveal">
        <div className="light-streak" style={{ animationDuration: '14s' }} />
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center relative z-10">
          <p className="text-[11px] tracking-[0.3em] uppercase text-brass">Start Your Next Film</p>
          <h2 className="font-serif text-4xl sm:text-6xl mt-4 leading-tight text-ivory">
            Have a story worth telling? Let&rsquo;s bring it to the screen.
          </h2>
          <p className="mt-6 text-stone max-w-xl mx-auto text-base font-light leading-relaxed">
            Share your project vision, timeline, and goals. We respond with a tailored creative approach and production plan.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="btn-gold px-9 py-4 bg-brass text-obsidian text-xs font-medium tracking-[0.22em] uppercase hover:bg-brass-light transition-colors inline-flex items-center justify-center gap-2"
            >
              Discuss a Project
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="px-9 py-4 border hairline text-ivory text-xs font-medium tracking-[0.22em] uppercase hover:border-brass hover:text-brass transition-colors"
            >
              Explore Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
