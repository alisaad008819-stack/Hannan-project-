import heroSoundstage from '../assets/hero-soundstage.jpg';
import serviceAiDoc from '../assets/service-ai-documentary.jpg';
import serviceAd from '../assets/service-commercial-ad.jpg';
import servicePost from '../assets/service-post-production.jpg';
import serviceCreative from '../assets/service-creative-content.jpg';
import aboutFilmmaker from '../assets/about-filmmaker.jpg';

export type RouteKey = 'home' | 'about' | 'services' | 'portfolio' | 'contact';

export const BRAND = {
  name: 'A.Hannan.Production',
  tagline: 'Creative Media & Production Agency',
  location: 'I-14, Islamabad, Pakistan',
  mapsUrl: 'https://maps.google.com/?q=I-14,+Islamabad,+Pakistan',
  // Replace placeholders with verified contact details before publishing
  email: '[Your Business Email]',
  emailHref: '',
  phone: '[Your Phone Number]',
  phoneHref: '',
  whatsapp: '[Your WhatsApp Number]',
  whatsappHref: '',
  hours: '[Your Business Hours]',
  socials: {
    instagram: '',
    youtube: '',
    linkedin: '',
  },
};

export interface ServiceItem {
  num: string;
  title: string;
  image: string;
  audience: string;
  summary: string;
  deliverables: string[];
  icon: 'video' | 'clapperboard' | 'sparkles' | 'film' | 'camera' | 'scissors';
}

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'Video Production',
    image: heroSoundstage,
    audience: 'Businesses, Organizations & Institutions',
    summary:
      'Structured, end-to-end video production designed to present your brand with clarity and authority—from corporate profile films and executive interviews to event coverage.',
    deliverables: [
      'Creative treatment & shot list',
      'On-location cinematography & audio',
      'Multi-format web & broadcast masters',
    ],
    icon: 'video',
  },
  {
    num: '02',
    title: 'Cinematic Filmmaking',
    image: aboutFilmmaker,
    audience: 'Brands, Filmmakers & Story-Driven Campaigns',
    summary:
      'Atmospheric, director-led filmmaking built around composition, natural and sculpted lighting, and narrative rhythm that lingers long after the credits.',
    deliverables: [
      'Director’s treatment & visual lookbook',
      'Cinema camera direction',
      'Bespoke soundscape & theatrical color grade',
    ],
    icon: 'clapperboard',
  },
  {
    num: '03',
    title: 'AI Documentaries',
    image: serviceAiDoc,
    audience: 'Media Channels, Creators & Educational Organizations',
    summary:
      'Research-driven documentary storytelling combining narrative scripting with carefully art-directed AI visuals to visualize history, science, ideas, and future concepts.',
    deliverables: [
      'Research, script & narrative arc',
      'Art-directed AI visual sequences',
      'Dynamic pacing, captions & sound design',
    ],
    icon: 'sparkles',
  },
  {
    num: '04',
    title: 'Commercial Advertisements',
    image: serviceAd,
    audience: 'E-Commerce, Luxury Brands & Launches',
    summary:
      'High-impact commercial films and product showcases crafted to stop the scroll, reinforce premium positioning, and support campaign performance.',
    deliverables: [
      'Ad concepting & hook variations',
      'Studio product & lifestyle cinematography',
      'Horizontal & vertical cutdowns for paid ads',
    ],
    icon: 'film',
  },
  {
    num: '05',
    title: 'Creative Content',
    image: serviceCreative,
    audience: 'Entrepreneurs, Personal Brands & Creators',
    summary:
      'Consistent, visually cohesive short-form and editorial content systems that elevate your digital presence without looking generic or templated.',
    deliverables: [
      'Campaign direction & content batching',
      'Editorial reels & brand vignettes',
      'Platform-tailored aspect ratios',
    ],
    icon: 'camera',
  },
  {
    num: '06',
    title: 'Video Editing & Post-Production',
    image: servicePost,
    audience: 'Agencies, Creators & Production Teams',
    summary:
      'Refined editorial finishing for raw footage—combining story-first pacing, filmic color grading, clean motion typography, and immersive audio mixing.',
    deliverables: [
      'Offline & online editorial assembly',
      'Calibrated cinema color grading',
      'Audio cleanup, mixing & subtitles',
    ],
    icon: 'scissors',
  },
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  label: string;
  image: string;
  brief: string;
  scope: string;
  serviceMatch: string;
  videoUrl?: string;
}

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'concept-soundstage',
    title: 'Brand Manifesto Film',
    category: 'Filmmaking',
    label: 'Concept Showcase Slot',
    image: heroSoundstage,
    brief:
      'Representative direction for a flagship corporate or luxury brand anthem filmed with controlled tungsten lighting and dolly movement.',
    scope: 'Concept, Cinematography, Color Grading',
    serviceMatch: 'Cinematic Filmmaking',
  },
  {
    id: 'concept-ai-doc',
    title: 'Synthetic Horizons',
    category: 'AI Documentaries',
    label: 'Concept Showcase Slot',
    image: serviceAiDoc,
    brief:
      'Representative direction for a long-form AI-visualized documentary blending architectural framing, light motifs, and structured narration.',
    scope: 'Script Direction, AI Visual Production, Editorial',
    serviceMatch: 'AI Documentaries',
  },
  {
    id: 'concept-commercial',
    title: 'Nocturne Product Spot',
    category: 'Advertisements',
    label: 'Concept Showcase Slot',
    image: serviceAd,
    brief:
      'Representative tabletop commercial aesthetic designed for fragrance, watch, skincare, or luxury consumer product launches.',
    scope: 'Creative Direction, Studio Lighting, Ad Cutdowns',
    serviceMatch: 'Commercial Advertisements',
  },
  {
    id: 'concept-creative',
    title: 'Atelier Lookbook Series',
    category: 'Creative Content',
    label: 'Concept Showcase Slot',
    image: serviceCreative,
    brief:
      'Representative natural-light editorial series tailored for founders, fashion labels, and modern creative brands.',
    scope: 'Visual Direction, Gimbal Production, Reels',
    serviceMatch: 'Creative Content',
  },
  {
    id: 'concept-post',
    title: 'Desert Dusk Color Suite',
    category: 'Post-Production',
    label: 'Concept Showcase Slot',
    image: servicePost,
    brief:
      'Representative finishing workflow showing warm-versus-cool cinema color balancing, sound layering, and multi-format delivery.',
    scope: 'Editing, Color Grading, Sound Design',
    serviceMatch: 'Video Editing & Post-Production',
  },
  {
    id: 'concept-location',
    title: 'Margalla Horizon Feature',
    category: 'Filmmaking',
    label: 'Concept Showcase Slot',
    image: aboutFilmmaker,
    brief:
      'Representative blue-hour location storytelling concept inspired by the hills surrounding Islamabad.',
    scope: 'Location Scouting, Direction, Cinematography',
    serviceMatch: 'Cinematic Filmmaking',
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Filmmaking',
  'AI Documentaries',
  'Advertisements',
  'Creative Content',
  'Post-Production',
];

export const PROCESS_STEPS = [
  { num: '01', title: 'Discover', desc: 'Understanding the client’s vision, audience, objectives, and storytelling direction.' },
  { num: '02', title: 'Concept', desc: 'Developing creative ideas, visual lookbooks, scripting, and production direction.' },
  { num: '03', title: 'Production', desc: 'Creating cinematic visual content on location, in studio, and with AI documentary craft.' },
  { num: '04', title: 'Post-Production', desc: 'Editing, color grading, sound design, motion titles, and structured client refinement.' },
  { num: '05', title: 'Delivery', desc: 'Delivering the final mastered project optimized for widescreen, web, and social platforms.' },
];

export const IMAGES = {
  heroSoundstage,
  aboutFilmmaker,
};
