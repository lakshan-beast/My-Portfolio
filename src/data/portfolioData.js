import dreamTrackerImg from '../assets/Dream-Tracker.webp';
import educaImg from '../assets/educa.webp';
import infoLankaImg from '../assets/Info.Lanka.webp';
import unseenTaproImg from '../assets/Unseen-Tapro.webp';
import zestaraImg from '../assets/Zestara.webp';

export const OWNER_INFO = {
  brand: 'LAKSHAN.',
  fullName: 'Lakshan Sandeepa',
  studioName: 'Syncxel Studio',
  role: 'Frontend Engineer & UI Architect',
  location: 'Kandy, Sri Lanka',
  availability: 'AVAILABLE FOR PROJECTS & STUDIO BUILDS',
  email: 'lakshansandeepa0305@gmail.com', // Replace with your preferred public email
  whatsappNumber: '94707046840', // Replace with your WhatsApp number (947XXXXXXXX)
  github: 'https://github.com/lakshan-beast',
  portfolioUrl: 'https://lakshan-sandeepa-dev.vercel.app',
  syncxelUrl: 'https://syncxel.vercel.app',
};

export const PROJECTS = [
  {
    id: '01',
    title: 'Syncxel Studio',
    group: 'SYNCXEL',
    category: 'UI Component Library & Digital Store',
    stack: 'React · Tailwind v4 · Framer Motion · Lemon Squeezy',
    year: '2026',
    image: null, // Uses editorial typographic plate
    codeTag: 'SYNCXEL.STUDIO // v4.0',
    plateHeadline: 'MODULAR REACT & MOTION SYSTEMS',
    plateSub: 'Free Components · Paid UI Packs · Commercial Templates',
    summary:
      'Independent digital design studio and component hub offering copy-paste React primitives, commercial UI packs, website templates, and bespoke frontend engineering.',
    demoUrl: 'https://syncxel.vercel.app',
    repoUrl: 'https://github.com/lakshan-beast',
    caseStudy: {
      problem:
        'Frontend developers and indie founders waste weeks rebuilding high-craft motion components, responsive layouts, and polished storefronts from scratch.',
      architecture:
        'Built a modular preview sandbox in React and Tailwind CSS v4 with isolated component sandboxes, instant JSX/TSX code extraction, and Lemon Squeezy lifetime-license checkout integration.',
      challenge:
        'Rendering dozens of live Framer Motion micro-interactions on a single catalog route without frame drops—solved via viewport-triggered lazy mounting and GPU-composited transforms.',
      lighthouse: { performance: 99, accessibility: 100, bestPractices: 100, seo: 100 },
    },
  },
  {
    id: '02',
    title: 'Unseen Tapro',
    group: 'PLATFORM',
    category: 'Sri Lanka Travel Discovery Platform',
    stack: 'React · TypeScript · Tailwind CSS · Firebase',
    year: '2026',
    image: unseenTaproImg,
    codeTag: '07.2955° N, 80.6356° E',
    plateHeadline: 'UNSEEN TAPRO ARCHIVE',
    plateSub: 'Verified Field Guides · Community Submissions',
    summary:
      'Travel discovery platform uncovering lesser-known Sri Lankan natural landmarks like Duwili Ella and Peacock Hill with user-submitted guides and admin moderation.',
    demoUrl: 'https://unseen-tapro.vercel.app',
    repoUrl: 'https://github.com/lakshan-beast/Unseen-Tapro',
    caseStudy: {
      problem:
        'Hidden waterfalls, viewpoints, and heritage routes across Sri Lanka lack structured trail metadata, safety context, and verified directions.',
      architecture:
        'Engineered a strongly-typed React + TypeScript frontend backed by Firebase Firestore and Firebase Auth, separating public explorer views from a role-guarded admin approval queue.',
      challenge:
        'Preventing unverified or duplicate user submissions from polluting the live map—implemented a two-stage moderation pipeline with image compression and metadata validation prior to publish.',
      lighthouse: { performance: 97, accessibility: 98, bestPractices: 100, seo: 98 },
    },
  },
  {
    id: '03',
    title: 'Zestara & Vesper Atelier',
    group: 'CLIENT',
    category: 'Luxury Fragrance & Lifestyle Storefront',
    stack: 'React · Supabase · Tailwind CSS · WhatsApp API',
    year: '2026',
    image: zestaraImg,
    codeTag: 'EDITORIAL E-COMMERCE',
    plateHeadline: 'ZESTARA // VESPER',
    plateSub: 'Olfactory Catalog · Direct Checkout',
    summary:
      'Editorial e-commerce identity and Supabase-backed product catalog crafted for high-conversion mobile browsing and frictionless direct order fulfillment.',
    demoUrl: 'https://vesperperfume.com',
    repoUrl: 'https://github.com/lakshan-beast',
    caseStudy: {
      problem:
        'Boutique fragrance and lifestyle brands in Sri Lanka suffer from generic templates that fail to convey sensory luxury or streamline mobile checkout.',
      architecture:
        'Designed a minimal editorial storefront powered by Supabase PostgreSQL for real-time stock and variant filtering, paired with persistent cart context and structured WhatsApp order payloads.',
      challenge:
        'Balancing large editorial imagery with rapid mobile load times on 4G networks—resolved using WebP responsive srcset delivery and skeleton-free instant state transitions.',
      lighthouse: { performance: 98, accessibility: 100, bestPractices: 100, seo: 99 },
    },
  },
  {
    id: '04',
    title: 'Dream Track',
    group: 'PLATFORM',
    category: 'Gamified Academic Management System',
    stack: 'React · Firebase · Recharts · Tailwind CSS',
    year: '2025',
    image: dreamTrackerImg,
    codeTag: 'ANALYTICS // EDTECH',
    plateHeadline: 'DREAM TRACK OS',
    plateSub: 'Focus Timers · Past Paper Telemetry',
    summary:
      'Academic productivity platform pairing deep-work focus timers with interactive Recharts past-paper score analytics for A/L and O/L students.',
    demoUrl: 'https://dream-track.vercel.app',
    repoUrl: 'https://github.com/lakshan-beast',
    caseStudy: {
      problem:
        'Students preparing for competitive exams struggle to visualize subject-wise score trends across timed past papers and maintain daily study consistency.',
      architecture:
        'Built real-time session timers synced with Firestore user profiles and custom Recharts trend visualizations tracking accuracy, time-per-paper, and streak milestones.',
      challenge:
        'Keeping countdown timers accurate even when browser tabs become inactive—engineered timestamp-delta calculations against Date.now() rather than relying on interval ticks.',
      lighthouse: { performance: 96, accessibility: 98, bestPractices: 100, seo: 96 },
    },
  },
  {
    id: '05',
    title: 'JFT Reading CBT',
    group: 'CLIENT',
    category: 'Linear Exam Simulation Web App',
    stack: 'React · Vite · Tailwind CSS · LocalStorage',
    year: '2026',
    image: null,
    codeTag: 'CBT ENGINE // JAPAN FOUNDATION',
    plateHeadline: 'JFT READING SIMULATOR',
    plateSub: 'Strict Linear Navigation · Score Certificate',
    summary:
      'Commissioned Japan Foundation Test reading comprehension simulator replicating real CBT exam constraints, countdown logic, and printable score certificates.',
    demoUrl: 'https://jft-reading.vercel.app',
    repoUrl: 'https://github.com/lakshan-beast',
    caseStudy: {
      problem:
        'Japanese language students needed an authentic computer-based testing environment that enforced real JFT linear section rules before sitting for the official exam.',
      architecture:
        'Architected a deterministic state machine in React managing section locks, timed auto-submission, localStorage attempt history, and print-CSS formatted score certificates.',
      challenge:
        'Enforcing strict linear forward-only navigation without accidental browser back-button state corruption—handled via custom history guards and atomic attempt snapshots.',
      lighthouse: { performance: 100, accessibility: 100, bestPractices: 100, seo: 98 },
    },
  },
  {
    id: '06',
    title: 'CNS Fashion Storefront',
    group: 'CLIENT',
    category: 'Boutique Apparel E-Commerce',
    stack: 'React · Vite · Tailwind CSS · Framer Motion',
    year: '2026',
    image: null,
    codeTag: 'RETAIL // SWATCH ENGINE',
    plateHeadline: 'CNS FASHION BOUTIQUE',
    plateSub: 'Multi-Color Swatches · Size-Level Stock',
    summary:
      'Modern women’s fashion storefront featuring interactive multi-color product swatches, live size-level inventory tracking, and seasonal editorial hero campaigns.',
    demoUrl: '#work',
    repoUrl: 'https://github.com/lakshan-beast',
    caseStudy: {
      problem:
        'Apparel shoppers frequently abandon carts when color variants and size availability are buried inside static dropdown menus.',
      architecture:
        'Developed a reactive variant matrix linking color swatches directly to size-level stock counts and synchronized lookbook gallery previews.',
      challenge:
        'Preventing out-of-stock size selections when switching color swatches mid-browsing—built an automatic fallback resolver that selects the nearest available size cleanly.',
      lighthouse: { performance: 98, accessibility: 99, bestPractices: 100, seo: 97 },
    },
  },
  {
    id: '07',
    title: 'Educa Resource Hub',
    group: 'PLATFORM',
    category: 'Academic Study Material Portal',
    stack: 'React · SASS · Firebase',
    year: '2025',
    image: educaImg,
    codeTag: 'OPEN STUDY ARCHIVE',
    plateHeadline: 'EDUCA PORTAL',
    plateSub: 'Categorized Notes · Past Papers',
    summary:
      'Structured educational resource hub providing students with fast, organized access to downloadable revision guides and past exam papers.',
    demoUrl: '#work',
    repoUrl: 'https://github.com/lakshan-beast',
    caseStudy: {
      problem:
        'Study PDFs and revision notes shared across social messaging groups quickly become unsearchable and disorganized for students.',
      architecture:
        'Created a clean subject-and-grade taxonomy backed by Firebase Storage and Firestore metadata indexing for instant filtering and direct downloads.',
      challenge:
        'Optimizing search responsiveness across hundreds of categorized documents on low-end mobile devices using debounced client-side index caching.',
      lighthouse: { performance: 97, accessibility: 97, bestPractices: 100, seo: 96 },
    },
  },
  {
    id: '08',
    title: 'Info.lanka Directory',
    group: 'PLATFORM',
    category: 'Verified Sri Lankan Services Index',
    stack: 'HTML5 · CSS3 · JavaScript ES6+',
    year: '2025',
    image: infoLankaImg,
    codeTag: 'PUBLIC UTILITY INDEX',
    plateHeadline: 'INFO.LANKA',
    plateSub: 'Verified Gov & Utility Portals',
    summary:
      'Centralized, zero-bloat web directory designed to streamline public access to verified Sri Lankan government, utility, and essential portals.',
    demoUrl: '#work',
    repoUrl: 'https://github.com/lakshan-beast',
    caseStudy: {
      problem:
        'Citizens frequently encounter outdated links or lookalike portals when searching for official Sri Lankan government and utility e-services.',
      architecture:
        'Engineered a lightweight, instant-search directory in pure semantic HTML5, modern CSS, and vanilla ES6+ JavaScript with zero runtime framework overhead.',
      challenge:
        'Delivering sub-50ms instant keyword filtering across dozens of service categories while maintaining full keyboard accessibility.',
      lighthouse: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
    },
  },
];

export const SYNCXEL_OFFERINGS = {
  products: [
    {
      code: 'ASSET // 01',
      title: 'Free React Components',
      tag: 'OPEN ACCESS',
      desc: 'Copy-paste Tailwind CSS v4 + Framer Motion buttons, modals, loaders, and navigation primitives built for zero-bloat production apps.',
      cta: 'BROWSE FREE LIBRARY',
      actionType: 'external',
      url: 'https://syncxel.vercel.app',
    },
    {
      code: 'ASSET // 02',
      title: 'Commercial UI Packs',
      tag: 'LIFETIME LICENSE',
      desc: 'Cohesive multi-section component systems engineered for SaaS dashboards, e-commerce catalogs, and developer tools.',
      cta: 'EXPLORE UI PACKS',
      actionType: 'external',
      url: 'https://syncxel.vercel.app',
    },
    {
      code: 'ASSET // 03',
      title: 'Production Website Templates',
      tag: 'NEXT.JS / VITE',
      desc: 'Full-stack ready editorial portfolios, agency sites, and digital storefronts with SEO schema and responsive architecture baked in.',
      cta: 'VIEW TEMPLATES',
      actionType: 'external',
      url: 'https://syncxel.vercel.app',
    },
  ],
  services: [
    {
      code: 'HIRE // 01',
      title: 'Custom Web Applications',
      tag: 'REACT · TYPESCRIPT · SUPABASE',
      desc: 'End-to-end frontend and full-stack web apps—from interactive EdTech platforms and CBT exam tools to custom e-commerce storefronts.',
      preset: 'Custom Web Application',
    },
    {
      code: 'HIRE // 02',
      title: 'Editorial Brand & Launch Sites',
      tag: 'HIGH-CRAFT UI + MOTION',
      desc: 'Distinctive monochrome or brand-tailored websites engineered with choreographed Framer Motion and 99+ Lighthouse performance.',
      preset: 'Editorial Brand Website',
    },
    {
      code: 'HIRE // 03',
      title: 'Frontend Architecture & UI Systems',
      tag: 'CONTRACT / RETAINER',
      desc: 'Design-to-code execution, Tailwind CSS v4 migrations, reusable component libraries, and Core Web Vitals optimization.',
      preset: 'Frontend Engineering Contract',
    },
  ],
};

export const FLAGSHIP_ACCORDION = [
  {
    id: 'sx-engine',
    title: 'SYNCXEL STUDIO × COMPONENT ARCHITECTURE',
    badge: 'STUDIO FLAGSHIP',
    codeHeader: 'SYNCXEL.STUDIO // DESIGN SYSTEM',
    metric: '50+ MODULAR PRIMITIVES',
    description:
      'Engineered to bridge high-fashion visual restraint with developer velocity. Combines Tailwind CSS v4 utility tokens, Framer Motion spring physics, and instant code extraction for rapid shipping.',
    stack: 'REACT · TAILWIND CSS V4 · FRAMER MOTION · LEMON SQUEEZY',
  },
  {
    id: 'unseen-tapro',
    title: 'UNSEEN TAPRO × GEOSPATIAL DISCOVERY',
    badge: 'FULL-STACK PLATFORM',
    codeHeader: '07.2955° N, 80.6356° E // SRI LANKA',
    metric: 'VERIFIED TRAIL INDEX',
    description:
      'TypeScript and Firebase travel discovery application featuring community field-guide submissions, route difficulty tags, and a moderated admin publishing workflow.',
    stack: 'REACT · TYPESCRIPT · FIREBASE FIRESTORE · TAILWIND CSS',
  },
  {
    id: 'vesper-commerce',
    title: 'VESPER & ZESTARA × EDITORIAL COMMERCE',
    badge: 'CLIENT PRODUCTION',
    codeHeader: 'DIRECT-TO-WHATSAPP CHECKOUT',
    metric: '98/100 MOBILE LIGHTHOUSE',
    description:
      'Luxury fragrance and lifestyle digital storefront powered by Supabase real-time inventory, olfactory note filtering, and instant mobile checkout flows.',
    stack: 'REACT · SUPABASE · TAILWIND CSS · WHATSAPP API',
  },
  {
    id: 'jft-cbt',
    title: 'JFT READING × LINEAR CBT EXAM ENGINE',
    badge: 'COMMISSIONED EDTECH',
    codeHeader: 'JAPAN FOUNDATION TEST SIMULATOR',
    metric: '100/100 PERFORMANCE',
    description:
      'Strict linear computer-based test simulator with drift-free countdown timers, localStorage attempt telemetry, and printable verification certificates.',
    stack: 'REACT · VITE · TAILWIND CSS · STATE MACHINE',
  },
];

export const JOURNEY_TIMELINE = [
  {
    year: '2024',
    title: 'Foundation & Web Craft',
    desc: 'Built a strong engineering base in semantic HTML5, modern CSS architecture, JavaScript ES6+, and responsive layout precision.',
    highlight: false,
  },
  {
    year: '2025',
    title: 'React Ecosystem & Cloud Backends',
    desc: 'Scaled into component-driven frontend architecture with React, TypeScript, Firebase, and Supabase—shipping Dream Track, Educa, and Unseen Tapro.',
    highlight: false,
  },
  {
    year: '2026',
    code: 'SX//26',
    title: 'Syncxel Studio & Commercial Client Delivery',
    desc: 'Founded Syncxel Studio to distribute free React components, paid UI packs, and templates while delivering production web apps across EdTech, Luxury Retail, and Fashion.',
    highlight: true,
  },
  {
    year: 'PRESENT',
    title: 'Editorial Design Systems & Global Commissions',
    desc: 'Partnering with founders, agencies, and businesses worldwide from Kandy, Sri Lanka to ship memorable, high-performance web experiences.',
    highlight: false,
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How can I hire you for a custom website or frontend build?',
    a: 'Click any "Book a Build" or "Let’s Build Something Worth Shipping" button on this page (or press Ctrl+K) to open the project brief drawer. You can send your requirements directly via Email or WhatsApp.',
  },
  {
    q: 'What does Syncxel Studio offer for developers and founders?',
    a: 'Syncxel Studio provides open-access React + Tailwind CSS components for free, alongside commercial lifetime-license UI packs, complete website templates, and bespoke development services.',
  },
  {
    q: 'What is your core frontend & full-stack tech stack?',
    a: 'I specialize in React.js, Next.js, TypeScript, Tailwind CSS (v3 & v4), and Framer Motion on the frontend, paired with Supabase, Firebase, and REST APIs for authentication and databases.',
  },
  {
    q: 'Do you handle SEO, performance optimization, and deployment?',
    a: 'Yes. Every production build includes semantic HTML structure, JSON-LD structured data, Open Graph metadata, sitemap/robots configuration, Core Web Vitals tuning, and Vercel deployment.',
  },
];