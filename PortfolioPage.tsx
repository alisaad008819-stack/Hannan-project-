import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO, PORTFOLIO_CATEGORIES, PortfolioItem } from '../data/siteData';

interface PortfolioPageProps {
  onSelectProject: (item: PortfolioItem) => void;
}

export function PortfolioPage({ onSelectProject }: PortfolioPageProps) {
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <div className="max-w-2xl">
          <p className="text-[11px] tracking-[0.28em] uppercase text-brass">Showcase</p>
          <h1 className="font-serif text-4xl sm:text-6xl mt-3 leading-tight">Selected Work &amp; Visual Directions</h1>
          <p className="mt-4 text-sm text-stone leading-relaxed">
            These showcase cards are structured placeholders using art-directed concept frames. Swap in your real video links, client names, and project stills in <code className="text-brass">src/data/siteData.ts</code>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {PORTFOLIO_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`px-4 py-2 text-[11px] tracking-[0.18em] uppercase border transition-colors ${
                filter === category
                  ? 'bg-brass text-obsidian border-brass'
                  : 'hairline text-stone hover:border-brass hover:text-ivory'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {visible.map((item) => (
          <article
            key={item.id}
            onClick={() => onSelectProject(item)}
            className="group cursor-pointer border hairline bg-charcoal overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover img-zoom" />
              <span className="absolute top-3 left-3 text-[10px] tracking-[0.2em] uppercase bg-obsidian/80 border hairline px-2.5 py-1 text-brass">
                {item.category}
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-stone/80 mb-2">{item.label}</p>
                <h3 className="font-serif text-2xl text-ivory group-hover:text-brass transition-colors">{item.title}</h3>
                <p className="text-xs text-stone mt-2 leading-relaxed">{item.scope}</p>
              </div>
              <div className="mt-5 pt-4 border-t hairline flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-brass">
                <span>Inspect Concept</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
