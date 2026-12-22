import { BRAND, IMAGES, RouteKey } from '../data/siteData';

interface AboutPageProps {
  onNavigate: (route: RouteKey) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <p className="text-[11px] tracking-[0.28em] uppercase text-brass">About the Agency</p>
      <h1 className="font-serif text-4xl sm:text-6xl mt-3 leading-tight max-w-4xl">
        Visual storytelling rooted in <em className="italic text-brass">cinematic craft</em> and curiosity.
      </h1>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7 overflow-hidden border hairline">
          <img
            src={IMAGES.aboutFilmmaker}
            alt="Filmmaker adjusting a cinema camera overlooking misty hills at dusk"
            className="w-full h-auto object-cover"
          />
        </div>
        <div className="lg:col-span-5 space-y-6 text-stone text-base leading-relaxed font-light">
          <h2 className="font-serif text-3xl text-ivory">Our Story &amp; Location</h2>
          <p>
            Based in {BRAND.location}, {BRAND.name} is a creative media and production agency dedicated to building thoughtful, high-impact visual experiences for businesses, brands, entrepreneurs, content creators, and organizations.
          </p>
          <p>
            We unite classic cinematography, structured storytelling, and emerging AI documentary production so our clients can tell ambitious stories with clarity and visual sophistication.
          </p>
          <div className="pt-4 border-t hairline text-xs tracking-[0.18em] uppercase text-ivory space-y-2">
            <p><span className="text-brass">Base:</span> {BRAND.location}</p>
            <p><span className="text-brass">Focus:</span> Film, AI Documentaries, Ads &amp; Editing</p>
            <p><span className="text-brass">Availability:</span> Local &amp; Remote Collaborations</p>
          </div>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border hairline">
        <div className="bg-charcoal p-9">
          <p className="text-[11px] tracking-[0.25em] uppercase text-brass">Mission</p>
          <h3 className="font-serif text-2xl text-ivory mt-3 mb-3">Elevate Every Frame</h3>
          <p className="text-sm text-stone leading-relaxed">
            To translate brand identity and meaningful ideas into cinematic visual media that earns attention and builds lasting credibility.
          </p>
        </div>
        <div className="bg-charcoal p-9">
          <p className="text-[11px] tracking-[0.25em] uppercase text-brass">Vision</p>
          <h3 className="font-serif text-2xl text-ivory mt-3 mb-3">Modern Creative Standards</h3>
          <p className="text-sm text-stone leading-relaxed">
            To bridge disciplined filmmaking with responsible AI visual innovation from Islamabad for audiences worldwide.
          </p>
        </div>
        <div className="bg-charcoal p-9">
          <p className="text-[11px] tracking-[0.25em] uppercase text-brass">Values</p>
          <h3 className="font-serif text-2xl text-ivory mt-3 mb-3">Clarity, Craft &amp; Integrity</h3>
          <p className="text-sm text-stone leading-relaxed">
            Intentional storytelling over clutter, honest timelines, transparent communication, and respect for every client&rsquo;s voice.
          </p>
        </div>
      </div>

      <div className="mt-20 border hairline bg-charcoal p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-brass">Founder &amp; Team</p>
          <h3 className="font-serif text-3xl text-ivory mt-2">Ready to introduce your team?</h3>
          <p className="text-sm text-stone mt-2 max-w-xl">
            Add verified team bios and portraits inside <code className="text-brass">src/data/siteData.ts</code> when ready.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-7 py-3.5 bg-brass text-obsidian text-xs font-medium tracking-[0.2em] uppercase hover:bg-brass-light transition-colors shrink-0"
        >
          Work With Us
        </button>
      </div>
    </div>
  );
}
