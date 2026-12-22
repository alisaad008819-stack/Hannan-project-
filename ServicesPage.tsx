import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/siteData';

interface ServicesPageProps {
  onInquireService: (service: string) => void;
}

export function ServicesPage({ onInquireService }: ServicesPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div className="max-w-3xl mb-16">
        <p className="text-[11px] tracking-[0.28em] uppercase text-brass">Our Services</p>
        <h1 className="font-serif text-4xl sm:text-6xl mt-3 leading-tight">
          Production built for brands that care how they look.
        </h1>
        <p className="mt-5 text-stone text-base sm:text-lg font-light leading-relaxed">
          Every engagement is scoped to your goals and deliverables. Contact us for a custom production proposal—pricing is quoted per project scope.
        </p>
      </div>

      <div className="space-y-16">
        {SERVICES.map((service, idx) => (
          <div key={service.num} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b hairline pb-16">
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="aspect-[4/3] overflow-hidden border hairline group">
                <img src={service.image} alt={service.title} loading="lazy" className="w-full h-full object-cover img-zoom" />
              </div>
            </div>
            <div className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <p className="text-[11px] tracking-[0.28em] uppercase text-brass">Service {service.num}</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-ivory">{service.title}</h2>
              <p className="text-xs tracking-[0.16em] uppercase text-stone">Ideal for: {service.audience}</p>
              <p className="text-stone text-base leading-relaxed font-light">{service.summary}</p>
              <ul className="space-y-2.5 pt-2">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-ivory/90">
                    <span className="w-1.5 h-1.5 bg-brass shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => onInquireService(service.title)}
                  className="px-7 py-3.5 bg-brass text-obsidian text-xs font-medium tracking-[0.2em] uppercase hover:bg-brass-light transition-colors inline-flex items-center gap-2"
                >
                  Inquire About {service.title.split(' ')[0]}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
