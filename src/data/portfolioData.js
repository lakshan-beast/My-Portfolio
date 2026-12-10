// import dreamTrackerImg from '../assets/Dream-Tracker.webp';
// import educaImg from '../assets/educa.webp';
// import infoLankaImg from '../assets/Info.Lanka.webp';
// import unseenTaproImg from '../assets/Unseen-Tapro.webp';
// import zestaraImg from '../assets/Zestara.webp';

// export const OWNER_INFO = {
//   brand: 'LAKSHAN.',
//   fullName: 'Lakshan Sandeepa',
//   studioName: 'Syncxel Studio',
//   role: 'Frontend Engineer & UI Architect',
//   location: 'Kandy, Sri Lanka',
//   availability: 'AVAILABLE FOR PROJECTS & STUDIO BUILDS',
//   email: 'lakshansandeepa0305@gmail.com', // Replace with your preferred public email
//   whatsappNumber: '94707046840', // Replace with your WhatsApp number (947XXXXXXXX)
//   github: 'https://github.com/lakshan-beast',
//   portfolioUrl: 'https://lakshan-sandeepa-dev.vercel.app',
//   syncxelUrl: 'https://syncxel.vercel.app',
// };

// export const PROJECTS = [
//   {
//     id: '01',
//     title: 'Syncxel Studio',
//     group: 'SYNCXEL',
//     category: 'UI Component Library & Digital Store',
//     stack: 'React · Tailwind v4 · Framer Motion · Lemon Squeezy',
//     year: '2026',
//     image: null, // Uses editorial typographic plate
//     codeTag: 'SYNCXEL.STUDIO // v4.0',
//     plateHeadline: 'MODULAR REACT & MOTION SYSTEMS',
//     plateSub: 'Free Components · Paid UI Packs · Commercial Templates',
//     summary:
//       'Independent digital design studio and component hub offering copy-paste React primitives, commercial UI packs, website templates, and bespoke frontend engineering.',
//     demoUrl: 'https://syncxel.vercel.app',
//     repoUrl: 'https://github.com/lakshan-beast',
//     caseStudy: {
//       problem:
//         'Frontend developers and indie founders waste weeks rebuilding high-craft motion components, responsive layouts, and polished storefronts from scratch.',
//       architecture:
//         'Built a modular preview sandbox in React and Tailwind CSS v4 with isolated component sandboxes, instant JSX/TSX code extraction, and Lemon Squeezy lifetime-license checkout integration.',
//       challenge:
//         'Rendering dozens of live Framer Motion micro-interactions on a single catalog route without frame drops—solved via viewport-triggered lazy mounting and GPU-composited transforms.',
//       lighthouse: { performance: 99, accessibility: 100, bestPractices: 100, seo: 100 },
//     },
//   },
//   {
//     id: '02',
//     title: 'Unseen Tapro',
//     group: 'PLATFORM',
//     category: 'Sri Lanka Travel Discovery Platform',
//     stack: 'React · TypeScript · Tailwind CSS · Firebase',
//     year: '2026',
//     image: unseenTaproImg,
//     codeTag: '07.2955° N, 80.6356° E',
//     plateHeadline: 'UNSEEN TAPRO ARCHIVE',
//     plateSub: 'Verified Field Guides · Community Submissions',
//     summary:
//       'Travel discovery platform uncovering lesser-known Sri Lankan natural landmarks like Duwili Ella and Peacock Hill with user-submitted guides and admin moderation.',
//     demoUrl: 'https://unseen-tapro.vercel.app',
//     repoUrl: 'https://github.com/lakshan-beast/Unseen-Tapro',
//     caseStudy: {
//       problem:
//         'Hidden waterfalls, viewpoints, and heritage routes across Sri Lanka lack structured trail metadata, safety context, and verified directions.',
//       architecture:
//         'Engineered a strongly-typed React + TypeScript frontend backed by Firebase Firestore and Firebase Auth, separating public explorer views from a role-guarded admin approval queue.',
//       challenge:
//         'Preventing unverified or duplicate user submissions from polluting the live map—implemented a two-stage moderation pipeline with image compression and metadata validation prior to publish.',
//       lighthouse: { performance: 97, accessibility: 98, bestPractices: 100, seo: 98 },
//     },
//   },
//   {
//     id: '03',
//     title: 'Zestara & Vesper Atelier',
//     group: 'CLIENT',
//     category: 'Luxury Fragrance & Lifestyle Storefront',
//     stack: 'React · Supabase · Tailwind CSS · WhatsApp API',
//     year: '2026',
//     image: zestaraImg,
//     codeTag: 'EDITORIAL E-COMMERCE',
//     plateHeadline: 'ZESTARA // VESPER',
//     plateSub: 'Olfactory Catalog · Direct Checkout',
//     summary:
//       'Editorial e-commerce identity and Supabase-backed product catalog crafted for high-conversion mobile browsing and frictionless direct order fulfillment.',
//     demoUrl: 'https://vesperperfume.com',
//     repoUrl: 'https://github.com/lakshan-beast',
//     caseStudy: {
//       problem:
//         'Boutique fragrance and lifestyle brands in Sri Lanka suffer from generic templates that fail to convey sensory luxury or streamline mobile checkout.',
//       architecture:
//         'Designed a minimal editorial storefront powered by Supabase PostgreSQL for real-time stock and variant filtering, paired with persistent cart context and structured WhatsApp order payloads.',
//       challenge:
//         'Balancing large editorial imagery with rapid mobile load times on 4G networks—resolved using WebP responsive srcset delivery and skeleton-free instant state transitions.',
//       lighthouse: { performance: 98, accessibility: 100, bestPractices: 100, seo: 99 },
//     },
//   },
//   {
//     id: '04',
//     title: 'Dream Track',
//     group: 'PLATFORM',
//     category: 'Gamified Academic Management System',
//     stack: 'React · Firebase · Recharts · Tailwind CSS',
//     year: '2025',
//     image: dreamTrackerImg,
//     codeTag: 'ANALYTICS // EDTECH',
//     plateHeadline: 'DREAM TRACK OS',
//     plateSub: 'Focus Timers · Past Paper Telemetry',
//     summary:
//       'Academic productivity platform pairing deep-work focus timers with interactive Recharts past-paper score analytics for A/L and O/L students.',
//     demoUrl: 'https://dream-track.vercel.app',
//     repoUrl: 'https://github.com/lakshan-beast',
//     caseStudy: {
//       problem:
//         'Students preparing for competitive exams struggle to visualize subject-wise score trends across timed past papers and maintain daily study consistency.',
//       architecture:
//         'Built real-time session timers synced with Firestore user profiles and custom Recharts trend visualizations tracking accuracy, time-per-paper, and streak milestones.',
//       challenge:
//         'Keeping countdown timers accurate even when browser tabs become inactive—engineered timestamp-delta calculations against Date.now() rather than relying on interval ticks.',
//       lighthouse: { performance: 96, accessibility: 98, bestPractices: 100, seo: 96 },
//     },
//   },
//   {
//     id: '05',
//     title: 'JFT Reading CBT',
//     group: 'CLIENT',
//     category: 'Linear Exam Simulation Web App',
//     stack: 'React · Vite · Tailwind CSS · LocalStorage',
//     year: '2026',
//     image: null,
//     codeTag: 'CBT ENGINE // JAPAN FOUNDATION',
//     plateHeadline: 'JFT READING SIMULATOR',
//     plateSub: 'Strict Linear Navigation · Score Certificate',
//     summary:
//       'Commissioned Japan Foundation Test reading comprehension simulator replicating real CBT exam constraints, countdown logic, and printable score certificates.',
//     demoUrl: 'https://jft-reading.vercel.app',
//     repoUrl: 'https://github.com/lakshan-beast',
//     caseStudy: {
//       problem:
//         'Japanese language students needed an authentic computer-based testing environment that enforced real JFT linear section rules before sitting for the official exam.',
//       architecture:
//         'Architected a deterministic state machine in React managing section locks, timed auto-submission, localStorage attempt history, and print-CSS formatted score certificates.',
//       challenge:
//         'Enforcing strict linear forward-only navigation without accidental browser back-button state corruption—handled via custom history guards and atomic attempt snapshots.',
//       lighthouse: { performance: 100, accessibility: 100, bestPractices: 100, seo: 98 },
//     },
//   },
//   {
//     id: '06',
//     title: 'CNS Fashion Storefront',
//     group: 'CLIENT',
//     category: 'Boutique Apparel E-Commerce',
//     stack: 'React · Vite · Tailwind CSS · Framer Motion',
//     year: '2026',
//     image: null,
//     codeTag: 'RETAIL // SWATCH ENGINE',
//     plateHeadline: 'CNS FASHION BOUTIQUE',
//     plateSub: 'Multi-Color Swatches · Size-Level Stock',
//     summary:
//       'Modern women’s fashion storefront featuring interactive multi-color product swatches, live size-level inventory tracking, and seasonal editorial hero campaigns.',
//     demoUrl: '#work',
//     repoUrl: 'https://github.com/lakshan-beast',
//     caseStudy: {
//       problem:
//         'Apparel shoppers frequently abandon carts when color variants and size availability are buried inside static dropdown menus.',
//       architecture:
//         'Developed a reactive variant matrix linking color swatches directly to size-level stock counts and synchronized lookbook gallery previews.',
//       challenge:
//         'Preventing out-of-stock size selections when switching color swatches mid-browsing—built an automatic fallback resolver that selects the nearest available size cleanly.',
//       lighthouse: { performance: 98, accessibility: 99, bestPractices: 100, seo: 97 },
//     },
//   },
//   {
//     id: '07',
//     title: 'Educa Resource Hub',
//     group: 'PLATFORM',
//     category: 'Academic Study Material Portal',
//     stack: 'React · SASS · Firebase',
//     year: '2025',
//     image: educaImg,
//     codeTag: 'OPEN STUDY ARCHIVE',
//     plateHeadline: 'EDUCA PORTAL',
//     plateSub: 'Categorized Notes · Past Papers',
//     summary:
//       'Structured educational resource hub providing students with fast, organized access to downloadable revision guides and past exam papers.',
//     demoUrl: '#work',
//     repoUrl: 'https://github.com/lakshan-beast',
//     caseStudy: {
//       problem:
//         'Study PDFs and revision notes shared across social messaging groups quickly become unsearchable and disorganized for students.',
//       architecture:
//         'Created a clean subject-and-grade taxonomy backed by Firebase Storage and Firestore metadata indexing for instant filtering and direct downloads.',
//       challenge:
//         'Optimizing search responsiveness across hundreds of categorized documents on low-end mobile devices using debounced client-side index caching.',
//       lighthouse: { performance: 97, accessibility: 97, bestPractices: 100, seo: 96 },
//     },
//   },
//   {
//     id: '08',
//     title: 'Info.lanka Directory',
//     group: 'PLATFORM',
//     category: 'Verified Sri Lankan Services Index',
//     stack: 'HTML5 · CSS3 · JavaScript ES6+',
//     year: '2025',
//     image: infoLankaImg,
//     codeTag: 'PUBLIC UTILITY INDEX',
//     plateHeadline: 'INFO.LANKA',
//     plateSub: 'Verified Gov & Utility Portals',
//     summary:
//       'Centralized, zero-bloat web directory designed to streamline public access to verified Sri Lankan government, utility, and essential portals.',
//     demoUrl: '#work',
//     repoUrl: 'https://github.com/lakshan-beast',
//     caseStudy: {
//       problem:
//         'Citizens frequently encounter outdated links or lookalike portals when searching for official Sri Lankan government and utility e-services.',
//       architecture:
//         'Engineered a lightweight, instant-search directory in pure semantic HTML5, modern CSS, and vanilla ES6+ JavaScript with zero runtime framework overhead.',
//       challenge:
//         'Delivering sub-50ms instant keyword filtering across dozens of service categories while maintaining full keyboard accessibility.',
//       lighthouse: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
//     },
//   },
// ];

// export const SYNCXEL_OFFERINGS = {
//   products: [
//     {
//       code: 'ASSET // 01',
//       title: 'Free React Components',
//       tag: 'OPEN ACCESS',
//       desc: 'Copy-paste Tailwind CSS v4 + Framer Motion buttons, modals, loaders, and navigation primitives built for zero-bloat production apps.',
//       cta: 'BROWSE FREE LIBRARY',
//       actionType: 'external',
//       url: 'https://syncxel.vercel.app',
//     },
//     {
//       code: 'ASSET // 02',
//       title: 'Commercial UI Packs',
//       tag: 'LIFETIME LICENSE',
//       desc: 'Cohesive multi-section component systems engineered for SaaS dashboards, e-commerce catalogs, and developer tools.',
//       cta: 'EXPLORE UI PACKS',
//       actionType: 'external',
//       url: 'https://syncxel.vercel.app',
//     },
//     {
//       code: 'ASSET // 03',
//       title: 'Production Website Templates',
//       tag: 'NEXT.JS / VITE',
//       desc: 'Full-stack ready editorial portfolios, agency sites, and digital storefronts with SEO schema and responsive architecture baked in.',
//       cta: 'VIEW TEMPLATES',
//       actionType: 'external',
//       url: 'https://syncxel.vercel.app',
//     },
//   ],
//   services: [
//     {
//       code: 'HIRE // 01',
//       title: 'Custom Web Applications',
//       tag: 'REACT · TYPESCRIPT · SUPABASE',
//       desc: 'End-to-end frontend and full-stack web apps—from interactive EdTech platforms and CBT exam tools to custom e-commerce storefronts.',
//       preset: 'Custom Web Application',
//     },
//     {
//       code: 'HIRE // 02',
//       title: 'Editorial Brand & Launch Sites',
//       tag: 'HIGH-CRAFT UI + MOTION',
//       desc: 'Distinctive monochrome or brand-tailored websites engineered with choreographed Framer Motion and 99+ Lighthouse performance.',
//       preset: 'Editorial Brand Website',
//     },
//     {
//       code: 'HIRE // 03',
//       title: 'Frontend Architecture & UI Systems',
//       tag: 'CONTRACT / RETAINER',
//       desc: 'Design-to-code execution, Tailwind CSS v4 migrations, reusable component libraries, and Core Web Vitals optimization.',
//       preset: 'Frontend Engineering Contract',
//     },
//   ],
// };

// export const FLAGSHIP_ACCORDION = [
//   {
//     id: 'sx-engine',
//     title: 'SYNCXEL STUDIO × COMPONENT ARCHITECTURE',
//     badge: 'STUDIO FLAGSHIP',
//     codeHeader: 'SYNCXEL.STUDIO // DESIGN SYSTEM',
//     metric: '50+ MODULAR PRIMITIVES',
//     description:
//       'Engineered to bridge high-fashion visual restraint with developer velocity. Combines Tailwind CSS v4 utility tokens, Framer Motion spring physics, and instant code extraction for rapid shipping.',
//     stack: 'REACT · TAILWIND CSS V4 · FRAMER MOTION · LEMON SQUEEZY',
//   },
//   {
//     id: 'unseen-tapro',
//     title: 'UNSEEN TAPRO × GEOSPATIAL DISCOVERY',
//     badge: 'FULL-STACK PLATFORM',
//     codeHeader: '07.2955° N, 80.6356° E // SRI LANKA',
//     metric: 'VERIFIED TRAIL INDEX',
//     description:
//       'TypeScript and Firebase travel discovery application featuring community field-guide submissions, route difficulty tags, and a moderated admin publishing workflow.',
//     stack: 'REACT · TYPESCRIPT · FIREBASE FIRESTORE · TAILWIND CSS',
//   },
//   {
//     id: 'vesper-commerce',
//     title: 'VESPER & ZESTARA × EDITORIAL COMMERCE',
//     badge: 'CLIENT PRODUCTION',
//     codeHeader: 'DIRECT-TO-WHATSAPP CHECKOUT',
//     metric: '98/100 MOBILE LIGHTHOUSE',
//     description:
//       'Luxury fragrance and lifestyle digital storefront powered by Supabase real-time inventory, olfactory note filtering, and instant mobile checkout flows.',
//     stack: 'REACT · SUPABASE · TAILWIND CSS · WHATSAPP API',
//   },
//   {
//     id: 'jft-cbt',
//     title: 'JFT READING × LINEAR CBT EXAM ENGINE',
//     badge: 'COMMISSIONED EDTECH',
//     codeHeader: 'JAPAN FOUNDATION TEST SIMULATOR',
//     metric: '100/100 PERFORMANCE',
//     description:
//       'Strict linear computer-based test simulator with drift-free countdown timers, localStorage attempt telemetry, and printable verification certificates.',
//     stack: 'REACT · VITE · TAILWIND CSS · STATE MACHINE',
//   },
// ];

// export const JOURNEY_TIMELINE = [
//   {
//     year: '2024',
//     title: 'Foundation & Web Craft',
//     desc: 'Built a strong engineering base in semantic HTML5, modern CSS architecture, JavaScript ES6+, and responsive layout precision.',
//     highlight: false,
//   },
//   {
//     year: '2025',
//     title: 'React Ecosystem & Cloud Backends',
//     desc: 'Scaled into component-driven frontend architecture with React, TypeScript, Firebase, and Supabase—shipping Dream Track, Educa, and Unseen Tapro.',
//     highlight: false,
//   },
//   {
//     year: '2026',
//     code: 'SX//26',
//     title: 'Syncxel Studio & Commercial Client Delivery',
//     desc: 'Founded Syncxel Studio to distribute free React components, paid UI packs, and templates while delivering production web apps across EdTech, Luxury Retail, and Fashion.',
//     highlight: true,
//   },
//   {
//     year: 'PRESENT',
//     title: 'Editorial Design Systems & Global Commissions',
//     desc: 'Partnering with founders, agencies, and businesses worldwide from Kandy, Sri Lanka to ship memorable, high-performance web experiences.',
//     highlight: false,
//   },
// ];

// export const FAQ_ITEMS = [
//   {
//     q: 'How can I hire you for a custom website or frontend build?',
//     a: 'Click any "Book a Build" or "Let’s Build Something Worth Shipping" button on this page (or press Ctrl+K) to open the project brief drawer. You can send your requirements directly via Email or WhatsApp.',
//   },
//   {
//     q: 'What does Syncxel Studio offer for developers and founders?',
//     a: 'Syncxel Studio provides open-access React + Tailwind CSS components for free, alongside commercial lifetime-license UI packs, complete website templates, and bespoke development services.',
//   },
//   {
//     q: 'What is your core frontend & full-stack tech stack?',
//     a: 'I specialize in React.js, Next.js, TypeScript, Tailwind CSS (v3 & v4), and Framer Motion on the frontend, paired with Supabase, Firebase, and REST APIs for authentication and databases.',
//   },
//   {
//     q: 'Do you handle SEO, performance optimization, and deployment?',
//     a: 'Yes. Every production build includes semantic HTML structure, JSON-LD structured data, Open Graph metadata, sitemap/robots configuration, Core Web Vitals tuning, and Vercel deployment.',
//   },
// ];

// import dreamTrackerImg from "../assets/Dream-Tracker.webp";
// import educaImg from "../assets/educa.webp";
// import infoLankaImg from "../assets/Info.Lanka.webp";
// import unseenTaproImg from "../assets/Unseen-Tapro.webp";

// export const OWNER_INFO = {
//   brand: "LAKSHAN.",
//   fullName: "Lakshan Sandeepa",
//   studioName: "Syncxel Studio",
//   role: "Frontend Engineer & UI Architect",
//   location: "Kandy, Sri Lanka",
//   availability: "AVAILABLE FOR PROJECTS & STUDIO BUILDS",
//   email: "lakshansandeepa0305@gmail.com", // Update with your preferred public email
//   whatsappNumber: "94707046840", // Update with your WhatsApp number (947XXXXXXXX)
//   github: "https://github.com/lakshan-beast",
//   portfolioUrl: "https://lakshan-sandeepa-dev.vercel.app",
//   syncxelUrl: "https://syncxel.vercel.app",
// };

// export const PROJECTS_DATA = [
//   // =========================================================================
//   // 01. LIVE INTERACTIVE DEMOS (OPTION 02 — Ready to Customize)
//   // =========================================================================
//   {
//     id: "ls-fashion",
//     index: "01",
//     title: "LS Fashion Storefront",
//     subtitle: "Clothing & Boutique E-Commerce Demo",
//     category: "Live Demos",
//     isDemo: true,
//     clientApproved: false,
//     deliveryEstimate: "7–10 Days",
//     image: null,
//     codeTag: "OPTION 02 // CUSTOMIZABLE DEMO",
//     plateHeadline: "LS FASHION RETAIL",
//     plateSub: "WhatsApp Checkout · Color & Size Variants",
//     description:
//       "A conversion-focused fashion retail storefront featuring product code search, color swatch photo switching, size guides, seasonal banners, and direct WhatsApp order checkout.",
//     businessHighlights: [
//       "WhatsApp Checkout",
//       "Color & Size Variants",
//       "Product Code Search",
//     ],
//     stack: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
//     liveUrl: "https://cns-fashion.vercel.app/",
//     caseStudy: {
//       overview:
//         "LS Fashion is a launch-ready apparel storefront built specifically for social-first clothing brands that receive high DM volume on Facebook, Instagram, and TikTok.",
//       problem:
//         "Fashion sellers lose daily sales answering repetitive DMs asking for prices, available sizes, and color photos, leading to slow responses and dropped orders.",
//       solution:
//         "A fast mobile storefront where shoppers filter by category or product code, preview color variants, select sizes, and send a complete itemized COD or bank-transfer order straight to WhatsApp.",
//       features: [
//         "Instant product code search (e.g., #0103) for social posts",
//         "Interactive color swatch switching & size guide modal",
//         "Localized Cash on Delivery, Online Transfer & Bank Deposit checkout",
//         "Seasonal hero campaign banner support (e.g., Vesak / Avurudu)",
//       ],
//       process:
//         "Designed with a clean editorial layout, mobile-first product grids, and zero-friction checkout validation so shoppers can complete orders in under 45 seconds.",
//       outcome:
//         "Available as a customizable Option 02 demo—ready to rebrand with your store logo, colors, and product catalog within 7–10 days.",
//     },
//   },
//   {
//     id: "vesper-perfume",
//     index: "02",
//     title: "Vesper Perfume",
//     subtitle: "Luxury Fragrance & D2C Store Demo",
//     category: "Live Demos",
//     isDemo: true,
//     clientApproved: false,
//     deliveryEstimate: "7–10 Days",
//     image: null,
//     codeTag: "OPTION 02 // D2C FRAGRANCE DEMO",
//     plateHeadline: "VESPER PERFUME",
//     plateSub: "Editorial Brand UI · Cart & Delivery Calc",
//     description:
//       "An editorial luxury fragrance storefront combining rich product storytelling, scent profile highlights, cart management, and streamlined WhatsApp ordering.",
//     businessHighlights: [
//       "Editorial Brand UI",
//       "Cart & Delivery Calc",
//       "Supabase Ready",
//     ],
//     stack: ["React", "Tailwind CSS", "Framer Motion", "Supabase"],
//     liveUrl: "https://vesper-perfume.vercel.app/",
//     caseStudy: {
//       overview:
//         "Vesper Perfume demonstrates a high-craft D2C product store tailored for perfumes, cosmetics, watches, and specialty lifestyle brands.",
//       problem:
//         "Standard e-commerce templates often feel cluttered and fail to communicate premium product value for boutique fragrance and skincare brands.",
//       solution:
//         "A refined, atmospheric storefront that highlights fragrance notes, bottle sizes, and customer trust while keeping checkout fast and mobile-friendly.",
//       features: [
//         "Curated luxury product catalog with bottle size options",
//         "Interactive shopping cart drawer & order summary",
//         "Supabase-ready product & order architecture",
//         "Mobile-first speed optimized for Instagram & TikTok ad traffic",
//       ],
//       process:
//         "Engineered modularly with React context cart state, responsive product cards, and clean brand typography.",
//       outcome:
//         "Ready to customize for D2C retail, cosmetics, or specialty product brands seeking an elevated online presence.",
//     },
//   },

//   // =========================================================================
//   // 02. CLIENT BUILDS (With CLIENT APPROVED Permission Support)
//   // =========================================================================
//   {
//     id: "tourism-hospitality-portfolio",
//     index: "03",
//     title: "Tourism & Guest Relations Portfolio",
//     subtitle: "Commissioned Personal Brand & Digital CV Platform",
//     category: "Client Builds",
//     isDemo: false,
//     clientApproved: true,
//     image: null,
//     codeTag: "CLIENT APPROVED // HOSPITALITY",
//     plateHeadline: "GUEST RELATIONS & DIGITAL CV",
//     plateSub: "Editorial Bento UI · Built-In Printable A4 CV",
//     description:
//       "A bespoke editorial portfolio website designed and developed for a Sri Lankan tourism and front-office hospitality specialist, featuring multilingual positioning, structured career milestones, and an integrated printable A4 resume.",
//     businessHighlights: [
//       "Editorial Bento UI",
//       "Built-In Printable CV",
//       "Direct WhatsApp & SEO Ready",
//     ],
//     stack: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
//     liveUrl: "",
//     caseStudy: {
//       overview:
//         "Commissioned by a tourism and boutique hospitality professional in Sri Lanka to establish a distinguished digital presence for international hospitality and travel operations roles.",
//       problem:
//         "Standard PDF resumes and social profiles lacked visual distinction and failed to highlight front-office operations experience, multilingual study progress, and service philosophy in one accessible place.",
//       solution:
//         "Engineered a modular, editorial-grade personal portfolio combining structured career timelines, an interactive Japanese Omotenashi service card, instant WhatsApp inquiry composition, and a print-ready A4 CV modal.",
//       features: [
//         "Editorial split-bento hero with live Sri Lanka timezone status",
//         "Interactive English & Japanese (Omotenashi) philosophy toggle",
//         "Built-in A4 print-optimized Curriculum Vitae modal",
//         "Custom WhatsApp message composer & one-click contact copy",
//         "Custom Open Graph social preview card & Schema.org SEO markup",
//       ],
//       process:
//         "Executed from content architecture and bento UI prototyping to modular React component development, custom OG asset creation, and production deployment on Vercel.",
//       outcome:
//         "Delivered on schedule with full client sign-off, SEO indexing readiness, and live deployment for international recruiter and hospitality outreach.",
//     },
//   },
//   {
//     id: "hospitality-portfolio",
//     index: "04",
//     title: "Hospitality & Mixology Portfolio",
//     subtitle: "Commissioned Personal Brand Website",
//     category: "Client Builds",
//     isDemo: false,
//     clientApproved: true,
//     image: null,
//     codeTag: "CLIENT APPROVED // MIXOLOGY",
//     plateHeadline: "HOSPITALITY & MIXOLOGY",
//     plateSub: "Bespoke Visual Identity · 100% Client Owned",
//     description:
//       "A bespoke personal portfolio website designed and developed for a hospitality and bartender professional, showcasing signature work, experience, and direct booking inquiries.",
//     businessHighlights: [
//       "Bespoke Visual Identity",
//       "Direct Client Inquiry",
//       "100% Client Owned",
//     ],
//     stack: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
//     liveUrl: "",
//     caseStudy: {
//       overview:
//         "Commissioned by a hospitality and mixology specialist to establish a distinguished digital portfolio for international career and event opportunities.",
//       problem:
//         "Social media profiles alone did not present career milestones, signature creations, and professional credentials in a structured, credible format.",
//       solution:
//         "Built a custom responsive portfolio featuring curated gallery sections, career highlights, and a direct contact flow.",
//       features: [
//         "Custom dark-editorial visual presentation",
//         "Structured experience & signature craft showcase",
//         "Mobile-optimized fast loading on Vercel",
//         "Direct WhatsApp & email inquiry integration",
//       ],
//       process:
//         "Completed through a structured 1-on-1 sprint from initial brand direction to staging review and production deployment.",
//       outcome:
//         "Delivered on schedule with full handover and client approval to showcase in the Syncxel Studio portfolio.",
//     },
//   },
//   {
//     id: "exam-quiz-website",
//     index: "05",
//     title: "JFT-Basic CBT Exam Simulator",
//     subtitle: "Commissioned EdTech Assessment Platform",
//     category: "Client Builds",
//     isDemo: false,
//     clientApproved: true,
//     image: null,
//     codeTag: "CLIENT APPROVED // CBT EDTECH",
//     plateHeadline: "JFT-BASIC CBT SIMULATOR",
//     plateSub: "Timed Exam Engine · Printable Certificates",
//     description:
//       "A timed computer-based reading comprehension practice platform commissioned by a Japanese language instructor, featuring linear navigation, attempt tracking, and printable certificates.",
//     businessHighlights: [
//       "Timed Exam Engine",
//       "Attempt History",
//       "Printable Certificates",
//     ],
//     stack: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
//     liveUrl: "",
//     caseStudy: {
//       overview:
//         "Built for a Japanese language educator preparing students for the JFT-Basic examination, simulating real computer-based test conditions inside any browser.",
//       problem:
//         "Students lacked an accessible, realistic timed practice environment to build pacing and confidence for digital reading comprehension exams.",
//       solution:
//         "Engineered a zero-install browser CBT simulator with strict countdown timers, question navigation, local attempt tracking, and automated completion certificates.",
//       features: [
//         "Real-time countdown timer & linear exam flow",
//         "Student verification & localStorage progress persistence",
//         "Instant score breakdown & performance summary",
//         "Auto-generated printable completion certificate",
//       ],
//       process:
//         "Focused on distraction-free readability, accurate timer state handling, and reliable performance across both desktop labs and student smartphones.",
//       outcome:
//         "Actively used by students for exam preparation, backed by verified client feedback.",
//     },
//   },

//   // =========================================================================
//   // 03. PERSONAL PLATFORMS & ENGINEERING BUILDS
//   // =========================================================================
//   {
//     id: "dream-track",
//     index: "06",
//     title: "Dream Track",
//     subtitle: "Academic Productivity & Study Tracker",
//     category: "Personal Platforms",
//     isDemo: false,
//     clientApproved: false,
//     image: dreamTrackerImg,
//     codeTag: "PLATFORM // GAMIFIED STUDY",
//     plateHeadline: "DREAM TRACK",
//     plateSub: "Gamified Focus Timer · Progress Charts",
//     description:
//       "An academic management platform designed to help students organize study activities, stay focused with a gamified timer, and visualize learning progress.",
//     businessHighlights: [
//       "Gamified Focus Timer",
//       "Progress Charts",
//       "Firebase Sync",
//     ],
//     stack: ["React", "Firebase", "Recharts", "Tailwind CSS"],
//     liveUrl: "https://future-plan-six.vercel.app",
//     caseStudy: {
//       overview:
//         "Dream Track brings study organization, focused learning sessions, and progress tracking into one unified academic productivity platform.",
//       problem:
//         "Students often use separate tools to manage study tasks, focus sessions, and academic progress, making it hard to maintain a consistent routine.",
//       solution:
//         "Combined task planning, a gamified focus timer, and visual progress charts inside a clean single-page dashboard.",
//       features: [
//         "Academic study task & goal management",
//         "Gamified focus timer for deep study sessions",
//         "Interactive study progress visualization with Recharts",
//         "Past paper analytics & revision tracking",
//       ],
//       process:
//         "Focused on creating a structured academic dashboard with reusable React components and real-time Firebase persistence.",
//       outcome:
//         "A completed study-tracking platform combining organization, focus tools, and visual insights in one application.",
//     },
//   },
//   {
//     id: "educa",
//     index: "07",
//     title: "Educa LMS",
//     subtitle: "Grade 6–11 Learning Resource Hub",
//     category: "Personal Platforms",
//     isDemo: false,
//     clientApproved: false,
//     image: educaImg,
//     codeTag: "PLATFORM // GRADES 6–11 LMS",
//     plateHeadline: "EDUCA LMS",
//     plateSub: "Interactive Quizzes · Downloadable Notes",
//     description:
//       "An educational resource hub providing Sri Lankan students with organized study notes, past papers, interactive quizzes, and study tools.",
//     businessHighlights: [
//       "Grades 6–11 Hub",
//       "Interactive Quizzes",
//       "Downloadable Notes",
//     ],
//     stack: ["React", "SASS", "Firebase", "Vercel"],
//     liveUrl: "https://educa-lms-platform.vercel.app/",
//     caseStudy: {
//       overview:
//         "Educa makes learning resources more accessible to Sri Lankan students by centralizing study materials and interactive quizzes for Grades 6–11.",
//       problem:
//         "Students often visit multiple scattered websites to find syllabus notes, past papers, and practice questions.",
//       solution:
//         "Created a centralized learning environment organized by grade and subject with interactive quizzes and built-in study timers.",
//       features: [
//         "Organized study notes and past paper resources",
//         "Daily questions and subject-wise quizzes",
//         "Mathematics, Science, and English content",
//         "Built-in study timer and student feedback section",
//       ],
//       process:
//         "Structured large educational datasets into intuitive grade-level navigation with responsive mobile layouts.",
//       outcome:
//         "An accessible digital learning hub combining downloadable study resources with interactive self-testing.",
//     },
//   },
//   {
//     id: "unseen-tapro",
//     index: "08",
//     title: "Unseen Tapro",
//     subtitle: "Sri Lanka Hidden Travel Discovery Platform",
//     category: "Personal Platforms",
//     isDemo: false,
//     clientApproved: false,
//     image: unseenTaproImg,
//     codeTag: "07.2955° N, 80.6356° E // LK",
//     plateHeadline: "UNSEEN TAPRO",
//     plateSub: "Destination Discovery · Community Driven",
//     description:
//       "A travel exploration platform dedicated to uncovering and showcasing lesser-known destinations across Sri Lanka with community submissions.",
//     businessHighlights: [
//       "Destination Discovery",
//       "TypeScript + React",
//       "Community Driven",
//     ],
//     stack: ["React", "TypeScript", "Tailwind CSS", "Firebase"],
//     liveUrl: "https://unseentapro.vercel.app/",
//     caseStudy: {
//       overview:
//         "Unseen Tapro highlights hidden and lesser-known travel destinations across Sri Lanka through a dedicated discovery interface.",
//       problem:
//         "Mainstream travel guides focus on the same crowded spots, leaving authentic hidden locations difficult for travelers to discover in one place.",
//       solution:
//         "Built a clean travel exploration platform tailored to local locations, visual storytelling, and community-contributed places.",
//       features: [
//         "Curated hidden destination discovery across Sri Lanka",
//         "Clean visual cards with location highlights",
//         "Responsive mobile-first travel browsing",
//         "Structured TypeScript & Firebase architecture",
//       ],
//       process:
//         "Developed with React, TypeScript, and Tailwind CSS focusing on fast image rendering and clean geographic categorization.",
//       outcome:
//         "A dedicated Sri Lankan travel discovery concept showcasing lesser-known destinations.",
//     },
//   },
//   {
//     id: "info-lanka",
//     index: "09",
//     title: "Info.Lanka",
//     subtitle: "Centralized Public Services Directory",
//     category: "Personal Platforms",
//     isDemo: false,
//     clientApproved: false,
//     image: infoLankaImg,
//     codeTag: "PLATFORM // VERIFIED INDEX",
//     plateHeadline: "INFO.LANKA",
//     plateSub: "Instant Search Filter · Verified Portals",
//     description:
//       "A searchable Sri Lankan institutional directory organizing verified government and public service portals across multiple categories.",
//     businessHighlights: [
//       "Instant Search Filter",
//       "Verified Portals",
//       "Fast Vanilla JS",
//     ],
//     stack: ["HTML5", "CSS3", "JavaScript"],
//     liveUrl: "https://info-lanka-project.vercel.app",
//     caseStudy: {
//       overview:
//         "Info.Lanka streamlines access to verified Sri Lankan government and public-service websites inside one fast, searchable directory.",
//       problem:
//         "Finding official public-service portals and accurate links often takes time when information is spread across disconnected department sites.",
//       solution:
//         "Organized essential public-service links into structured categories with instant keyword filtering and user feedback reporting.",
//       features: [
//         "10+ structured public-service categories",
//         "Real-time searchable service directory",
//         "Verified official government-service links",
//         "Incorrect link reporting & FAQ transparency",
//       ],
//       process:
//         "Built with lightweight semantic HTML, CSS, and structured JavaScript data objects for instant load speeds even on slow connections.",
//       outcome:
//         "A fast, accessible public-service directory simplifying everyday digital access.",
//     },
//   },
// ];

// // =========================================================================
// // OPTION 03 — VISUAL CONCEPT GALLERY (UI Design Styles Ready to Build)
// // =========================================================================
// export const VISUAL_CONCEPTS = [
//   {
//     id: "concept-streetwear",
//     code: "CONCEPT // 01",
//     title: "Monochrome Streetwear Drop Store",
//     niche: "Fashion & Streetwear",
//     aesthetic: "Bold Brutalist • High-Contrast Grid",
//     summary:
//       "Designed for limited-edition clothing drops, oversized tees, and sneaker boutiques with countdown banners and quick-size selectors.",
//     accentHex: "#1A1A1A",
//     imageUrl: "/concepts/streetwear.jpg",
//   },
//   {
//     id: "concept-cafe",
//     code: "CONCEPT // 02",
//     title: "Artisan Cafe & Bakery Menu",
//     niche: "Food, Cafe & Hospitality",
//     aesthetic: "Warm Editorial • Tactile Menu Cards",
//     summary:
//       "Interactive digital menu and pre-order storefront for specialty coffee shops, bakeries, and boutique restaurants.",
//     accentHex: "#F98B1D",
//     imageUrl: "/concepts/cafe.jpg",
//   },
//   {
//     id: "concept-clinic",
//     code: "CONCEPT // 03",
//     title: "Modern Aesthetic & Dental Studio",
//     niche: "Healthcare & Beauty Clinic",
//     aesthetic: "Clean Architectural • Appointment Flow",
//     summary:
//       "Trust-building service showcase with treatment breakdowns, doctor profiles, and 1-tap WhatsApp appointment booking.",
//     accentHex: "#2B2B2B",
//     imageUrl: "/concepts/clinic.jpg",
//   },
// ];

// export const SYNCXEL_OFFERINGS = {
//   products: [
//     {
//       code: "OPTION 01 // UI ASSETS",
//       title: "Free Components & Paid UI Packs",
//       tag: "REACT + TAILWIND",
//       desc: "Copy-paste Framer Motion primitives, commercial UI kits, and full website templates built for zero-bloat production shipping.",
//       cta: "EXPLORE SYNCXEL STUDIO",
//       url: "https://syncxel.vercel.app",
//     },
//     {
//       code: "OPTION 02 // READY DEMOS",
//       title: "Customizable Live Storefronts",
//       tag: "7–10 DAYS DELIVERY",
//       desc: "Launch-ready demos like LS Fashion and Vesper Perfume—rebranded with your logo, catalog, and WhatsApp checkout in 7–10 days.",
//       cta: "PREVIEW LS FASHION DEMO",
//       url: "https://cns-fashion.vercel.app/",
//     },
//     {
//       code: "OPTION 03 // CONCEPTS",
//       title: "Bespoke Visual Concept Systems",
//       tag: "TAILORED UI DIRECTION",
//       desc: "Curated editorial design systems across Streetwear, Artisan Cafes, and Aesthetic Clinics—ready to engineer into full custom builds.",
//       cta: "PREVIEW VESPER DEMO",
//       url: "https://vesper-perfume.vercel.app/",
//     },
//   ],
//   services: [
//     {
//       code: "HIRE // 01",
//       title: "Custom Web Applications & SaaS",
//       tag: "REACT · TYPESCRIPT · SUPABASE",
//       desc: "End-to-end frontend and full-stack platforms—from EdTech LMS hubs and CBT exam simulators to custom booking workflows.",
//       preset: "Custom Web Application",
//     },
//     {
//       code: "HIRE // 02",
//       title: "Editorial Brand & Personal Portfolios",
//       tag: "BENTO / MONOCHROME UI + SEO",
//       desc: "High-craft personal brand sites with printable A4 CVs, custom Open Graph previews, Schema.org SEO, and fast Vercel deployment.",
//       preset: "Editorial Brand Website",
//     },
//     {
//       code: "HIRE // 03",
//       title: "Frontend Engineering & UI Systems",
//       tag: "CONTRACT / RETAINER",
//       desc: "Design-to-code execution, Tailwind CSS component architectures, Framer Motion choreography, and performance optimization.",
//       preset: "Frontend Engineering Contract",
//     },
//   ],
// };

// export const FLAGSHIP_ACCORDION = [
//   {
//     id: "ls-fashion-arch",
//     title: "LS FASHION × CONVERSION WHATSAPP COMMERCE",
//     badge: "OPTION 02 DEMO · 7–10 DAYS",
//     codeHeader: "CNS-FASHION.VERCEL.APP",
//     metric: "< 45 SEC CHECKOUT FLOW",
//     description:
//       "Built for social-first clothing brands receiving high DM volume. Features instant product code search (#0103), interactive color swatch photo switching, size guide modals, and itemized COD/bank-transfer WhatsApp checkout.",
//     stack: "REACT · TAILWIND CSS · FRAMER MOTION · VERCEL",
//   },
//   {
//     id: "tourism-cv-arch",
//     title: "TOURISM & GUEST RELATIONS × DIGITAL CV PLATFORM",
//     badge: "CLIENT APPROVED",
//     codeHeader: "EDITORIAL BENTO + PRINTABLE A4 CV",
//     metric: "100% CLIENT HANDOVER",
//     description:
//       "Bespoke hospitality portfolio featuring live Sri Lanka timezone status, English/Japanese Omotenashi service toggle, built-in print-optimized A4 Curriculum Vitae modal, and Schema.org SEO markup.",
//     stack: "REACT · TAILWIND CSS · FRAMER MOTION · VERCEL",
//   },
//   {
//     id: "jft-cbt-arch",
//     title: "JFT-BASIC × LINEAR CBT EXAM SIMULATOR",
//     badge: "CLIENT APPROVED · EDTECH",
//     codeHeader: "ZERO-INSTALL BROWSER CBT",
//     metric: "TIMED EXAM + CERTIFICATES",
//     description:
//       "Commissioned computer-based reading comprehension simulator replicating real JFT-Basic exam pacing with strict countdown state handling, localStorage attempt history, and auto-generated printable certificates.",
//     stack: "HTML5 · CSS3 · JAVASCRIPT · LOCALSTORAGE",
//   },
//   {
//     id: "unseen-tapro-arch",
//     title: "UNSEEN TAPRO × SRI LANKA DISCOVERY PLATFORM",
//     badge: "PERSONAL PLATFORM",
//     codeHeader: "UNSEENTAPRO.VERCEL.APP",
//     metric: "TYPESCRIPT + FIREBASE",
//     description:
//       "Travel exploration platform uncovering lesser-known destinations across Sri Lanka with curated location highlights, community submissions, and responsive mobile-first browsing.",
//     stack: "REACT · TYPESCRIPT · TAILWIND CSS · FIREBASE",
//   },
// ];

// export const JOURNEY_TIMELINE = [
//   {
//     year: "2026 Jan",
//     title: "Foundation & Web Craft",
//     desc: "Mastered semantic HTML5, modern CSS architecture, JavaScript ES6+, and responsive interface engineering.",
//     highlight: false,
//   },
//   {
//     year: "2026 Apr",
//     title: "Personal Platforms & Cloud Backends",
//     desc: "Shipped full-featured educational and public utility platforms including Dream Track, Educa LMS, Unseen Tapro, and Info.Lanka.",
//     highlight: false,
//   },
//   {
//     year: "2026",
//     code: "SX//26",
//     title: "Syncxel Studio & Client Production Builds",
//     desc: "Founded Syncxel Studio—delivering client-approved portfolios, JFT-Basic CBT exam platforms, customizable D2C storefronts, and React UI packs.",
//     highlight: true,
//   },
//   {
//     year: "PRESENT",
//     title: "Editorial Design Systems & Global Commissions",
//     desc: "Partnering with founders, retail brands, and professionals worldwide from Kandy, Sri Lanka to ship memorable, conversion-focused web experiences.",
//     highlight: false,
//   },
// ];

// export const FAQ_ITEMS = [
//   {
//     q: "How fast can you launch a customizable storefront like LS Fashion or Vesper Perfume?",
//     a: "Option 02 Live Demos (LS Fashion Storefront and Vesper Perfume) are launch-ready and can be rebranded with your logo, color system, product catalog, and WhatsApp checkout within 7–10 days.",
//   },
//   {
//     q: "How can I hire you for a custom portfolio, EdTech tool, or web application?",
//     a: 'Click any "Book This Build" or "Hire Me" button on this page (or press Ctrl+K) to open the project brief drawer. You can dispatch your scope directly via Email or WhatsApp.',
//   },
//   {
//     q: "What does Syncxel Studio offer for frontend developers?",
//     a: "Syncxel Studio provides open-access React + Tailwind CSS components for free, alongside commercial lifetime-license UI packs and production website templates.",
//   },
//   {
//     q: "Do you include SEO, Open Graph cards, and Vercel deployment?",
//     a: "Yes. Every client and studio build includes semantic HTML, Schema.org structured data, custom Open Graph social preview metadata, sitemap configuration, and production deployment on Vercel.",
//   },
// ];

import dreamTrackerImg from "../assets/Dream-Tracker.webp";
import educaImg from "../assets/educa.webp";
import infoLankaImg from "../assets/Info.Lanka.webp";
import unseenTaproImg from "../assets/Unseen-Tapro.webp";
// LS Fashion & Vesper screenshots src/assets/ වලට දැම්මම මේ lines 2 uncomment කරන්න:
// import lsFashionImg from '../assets/LS-Fashion.webp';
// import vesperPerfumeImg from '../assets/Vesper-Perfume.webp';

export const OWNER_INFO = {
  brand: "LAKSHAN.",
  fullName: "Lakshan Sandeepa",
  studioName: "Syncxel Studio",
  role: "Frontend Engineer & UI Architect",
  location: "Kandy, Sri Lanka",
  availability: "AVAILABLE FOR PROJECTS & STUDIO BUILDS",
  email: "lakshansandeepa0305@gmail.com", // ඔයාගේ email එක දාන්න
  whatsappNumber: "94707046840", // ඔයාගේ WhatsApp number එක (947XXXXXXXX)
  github: "https://github.com/lakshan-beast",
  portfolioUrl: "https://lakshan-sandeepa-dev.vercel.app",
  syncxelUrl: "https://syncxel.vercel.app",
};

export const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@lakshan-beast",
    url: "https://github.com/lakshan-beast",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Lakshan Sandeepa",
    url: "https://www.linkedin.com/in/lakshan-sandeepa",
  },
  {
    id: "x",
    label: "X (Twitter)",
    handle: "@lakshan_dev",
    url: "https://x.com/lakshan_beast",
  },
  {
    id: "reddit",
    label: "Reddit",
    handle: "u/lakshan",
    url: "https://www.reddit.com/user/lakshan_sandeepa35",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "Syncxel Studio",
    url: "https://www.facebook.com/lakshan.sandeepa.505",
  },

  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: "Direct Chat",
    url: "https://wa.me/94787030317",
  },
  {
    id: "whatsapp_business",
    label: "Assistant",
    handle: "Business Chat",
    url: "https://wa.me/94707046840",
  },
  {
    id: "syncxel",
    label: "Syncxel Studio",
    handle: "UI Kits & Templates",
    url: "https://syncxel.vercel.app",
  },
  {
    id: "fiverr",
    label: "Fiverr",
    handle: "Hire Freelance",
    url: "https://www.fiverr.com/lakshan_s11",
  },
];

export const PROJECTS_DATA = [
  {
    id: "ls-fashion",
    index: "01",
    title: "LS Fashion Storefront",
    subtitle: "Clothing & Boutique E-Commerce Demo",
    category: "Live Demos",
    isDemo: true,
    clientApproved: false,
    deliveryEstimate: "7–10 Days",
    image: null, // lsFashionImg add කළාම null වෙනුවට lsFashionImg දාන්න
    codeTag: "OPTION 02 // CUSTOMIZABLE DEMO",
    plateHeadline: "LS FASHION RETAIL",
    plateSub: "WhatsApp Checkout · Color & Size Variants",
    description:
      "A conversion-focused fashion retail storefront featuring product code search, color swatch photo switching, size guides, seasonal banners, and direct WhatsApp order checkout.",
    businessHighlights: [
      "WhatsApp Checkout",
      "Color & Size Variants",
      "Product Code Search",
    ],
    stack: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
    liveUrl: "https://cns-fashion.vercel.app/",
    caseStudy: {
      overview:
        "LS Fashion is a launch-ready apparel storefront built specifically for social-first clothing brands that receive high DM volume on Facebook, Instagram, and TikTok.",
      problem:
        "Fashion sellers lose daily sales answering repetitive DMs asking for prices, available sizes, and color photos, leading to slow responses and dropped orders.",
      solution:
        "A fast mobile storefront where shoppers filter by category or product code, preview color variants, select sizes, and send a complete itemized COD or bank-transfer order straight to WhatsApp.",
      features: [
        "Instant product code search (e.g., #0103) for social posts",
        "Interactive color swatch switching & size guide modal",
        "Localized Cash on Delivery, Online Transfer & Bank Deposit checkout",
        "Seasonal hero campaign banner support (e.g., Vesak / Avurudu)",
      ],
      process:
        "Designed with a clean editorial layout, mobile-first product grids, and zero-friction checkout validation so shoppers can complete orders in under 45 seconds.",
      outcome:
        "Available as a customizable Option 02 demo—ready to rebrand with your store logo, colors, and product catalog within 7–10 days.",
    },
  },
  {
    id: "vesper-perfume",
    index: "02",
    title: "Vesper Perfume",
    subtitle: "Luxury Fragrance & D2C Store Demo",
    category: "Live Demos",
    isDemo: true,
    clientApproved: false,
    deliveryEstimate: "7–10 Days",
    image: null, // vesperPerfumeImg add කළාම null වෙනුවට vesperPerfumeImg දාන්න
    codeTag: "OPTION 02 // D2C FRAGRANCE DEMO",
    plateHeadline: "VESPER PERFUME",
    plateSub: "Editorial Brand UI · Cart & Delivery Calc",
    description:
      "An editorial luxury fragrance storefront combining rich product storytelling, scent profile highlights, cart management, and streamlined WhatsApp ordering.",
    businessHighlights: [
      "Editorial Brand UI",
      "Cart & Delivery Calc",
      "Supabase Ready",
    ],
    stack: ["React", "Tailwind CSS", "Framer Motion", "Supabase"],
    liveUrl: "https://vesper-perfume.vercel.app/",
    caseStudy: {
      overview:
        "Vesper Perfume demonstrates a high-craft D2C product store tailored for perfumes, cosmetics, watches, and specialty lifestyle brands.",
      problem:
        "Standard e-commerce templates often feel cluttered and fail to communicate premium product value for boutique fragrance and skincare brands.",
      solution:
        "A refined, atmospheric storefront that highlights fragrance notes, bottle sizes, and customer trust while keeping checkout fast and mobile-friendly.",
      features: [
        "Curated luxury product catalog with bottle size options",
        "Interactive shopping cart drawer & order summary",
        "Supabase-ready product & order architecture",
        "Mobile-first speed optimized for Instagram & TikTok ad traffic",
      ],
      process:
        "Engineered modularly with React context cart state, responsive product cards, and clean brand typography.",
      outcome:
        "Ready to customize for D2C retail, cosmetics, or specialty product brands seeking an elevated online presence.",
    },
  },
  {
    id: "tourism-hospitality-portfolio",
    index: "03",
    title: "Tourism & Guest Relations Portfolio",
    subtitle: "Commissioned Personal Brand & Digital CV Platform",
    category: "Client Builds",
    isDemo: false,
    clientApproved: true,
    image: null,
    codeTag: "CLIENT APPROVED // HOSPITALITY",
    plateHeadline: "GUEST RELATIONS & DIGITAL CV",
    plateSub: "Editorial Bento UI · Built-In Printable A4 CV",
    description:
      "A bespoke editorial portfolio website designed and developed for a Sri Lankan tourism and front-office hospitality specialist, featuring multilingual positioning, structured career milestones, and an integrated printable A4 resume.",
    businessHighlights: [
      "Editorial Bento UI",
      "Built-In Printable CV",
      "Direct WhatsApp & SEO Ready",
    ],
    stack: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
    liveUrl: "",
    caseStudy: {
      overview:
        "Commissioned by a tourism and boutique hospitality professional in Sri Lanka to establish a distinguished digital presence for international hospitality and travel operations roles.",
      problem:
        "Standard PDF resumes and social profiles lacked visual distinction and failed to highlight front-office operations experience, multilingual study progress, and service philosophy in one accessible place.",
      solution:
        "Engineered a modular, editorial-grade personal portfolio combining structured career timelines, an interactive Japanese Omotenashi service card, instant WhatsApp inquiry composition, and a print-ready A4 CV modal.",
      features: [
        "Editorial split-bento hero with live Sri Lanka timezone status",
        "Interactive English & Japanese (Omotenashi) philosophy toggle",
        "Built-in A4 print-optimized Curriculum Vitae modal",
        "Custom WhatsApp message composer & one-click contact copy",
        "Custom Open Graph social preview card & Schema.org SEO markup",
      ],
      process:
        "Executed from content architecture and bento UI prototyping to modular React component development, custom OG asset creation, and production deployment on Vercel.",
      outcome:
        "Delivered on schedule with full client sign-off, SEO indexing readiness, and live deployment for international recruiter and hospitality outreach.",
    },
  },
  {
    id: "hospitality-portfolio",
    index: "04",
    title: "Hospitality & Mixology Portfolio",
    subtitle: "Commissioned Personal Brand Website",
    category: "Client Builds",
    isDemo: false,
    clientApproved: true,
    image: null,
    codeTag: "CLIENT APPROVED // MIXOLOGY",
    plateHeadline: "HOSPITALITY & MIXOLOGY",
    plateSub: "Bespoke Visual Identity · 100% Client Owned",
    description:
      "A bespoke personal portfolio website designed and developed for a hospitality and bartender professional, showcasing signature work, experience, and direct booking inquiries.",
    businessHighlights: [
      "Bespoke Visual Identity",
      "Direct Client Inquiry",
      "100% Client Owned",
    ],
    stack: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
    liveUrl: "",
    caseStudy: {
      overview:
        "Commissioned by a hospitality and mixology specialist to establish a distinguished digital portfolio for international career and event opportunities.",
      problem:
        "Social media profiles alone did not present career milestones, signature creations, and professional credentials in a structured, credible format.",
      solution:
        "Built a custom responsive portfolio featuring curated gallery sections, career highlights, and a direct contact flow.",
      features: [
        "Custom dark-editorial visual presentation",
        "Structured experience & signature craft showcase",
        "Mobile-optimized fast loading on Vercel",
        "Direct WhatsApp & email inquiry integration",
      ],
      process:
        "Completed through a structured 1-on-1 sprint from initial brand direction to staging review and production deployment.",
      outcome:
        "Delivered on schedule with full handover and client approval to showcase in the Syncxel Studio portfolio.",
    },
  },
  {
    id: "exam-quiz-website",
    index: "05",
    title: "JFT-Basic CBT Exam Simulator",
    subtitle: "Commissioned EdTech Assessment Platform",
    category: "Client Builds",
    isDemo: false,
    clientApproved: true,
    image: null,
    codeTag: "CLIENT APPROVED // CBT EDTECH",
    plateHeadline: "JFT-BASIC CBT SIMULATOR",
    plateSub: "Timed Exam Engine · Printable Certificates",
    description:
      "A timed computer-based reading comprehension practice platform commissioned by a Japanese language instructor, featuring linear navigation, attempt tracking, and printable certificates.",
    businessHighlights: [
      "Timed Exam Engine",
      "Attempt History",
      "Printable Certificates",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
    liveUrl: "",
    caseStudy: {
      overview:
        "Built for a Japanese language educator preparing students for the JFT-Basic examination, simulating real computer-based test conditions inside any browser.",
      problem:
        "Students lacked an accessible, realistic timed practice environment to build pacing and confidence for digital reading comprehension exams.",
      solution:
        "Engineered a zero-install browser CBT simulator with strict countdown timers, question navigation, local attempt tracking, and automated completion certificates.",
      features: [
        "Real-time countdown timer & linear exam flow",
        "Student verification & localStorage progress persistence",
        "Instant score breakdown & performance summary",
        "Auto-generated printable completion certificate",
      ],
      process:
        "Focused on distraction-free readability, accurate timer state handling, and reliable performance across both desktop labs and student smartphones.",
      outcome:
        "Actively used by students for exam preparation, backed by verified client feedback.",
    },
  },
  {
    id: "dream-track",
    index: "06",
    title: "Dream Track",
    subtitle: "Academic Productivity & Study Tracker",
    category: "Personal Platforms",
    isDemo: false,
    clientApproved: false,
    image: dreamTrackerImg,
    codeTag: "PLATFORM // GAMIFIED STUDY",
    plateHeadline: "DREAM TRACK",
    plateSub: "Gamified Focus Timer · Progress Charts",
    description:
      "An academic management platform designed to help students organize study activities, stay focused with a gamified timer, and visualize learning progress.",
    businessHighlights: [
      "Gamified Focus Timer",
      "Progress Charts",
      "Firebase Sync",
    ],
    stack: ["React", "Firebase", "Recharts", "Tailwind CSS"],
    liveUrl: "https://future-plan-six.vercel.app",
    caseStudy: {
      overview:
        "Dream Track brings study organization, focused learning sessions, and progress tracking into one unified academic productivity platform.",
      problem:
        "Students often use separate tools to manage study tasks, focus sessions, and academic progress, making it hard to maintain a consistent routine.",
      solution:
        "Combined task planning, a gamified focus timer, and visual progress charts inside a clean single-page dashboard.",
      features: [
        "Academic study task & goal management",
        "Gamified focus timer for deep study sessions",
        "Interactive study progress visualization with Recharts",
        "Past paper analytics & revision tracking",
      ],
      process:
        "Focused on creating a structured academic dashboard with reusable React components and real-time Firebase persistence.",
      outcome:
        "A completed study-tracking platform combining organization, focus tools, and visual insights in one application.",
    },
  },
  {
    id: "educa",
    index: "07",
    title: "Educa LMS",
    subtitle: "Grade 6–11 Learning Resource Hub",
    category: "Personal Platforms",
    isDemo: false,
    clientApproved: false,
    image: educaImg,
    codeTag: "PLATFORM // GRADES 6–11 LMS",
    plateHeadline: "EDUCA LMS",
    plateSub: "Interactive Quizzes · Downloadable Notes",
    description:
      "An educational resource hub providing Sri Lankan students with organized study notes, past papers, interactive quizzes, and study tools.",
    businessHighlights: [
      "Grades 6–11 Hub",
      "Interactive Quizzes",
      "Downloadable Notes",
    ],
    stack: ["React", "SASS", "Firebase", "Vercel"],
    liveUrl: "https://educa-lms-platform.vercel.app/",
    caseStudy: {
      overview:
        "Educa makes learning resources more accessible to Sri Lankan students by centralizing study materials and interactive quizzes for Grades 6–11.",
      problem:
        "Students often visit multiple scattered websites to find syllabus notes, past papers, and practice questions.",
      solution:
        "Created a centralized learning environment organized by grade and subject with interactive quizzes and built-in study timers.",
      features: [
        "Organized study notes and past paper resources",
        "Daily questions and subject-wise quizzes",
        "Mathematics, Science, and English content",
        "Built-in study timer and student feedback section",
      ],
      process:
        "Structured large educational datasets into intuitive grade-level navigation with responsive mobile layouts.",
      outcome:
        "An accessible digital learning hub combining downloadable study resources with interactive self-testing.",
    },
  },
  {
    id: "unseen-tapro",
    index: "08",
    title: "Unseen Tapro",
    subtitle: "Sri Lanka Hidden Travel Discovery Platform",
    category: "Personal Platforms",
    isDemo: false,
    clientApproved: false,
    image: unseenTaproImg,
    codeTag: "07.2955° N, 80.6356° E // LK",
    plateHeadline: "UNSEEN TAPRO",
    plateSub: "Destination Discovery · Community Driven",
    description:
      "A travel exploration platform dedicated to uncovering and showcasing lesser-known destinations across Sri Lanka with community submissions.",
    businessHighlights: [
      "Destination Discovery",
      "TypeScript + React",
      "Community Driven",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Firebase"],
    liveUrl: "https://unseentapro.vercel.app/",
    caseStudy: {
      overview:
        "Unseen Tapro highlights hidden and lesser-known travel destinations across Sri Lanka through a dedicated discovery interface.",
      problem:
        "Mainstream travel guides focus on the same crowded spots, leaving authentic hidden locations difficult for travelers to discover in one place.",
      solution:
        "Built a clean travel exploration platform tailored to local locations, visual storytelling, and community-contributed places.",
      features: [
        "Curated hidden destination discovery across Sri Lanka",
        "Clean visual cards with location highlights",
        "Responsive mobile-first travel browsing",
        "Structured TypeScript & Firebase architecture",
      ],
      process:
        "Developed with React, TypeScript, and Tailwind CSS focusing on fast image rendering and clean geographic categorization.",
      outcome:
        "A dedicated Sri Lankan travel discovery concept showcasing lesser-known destinations.",
    },
  },
  {
    id: "info-lanka",
    index: "09",
    title: "Info.Lanka",
    subtitle: "Centralized Public Services Directory",
    category: "Personal Platforms",
    isDemo: false,
    clientApproved: false,
    image: infoLankaImg,
    codeTag: "PLATFORM // VERIFIED INDEX",
    plateHeadline: "INFO.LANKA",
    plateSub: "Instant Search Filter · Verified Portals",
    description:
      "A searchable Sri Lankan institutional directory organizing verified government and public service portals across multiple categories.",
    businessHighlights: [
      "Instant Search Filter",
      "Verified Portals",
      "Fast Vanilla JS",
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://info-lanka-project.vercel.app",
    caseStudy: {
      overview:
        "Info.Lanka streamlines access to verified Sri Lankan government and public-service websites inside one fast, searchable directory.",
      problem:
        "Finding official public-service portals and accurate links often takes time when information is spread across disconnected department sites.",
      solution:
        "Organized essential public-service links into structured categories with instant keyword filtering and user feedback reporting.",
      features: [
        "10+ structured public-service categories",
        "Real-time searchable service directory",
        "Verified official government-service links",
        "Incorrect link reporting & FAQ transparency",
      ],
      process:
        "Built with lightweight semantic HTML, CSS, and structured JavaScript data objects for instant load speeds even on slow connections.",
      outcome:
        "A fast, accessible public-service directory simplifying everyday digital access.",
    },
  },
];

export const VISUAL_CONCEPTS = [
  {
    id: "concept-streetwear",
    code: "CONCEPT // 01",
    title: "Monochrome Streetwear Drop Store",
    niche: "Fashion & Streetwear",
    aesthetic: "Bold Brutalist • High-Contrast Grid",
    summary:
      "Designed for limited-edition clothing drops, oversized tees, and sneaker boutiques with countdown banners and quick-size selectors.",
    accentHex: "#1A1A1A",
    imageUrl: "/concepts/streetwear.jpg",
  },
  {
    id: "concept-cafe",
    code: "CONCEPT // 02",
    title: "Artisan Cafe & Bakery Menu",
    niche: "Food, Cafe & Hospitality",
    aesthetic: "Warm Editorial • Tactile Menu Cards",
    summary:
      "Interactive digital menu and pre-order storefront for specialty coffee shops, bakeries, and boutique restaurants.",
    accentHex: "#F98B1D",
    imageUrl: "/concepts/cafe.jpg",
  },
  {
    id: "concept-clinic",
    code: "CONCEPT // 03",
    title: "Modern Aesthetic & Dental Studio",
    niche: "Healthcare & Beauty Clinic",
    aesthetic: "Clean Architectural • Appointment Flow",
    summary:
      "Trust-building service showcase with treatment breakdowns, doctor profiles, and 1-tap WhatsApp appointment booking.",
    accentHex: "#2B2B2B",
    imageUrl: "/concepts/clinic.jpg",
  },
];

export const SYNCXEL_OFFERINGS = {
  products: [
    {
      code: "OPTION 01 // UI ASSETS",
      title: "Free Components & Paid UI Packs",
      tag: "REACT + TAILWIND",
      desc: "Copy-paste Framer Motion primitives, commercial UI kits, and full website templates built for zero-bloat production shipping.",
      cta: "EXPLORE SYNCXEL STUDIO",
      url: "https://syncxel.vercel.app",
    },
    {
      code: "OPTION 02 // READY DEMOS",
      title: "Customizable Live Storefronts",
      tag: "7–10 DAYS DELIVERY",
      desc: "Launch-ready demos like LS Fashion and Vesper Perfume—rebranded with your logo, catalog, and WhatsApp checkout in 7–10 days.",
      cta: "PREVIEW LS FASHION DEMO",
      url: "https://cns-fashion.vercel.app/",
    },
    {
      code: "OPTION 03 // CONCEPTS",
      title: "Bespoke Visual Concept Systems",
      tag: "TAILORED UI DIRECTION",
      desc: "Curated editorial design systems across Streetwear, Artisan Cafes, and Aesthetic Clinics—ready to engineer into full custom builds.",
      cta: "PREVIEW VESPER DEMO",
      url: "https://vesper-perfume.vercel.app/",
    },
  ],
  services: [
    {
      code: "HIRE // 01",
      title: "Custom Web Applications & SaaS",
      tag: "REACT · TYPESCRIPT · SUPABASE",
      desc: "End-to-end frontend and full-stack platforms—from EdTech LMS hubs and CBT exam simulators to custom booking workflows.",
      preset: "Custom Web Application",
    },
    {
      code: "HIRE // 02",
      title: "Editorial Brand & Personal Portfolios",
      tag: "BENTO / MONOCHROME UI + SEO",
      desc: "High-craft personal brand sites with printable A4 CVs, custom Open Graph previews, Schema.org SEO, and fast Vercel deployment.",
      preset: "Editorial Brand Website",
    },
    {
      code: "HIRE // 03",
      title: "Frontend Engineering & UI Systems",
      tag: "CONTRACT / RETAINER",
      desc: "Design-to-code execution, Tailwind CSS component architectures, Framer Motion choreography, and performance optimization.",
      preset: "Frontend Engineering Contract",
    },
  ],
};

export const FLAGSHIP_ACCORDION = [
  {
    id: "ls-fashion-arch",
    title: "LS FASHION × CONVERSION WHATSAPP COMMERCE",
    badge: "OPTION 02 DEMO · 7–10 DAYS",
    codeHeader: "CNS-FASHION.VERCEL.APP",
    metric: "< 45 SEC CHECKOUT FLOW",
    description:
      "Built for social-first clothing brands receiving high DM volume. Features instant product code search (#0103), interactive color swatch photo switching, size guide modals, and itemized COD/bank-transfer WhatsApp checkout.",
    stack: "REACT · TAILWIND CSS · FRAMER MOTION · VERCEL",
  },
  {
    id: "tourism-cv-arch",
    title: "TOURISM & GUEST RELATIONS × DIGITAL CV PLATFORM",
    badge: "CLIENT APPROVED",
    codeHeader: "EDITORIAL BENTO + PRINTABLE A4 CV",
    metric: "100% CLIENT HANDOVER",
    description:
      "Bespoke hospitality portfolio featuring live Sri Lanka timezone status, English/Japanese Omotenashi service toggle, built-in print-optimized A4 Curriculum Vitae modal, and Schema.org SEO markup.",
    stack: "REACT · TAILWIND CSS · FRAMER MOTION · VERCEL",
  },
  {
    id: "jft-cbt-arch",
    title: "JFT-BASIC × LINEAR CBT EXAM SIMULATOR",
    badge: "CLIENT APPROVED · EDTECH",
    codeHeader: "ZERO-INSTALL BROWSER CBT",
    metric: "TIMED EXAM + CERTIFICATES",
    description:
      "Commissioned computer-based reading comprehension simulator replicating real JFT-Basic exam pacing with strict countdown state handling, localStorage attempt history, and auto-generated printable certificates.",
    stack: "HTML5 · CSS3 · JAVASCRIPT · LOCALSTORAGE",
  },
  {
    id: "unseen-tapro-arch",
    title: "UNSEEN TAPRO × SRI LANKA DISCOVERY PLATFORM",
    badge: "PERSONAL PLATFORM",
    codeHeader: "UNSEENTAPRO.VERCEL.APP",
    metric: "TYPESCRIPT + FIREBASE",
    description:
      "Travel exploration platform uncovering lesser-known destinations across Sri Lanka with curated location highlights, community submissions, and responsive mobile-first browsing.",
    stack: "REACT · TYPESCRIPT · TAILWIND CSS · FIREBASE",
  },
];

export const JOURNEY_TIMELINE = [
  {
    year: "2026-Jan",
    title: "Foundation & Web Craft",
    desc: "Mastered semantic HTML5, modern CSS architecture, JavaScript ES6+, and responsive interface engineering.",
    highlight: false,
  },
  {
    year: "2026-Apr",
    title: "Personal Platforms & Cloud Backends",
    desc: "Shipped full-featured educational and public utility platforms including Dream Track, Educa LMS, Unseen Tapro, and Info.Lanka.",
    highlight: false,
  },
  {
    year: "2026",
    code: "SX//26",
    title: "Syncxel Studio & Client Production Builds",
    desc: "Founded Syncxel Studio—delivering client-approved portfolios, JFT-Basic CBT exam platforms, customizable D2C storefronts, and React UI packs.",
    highlight: true,
  },
  {
    year: "PRESENT",
    title: "Editorial Design Systems & Global Commissions",
    desc: "Partnering with founders, retail brands, and professionals worldwide from Kandy, Sri Lanka to ship memorable, conversion-focused web experiences.",
    highlight: false,
  },
];

export const FAQ_ITEMS = [
  {
    q: "How fast can you launch a customizable storefront like LS Fashion or Vesper Perfume?",
    a: "Option 02 Live Demos (LS Fashion Storefront and Vesper Perfume) are launch-ready and can be rebranded with your logo, color system, product catalog, and WhatsApp checkout within 7–10 days.",
  },
  {
    q: "How can I hire you for a custom portfolio, EdTech tool, or web application?",
    a: 'Click any "Book This Build" or "Hire Me" button on this page (or press Ctrl+K) to open the project brief drawer. You can send your message directly via EmailJS or WhatsApp.',
  },
  {
    q: "What does Syncxel Studio offer for frontend developers?",
    a: "Syncxel Studio provides open-access React + Tailwind CSS components for free, alongside commercial lifetime-license UI packs and production website templates.",
  },
  {
    q: "Do you include SEO, Open Graph cards, and Vercel deployment?",
    a: "Yes. Every client and studio build includes semantic HTML, Schema.org structured data, custom Open Graph social preview metadata, sitemap configuration, and production deployment on Vercel.",
  },
];
