// import React from "react";

// import { FaLaptop, FaCodeBranch, FaLinkedin } from "react-icons/fa";

// import Zestara from "../assets/Zestara.webp";
// import Info_Lanka from "../assets/Info.Lanka.webp";
// import Educa from "../assets/educa.webp";
// import Dream_Tracker from "../assets/Dream-Tracker.webp";
// import Unseen_Tapro from "../assets/Unseen-Tapro.webp";

// const Projects = () => {
//   const projectsList = [
//     // Educa Advance Learning Platform
//     {
//       image: Educa,
//       title: "Educa | Advance Learning Platform",
//       description:
//         "A comprehensive educational resource hub providing students with organized, downloadable study materials and lesson notes through a minimalist and user-friendly React interface.",
//       tags: ["React.js", "SASS", "FireBase"],
//       link: "https://educa-lms-platform.vercel.app/",
//       // github:
//       //   "https://github.com/lakshan-beast/Educa-Advance-Learning-Platform",
//       linkedin: "",
//     },

//     // Unseen Tapro
//     {
//       image: Unseen_Tapro,
//       title: "Unseen_Tapro | in process",
//       description:
//         "A travel exploration platform dedicated to uncovering and showcasing the hidden gems and offbeat destinations of Sri Lanka through an interactive, responsive web experience.",
//       tags: ["React.js", "Tailwind CSS", "TypeScript"],
//       link: "https://unseentapro.vercel.app/",
//       // github:
//       //   "https://github.com/lakshan-beast/Educa-Advance-Learning-Platform",
//       linkedin: "",
//     },

//     // // react zestara project
//     // {
//     //   image: Zestara,
//     //   title: "Zestara | E-Commerce UI Kit",
//     //   description:
//     //     "A premium e-commerce platform built with React and SASS, featuring dynamic product filtering and a seamless checkout experience, optimized for high performance and modern digital shopping.",
//     //   tags: ["React", "SASS", "Context API"],
//     //   link: "https://zestara.vercel.app",
//     //   // github: "https://github.com/lakshan-beast/Zestara",
//     //   linkedin: "",
//     // },

//     // Dream Track | Academic Productivity Dashboard
//     {
//       image: Dream_Tracker,
//       title: "Dream Track | Study Tracker",
//       description:
//         "A premium academic management system built for students to track study progress through gamified focus timers, interactive past paper analytics using Recharts, and automated study scheduling with Firebase integration.",
//       tags: ["React.js", "Firebase", "Recharts", "SASS"],
//       link: "https://future-plan-six.vercel.app",
//       // github: "https://github.com/lakshan-beast/Future-Plan",
//       linkedin:
//         "https://www.linkedin.com/posts/lakshan-sandeepa_reactjs-firebase-freelanceproject-ugcPost-7459432361013821440-wHDL?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFPtsUwB7_aLX2saPRBkbB618Q_hYVofstU",
//     },

//     // info.lanka project
//     {
//       image: Info_Lanka,
//       title: "info.lanka | Services",
//       description:
//         "A centralized, fully responsive web portal designed to streamline access to over 200+ verified Sri Lankan government services through an intuitive keyword-based search engine.",
//       tags: ["HTML5", "CSS", "JavaScript"],
//       link: "https://info-lanka-project.vercel.app",
//       // github: "https://github.com/lakshan-beast/info.lanka-Project",
//       linkedin: "",
//     },
//   ];

//   return (
//     <section className="projects" id="projects" data-aos-offset="0">
//       <div className="projects-container bento-container " data-aos="fade-up">
//         <h2 className="section-title">Featured Works</h2>

//         <div className="projects-grid bento-grid">
//           {projectsList.map((project, index) => (
//             <div
//               className="project-card bento-card large"
//               key={index}
//               data-aos="fade-up">
//               <div className="project-content">
//                 <img src={project.image} alt={project.title} />
//                 <h3>{project.title}</h3>
//                 <p>{project.description}</p>

//                 <div className="tags">
//                   {project.tags.map((tag, i) => (
//                     <span key={i} className="tag">
//                       {tag}
//                     </span>
//                   ))}
//                 </div>

//                 {/* <div className="com-links">
//                   <a
//                     href={project.linkedin}
//                     className="reviews-link"
//                     // className="btn-github"
//                     target="_blank"
//                     data-aos="fade-right">
//                     <FaLinkedin /> Reviews
//                   </a>
//                 </div> */}

//                 <div className="projects-links">
//                   <a
//                     href={project.link}
//                     className="btn-link"
//                     data-aos="fade-right">
//                     <FaLaptop /> Live Demo
//                   </a>
//                   {/* <a
//                     href={project.github}
//                     className="btn-github"
//                     data-aos="fade-left">
//                     <FaCodeBranch /> Source Code
//                   </a> */}

//                   <a
//                     href={project.linkedin}
//                     className="btn-github"
//                     target="_blank"
//                     data-aos="fade-left">
//                     <FaLinkedin /> Reviews
//                   </a>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Projects;

// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function Portfolio() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [activeModal, setActiveModal] = useState(null);
//   const [selectedProject, setSelectedProject] = useState(null);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 40) {
//         setIsScrolled(true);
//       } else {
//         setIsScrolled(false);
//       }
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const projects = [
//     {
//       title: "Educa | Advance Learning Platform",
//       category: "React.js • SASS • Firebase",
//       description: "A comprehensive educational resource hub providing students with organized, downloadable study materials.",
//       image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
//     },
//     {
//       title: "Unseen_Tapro",
//       category: "React.js • Tailwind CSS • TypeScript",
//       description: "A travel exploration platform dedicated to uncovering and showcasing the hidden gems of Sri Lanka.",
//       image: "https://images.unsplash.com/photo-1588598023183-fefde038cb44?q=80&w=1200&auto=format&fit=crop"
//     },
//     {
//       title: "Dream Track | Study Tracker",
//       category: "React.js • Firebase • Recharts",
//       description: "A premium academic management system built with gamified focus timers and past paper analytics.",
//       image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1200&auto=format&fit=crop"
//     },
//     {
//       title: "info.lanka | Services",
//       category: "HTML5 • CSS • JavaScript",
//       description: "A centralized web portal designed to streamline access to over 200+ verified Sri Lankan government services.",
//       image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop"
//     },
//   ];

//   return (
//     <div className="bg-[#080808] text-[#f5f5f5] font-primary antialiased selection:bg-[#22c55e] selection:text-black min-h-screen">

//       {/* Navbar */}
//       <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-5 flex items-center justify-between ${
//         isScrolled
//           ? "bg-black/70 backdrop-blur-xl border-b border-white/10 shadow-2xl py-4"
//           : "bg-gradient-to-b from-black/80 via-black/40 to-transparent"
//       }`}>
//         <a href="#" className="group flex items-center space-x-3">
//           <span className="font-serif tracking-[0.3em] text-lg md:text-xl font-medium text-white group-hover:text-[#22c55e] transition-colors duration-300">
//             LAKSHAN.
//           </span>
//           <span className="hidden sm:inline-block w-8 h-[1px] bg-[#22c55e]/60"></span>
//           <span className="hidden sm:inline-block text-[10px] tracking-[0.4em] uppercase text-neutral-400">
//             Frontend Dev
//           </span>
//         </a>

//         <div className="hidden md:flex items-center space-x-10">
//           {["Projects", "Skills", "Journey", "Contact"].map((item, idx) => (
//             <a
//               key={idx}
//               href={`#${item.toLowerCase()}`}
//               className="text-xs tracking-[0.25em] uppercase text-neutral-300 hover:text-white transition-all duration-300 relative py-1 group">
//               {item}
//               <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#22c55e] transition-all duration-300 group-hover:w-full"></span>
//             </a>
//           ))}
//         </div>

//         <div className="flex items-center space-x-6">
//           <a
//             href="#contact"
//             className="hidden lg:inline-flex items-center px-6 py-2.5 rounded-full border border-white/20 text-xs tracking-[0.2em] uppercase text-white hover:bg-white hover:text-black transition-all duration-500 backdrop-blur-sm">
//             Get In Touch
//           </a>
//         </div>
//       </nav>

//       {/* Hero Header */}
//       <header className="relative h-screen w-full flex items-center justify-center overflow-hidden">
//         <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#080808] via-black/50 to-black/70"></div>

//         <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-16">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1, delay: 0.2 }}>
//             <span className="inline-block py-1.5 px-5 rounded-full bg-white/5 border border-white/10 text-[10px] md:text-xs tracking-[0.4em] uppercase text-[#22c55e] mb-6 backdrop-blur-md">
//               Frontend Developer &amp; React Enthusiast
//             </span>
//           </motion.div>

//           <motion.h1
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1, delay: 0.4 }}
//             className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.15em] font-normal text-white uppercase leading-[1.1] mb-8">
//             Crafting <span className="italic font-light text-neutral-400">Interfaces</span>
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1, delay: 0.6 }}
//             className="text-neutral-400 text-sm md:text-base tracking-[0.2em] max-w-xl mx-auto font-light mb-12">
//             Specializing in building scalable, accessible, and pixel-perfect web applications with React and Tailwind CSS.
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1, delay: 0.8 }}
//             className="flex flex-col sm:flex-row items-center justify-center gap-5">
//             <a
//               href="#projects"
//               className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-medium text-xs tracking-[0.25em] uppercase hover:bg-[#22c55e] transition-all duration-300 shadow-2xl">
//               View Projects
//             </a>
//           </motion.div>
//         </div>
//       </header>

//       {/* Featured Works Section */}
//       <section id="projects" className="py-28 px-6 md:px-12 max-w-7xl mx-auto">
//         <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8">
//           <div>
//             <span className="text-[10px] tracking-[0.4em] text-[#22c55e] uppercase block mb-3">
//               Portfolio
//             </span>
//             <h2 className="font-serif text-3xl md:text-5xl tracking-[0.1em] text-white">
//               Featured Works
//             </h2>
//           </div>
//           <p className="text-neutral-400 text-xs tracking-[0.15em] max-w-xs mt-4 md:mt-0 font-light">
//             Each project is engineered with optimized state management and modern responsive layouts.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
//           {projects.map((item, index) => (
//             <div
//               key={index}
//               onClick={() => setSelectedProject(item)}
//               className="group relative cursor-pointer overflow-hidden rounded-2xl bg-neutral-900 border border-white/5 aspect-[4/3] flex flex-col justify-end p-8">
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-70"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent"></div>

//               <div className="relative z-10">
//                 <span className="text-[10px] tracking-[0.3em] uppercase text-[#22c55e] block mb-2">
//                   {item.category}
//                 </span>
//                 <h3 className="font-serif text-2xl md:text-3xl tracking-[0.1em] text-white mb-3">
//                   {item.title}
//                 </h3>
//                 <p className="text-neutral-300 text-xs font-light tracking-wider line-clamp-2">
//                   {item.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Footer / Contact Section */}
//       <footer id="contact" className="py-24 px-6 md:px-12 bg-black border-t border-white/10 text-center">
//         <div className="max-w-3xl mx-auto">
//           <span className="text-[10px] tracking-[0.4em] text-[#22c55e] uppercase block mb-4">
//             Get In Touch
//           </span>
//           <h2 className="font-serif text-4xl md:text-6xl tracking-[0.1em] text-white mb-6">
//             Let's Build Together
//           </h2>
//           <p className="text-neutral-400 text-sm tracking-[0.2em] font-light mb-10 max-w-lg mx-auto">
//             Available for roles and freelance projects. Reach out via email or connect on LinkedIn and GitHub.
//           </p>
//           <a
//             href="mailto:lakshansandeepa0305@gmail.com"
//             className="inline-block px-10 py-4 rounded-full bg-[#22c55e] text-black font-medium text-xs tracking-[0.3em] uppercase hover:bg-white transition-colors shadow-2xl">
//             Email Me
//           </a>

//           <div className="mt-20 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs tracking-[0.2em] text-neutral-500">
//             <span>© 2026 Lakshan Sandeepa. All rights reserved.</span>
//             <div className="flex space-x-6 mt-4 sm:mt-0">
//               <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
//               <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
//             </div>
//           </div>
//         </div>
//       </footer>

//     </div>
//   );
// }

// import { motion } from "framer-motion";
// import { Link } from "react-router";
// import { FiArrowUpRight, FiArrowRight, FiZap } from "react-icons/fi";

// const container = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.12 },
//   },
// };

// const item = {
//   hidden: { opacity: 0, y: 30 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
//   },
// };

// export default function Projects() {
//   return (
//     <section
//       id="projects"
//       className="relative bg-white/5 rounded-4xl px-5 py-24 text-paper sm:px-10 lg:px-[5%] lg:py-32">
//       <div className="mx-auto max-w-[1400px]">
//         <motion.div
//           variants={container}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//           className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
//           <div>
//             <motion.p
//               variants={item}
//               className="mb-4 text-sm tracking-[0.25em] text-muted uppercase">
//               Selected Work
//             </motion.p>

//             <motion.h2
//               variants={item}
//               className="font-display text-4xl font-extrabold sm:text-5xl lg:text-6xl">
//               Featured
//               <span className="text-violet-brand">.</span>
//             </motion.h2>
//           </div>

//           <motion.p
//             variants={item}
//             className="max-w-sm text-sm leading-tight font-primary text-muted">
//             A selection of products, client work and experiments — built with
//             React, Tailwind CSS and Motion.
//           </motion.p>
//         </motion.div>

//         {/* Featured SyncXel card */}
//         <motion.a
//           variants={item}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//           href="https://syncxel.vercel.app"
//           target="_blank"
//           rel="noreferrer"
//           className="group relative mt-12 block overflow-hidden rounded-3xl border border-violet-brand/25 bg-gradient-to-br from-violet-brand/[0.12] via-white/[0.03] to-transparent p-6 transition hover:border-violet-brand/30 lg:p-12">
//           <div className="pointer-events-none absolute -top-24 -right-24 size-92 rounded-full bg-violet-brand/20 blur-3xl" />

//           <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
//             <div className="max-w-2xl">
//               <span className="inline-flex items-center gap-2 rounded-full border border-violet-brand/30 bg-violet-brand/10 px-3.5 py-1.5 text-xs tracking-wide text-violet-soft">
//                 <FiZap aria-hidden="true" />
//                 Founder & Frontend Engineer
//               </span>

//               <h3 className="mt-3 font-display text-4xl font-bold sm:text-5xl lg:text-6xl">
//                 SyncXel
//               </h3>

//               <p className="mt-3 text-base leading-tight font-primary text-muted sm:text-base">
//                 A component library platform offering reusable React, Tailwind
//                 CSS and Motion UI components. I designed and built the platform
//                 from the ground up — including the component system, previews
//                 and UI packs.
//               </p>

//               <div className="mt-3 flex flex-wrap gap-1.5">
//                 {["React", "Tailwind CSS", "Motion", "Firebase", "Vercel"].map(
//                   (tech) => (
//                     <span
//                       key={tech}
//                       className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-muted">
//                       {tech}
//                     </span>
//                   ),
//                 )}
//               </div>
//             </div>

//             <div className="flex shrink-0 items-center gap-2">
//               <span className="inline-flex items-center gap-2 rounded-full bg-violet-brand px-6 py-3.5 text-sm font-semibold text-white transition group-hover:bg-violet-soft">
//                 Visit SyncXel
//                 <FiArrowUpRight
//                   aria-hidden="true"
//                   className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
//                 />
//               </span>
//             </div>
//           </div>
//         </motion.a>

//         {/* View all projects */}
//         <motion.div
//           variants={item}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.3 }}
//           className="mt-10 flex justify-center font-primary">
//           <Link
//             to="/projects"
//             className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-3.5 text-sm transition hover:border-violet-brand/60 hover:text-violet-soft/50">
//             View all projects
//             <FiArrowRight
//               aria-hidden="true"
//               className="transition group-hover:translate-x-1"
//             />
//           </Link>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// import { useState, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   FiArrowLeft,
//   FiArrowRight,
//   FiArrowUpRight,
//   FiLayers,
// } from "react-icons/fi";
// import { PROJECTS } from "../data/portfolioData";
// import { EditorialReveal, EDITORIAL_EASE } from "./MotionPrimitives";

// export default function Projects({ onSelectCaseStudy, onCursorChange }) {
//   const [activeGroup, setActiveGroup] = useState("ALL");
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const filteredProjects = useMemo(() => {
//     if (activeGroup === "ALL") return PROJECTS;
//     return PROJECTS.filter((p) => p.group === activeGroup);
//   }, [activeGroup]);

//   const total = filteredProjects.length;
//   const active = filteredProjects[currentIndex % total];
//   const prev = filteredProjects[(currentIndex - 1 + total) % total];
//   const next = filteredProjects[(currentIndex + 1) % total];

//   const handleGroupChange = (group) => {
//     setActiveGroup(group);
//     setCurrentIndex(0);
//   };

//   const handleNext = () => setCurrentIndex((prevIdx) => (prevIdx + 1) % total);
//   const handlePrev = () =>
//     setCurrentIndex((prevIdx) => (prevIdx - 1 + total) % total);

//   const categories = [
//     { key: "ALL", label: `ALL (${String(PROJECTS.length).padStart(2, "0")})` },
//     { key: "SYNCXEL", label: "SYNCXEL STUDIO" },
//     { key: "CLIENT", label: "CLIENT WORK" },
//     { key: "PLATFORM", label: "PLATFORM & LABS" },
//   ];

//   const renderPlate = (project, isCenter = false) => (
//     <div className="border border-ink bg-mist p-5 sm:p-7 aspect-[4/3] flex flex-col justify-between relative overflow-hidden group">
//       <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-neutral-500 z-10">
//         <span>{project.codeTag}</span>
//         <span className="font-semibold text-ink">{project.id}</span>
//       </div>

//       {/* Real B&W Screenshot or Editorial Typographic Plate */}
//       {project.image ? (
//         <div className="my-3 relative flex-1 overflow-hidden border border-hairline bg-paper">
//           <img
//             src={project.image}
//             alt={project.title}
//             className="w-full h-full object-cover object-top grayscale contrast-125 group-hover:scale-[1.03] transition-transform duration-500"
//           />
//         </div>
//       ) : (
//         <div className="my-3 flex-1 border border-ink bg-charcoal text-paper p-5 flex flex-col justify-between">
//           <span className="text-[8px] tracking-[0.24em] uppercase text-white/45">
//             ARCHITECTURAL BUILD // {project.year}
//           </span>
//           <div>
//             <div className="font-display font-bold text-lg sm:text-2xl uppercase tracking-tight leading-tight">
//               {project.plateHeadline}
//             </div>
//             <div className="text-[11px] text-white/65 mt-1">
//               {project.plateSub}
//             </div>
//           </div>
//           <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-white/70 pt-2 border-t border-white/15">
//             <span>{project.group}</span>
//             <span>LIGHTHOUSE 99+</span>
//           </div>
//         </div>
//       )}

//       <div className="flex items-center justify-between text-[9px] tracking-[0.18em] uppercase font-semibold z-10">
//         <span>{project.title}</span>
//         {isCenter && (
//           <span className="inline-flex items-center gap-1 underline underline-offset-4">
//             INSPECT CASE STUDY <FiArrowUpRight />
//           </span>
//         )}
//       </div>
//     </div>
//   );

//   return (
//     <section
//       id="work"
//       className="max-w-[1360px] mx-auto px-6 md:px-12 py-16 md:py-24 border-b border-hairline">
//       <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
//         <div>
//           <p className="text-[10px] tracking-[0.24em] uppercase text-neutral-400 mb-2">
//             SELECTED ARCHIVE · 2025–2026
//           </p>
//           <h2 className="font-display font-bold text-3xl md:text-5xl tracking-[-0.03em] uppercase">
//             OUR COLLECTIONS
//           </h2>
//         </div>

//         {/* Category Filter Tabs */}
//         <div className="flex flex-wrap gap-2">
//           {categories.map((cat) => (
//             <button
//               key={cat.key}
//               onClick={() => handleGroupChange(cat.key)}
//               className={`px-3.5 py-1.5 text-[10px] tracking-[0.18em] uppercase border transition ${
//                 activeGroup === cat.key
//                   ? "border-ink bg-ink text-paper font-semibold"
//                   : "border-hairline text-neutral-600 hover:border-ink"
//               }`}>
//               {cat.label}
//             </button>
//           ))}
//         </div>
//       </EditorialReveal>

//       {/* 3-Stage Editorial Showcase (Prev Faded / Active Center / Next Faded) */}
//       <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-8">
//         {/* Left Ghost Preview */}
//         <div
//           onClick={handlePrev}
//           onMouseEnter={() => onCursorChange("PREV ←")}
//           onMouseLeave={() => onCursorChange("")}
//           className="hidden md:block md:col-span-3 cursor-pointer opacity-30 hover:opacity-65 transition duration-300 scale-95">
//           {renderPlate(prev, false)}
//           <p className="text-[10px] tracking-[0.18em] uppercase text-neutral-500 mt-2 text-center truncate">
//             ← {prev.title}
//           </p>
//         </div>

//         {/* Center Active Showcase */}
//         <div
//           onClick={() => onSelectCaseStudy(active)}
//           onMouseEnter={() => onCursorChange("VIEW CASE ↗")}
//           onMouseLeave={() => onCursorChange("")}
//           className="md:col-span-6 cursor-pointer">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={active.id}
//               initial={{ opacity: 0, y: 12 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -12 }}
//               transition={{ duration: 0.32, ease: EDITORIAL_EASE }}>
//               {renderPlate(active, true)}
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         {/* Right Ghost Preview */}
//         <div
//           onClick={handleNext}
//           onMouseEnter={() => onCursorChange("NEXT →")}
//           onMouseLeave={() => onCursorChange("")}
//           className="hidden md:block md:col-span-3 cursor-pointer opacity-30 hover:opacity-65 transition duration-300 scale-95">
//           {renderPlate(next, false)}
//           <p className="text-[10px] tracking-[0.18em] uppercase text-neutral-500 mt-2 text-center truncate">
//             {next.title} →
//           </p>
//         </div>
//       </div>

//       {/* JUUN.J 2x2 Editorial Metadata Spec Grid */}
//       <div className="max-w-2xl mx-auto mt-8 border-t border-b border-hairline py-6">
//         <div className="grid grid-cols-2 gap-y-5 gap-x-8 text-left">
//           <div>
//             <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
//               PROJECT
//             </p>
//             <p className="font-display font-bold text-lg sm:text-xl uppercase tracking-tight text-ink">
//               {active.title}
//             </p>
//           </div>
//           <div>
//             <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
//               CATEGORY
//             </p>
//             <p className="text-xs sm:text-sm font-medium text-ink">
//               {active.category}
//             </p>
//           </div>
//           <div>
//             <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
//               EDITION / STACK
//             </p>
//             <p className="text-xs sm:text-sm text-neutral-700">
//               {active.stack}
//             </p>
//           </div>
//           <div>
//             <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
//               ACCESS
//             </p>
//             <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[11px] font-semibold tracking-[0.14em] uppercase">
//               <button
//                 onClick={() => onSelectCaseStudy(active)}
//                 className="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-60 transition">
//                 <FiLayers /> CASE STUDY
//               </button>
//               <a
//                 href={active.demoUrl}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="inline-flex items-center gap-1 text-neutral-600 hover:text-ink transition">
//                 LIVE <FiArrowUpRight />
//               </a>
//               <a
//                 href={active.repoUrl}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="inline-flex items-center gap-1 text-neutral-500 hover:text-ink transition">
//                 CODE <FiArrowUpRight />
//               </a>
//             </div>
//           </div>
//         </div>

//         <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mt-5 pt-4 border-t border-hairline">
//           {active.summary}
//         </p>
//       </div>

//       {/* JUUN.J Pagination Bar (← 01 / 08 →) */}
//       <div className="flex items-center justify-center gap-8 mt-8">
//         <button
//           onClick={handlePrev}
//           aria-label="Previous Project"
//           className="w-10 h-10 border border-hairline hover:border-ink flex items-center justify-center text-sm transition">
//           <FiArrowLeft />
//         </button>
//         <div className="font-display text-sm tracking-[0.25em] font-semibold">
//           <span>{String((currentIndex % total) + 1).padStart(2, "0")}</span>{" "}
//           <span className="text-neutral-300">/</span>{" "}
//           <span className="text-neutral-400">
//             {String(total).padStart(2, "0")}
//           </span>
//         </div>
//         <button
//           onClick={handleNext}
//           aria-label="Next Project"
//           className="w-10 h-10 border border-hairline hover:border-ink flex items-center justify-center text-sm transition">
//           <FiArrowRight />
//         </button>
//       </div>
//     </section>
//   );
// }

// import { useState, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   FiArrowLeft,
//   FiArrowRight,
//   FiArrowUpRight,
//   FiLayers,
//   FiCheckCircle,
// } from "react-icons/fi";
// import { PROJECTS_DATA } from "../data/portfolioData";
// import { EditorialReveal, EDITORIAL_EASE } from "./MotionPrimitives";

// export default function Projects({ onSelectCaseStudy, onCursorChange }) {
//   const [activeCategory, setActiveCategory] = useState("ALL");
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const filteredProjects = useMemo(() => {
//     if (activeCategory === "ALL") return PROJECTS_DATA;
//     return PROJECTS_DATA.filter((p) => p.category === activeCategory);
//   }, [activeCategory]);

//   const total = filteredProjects.length;
//   const active = filteredProjects[currentIndex % total];
//   const prev = filteredProjects[(currentIndex - 1 + total) % total];
//   const next = filteredProjects[(currentIndex + 1) % total];

//   const handleCategoryChange = (cat) => {
//     setActiveCategory(cat);
//     setCurrentIndex(0);
//   };

//   const handleNext = () => setCurrentIndex((prevIdx) => (prevIdx + 1) % total);
//   const handlePrev = () =>
//     setCurrentIndex((prevIdx) => (prevIdx - 1 + total) % total);

//   const categories = [
//     {
//       key: "ALL",
//       label: `ALL (${String(PROJECTS_DATA.length).padStart(2, "0")})`,
//     },
//     { key: "Live Demos", label: "LIVE DEMOS" },
//     { key: "Client Builds", label: "CLIENT BUILDS" },
//     { key: "Personal Platforms", label: "PERSONAL PLATFORMS" },
//   ];

//   const renderPlate = (project, isCenter = false) => (
//     <div className="border border-ink bg-mist p-5 sm:p-7 aspect-[4/3] flex flex-col justify-between relative overflow-hidden group">
//       <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-neutral-500 z-10">
//         <span>{project.codeTag}</span>
//         <span className="font-semibold text-ink">{project.index}</span>
//       </div>

//       {/* Real B&W Screenshot or Editorial Typographic Plate */}
//       {project.image ? (
//         <div className="my-3 relative flex-1 overflow-hidden border border-hairline bg-paper">
//           <img
//             src={project.image}
//             alt={project.title}
//             className="w-full h-full object-cover object-top grayscale contrast-125 group-hover:scale-[1.03] transition-transform duration-500"
//           />
//         </div>
//       ) : (
//         <div className="my-3 flex-1 border border-ink bg-charcoal text-paper p-5 flex flex-col justify-between">
//           <div className="flex items-center justify-between text-[8px] tracking-[0.22em] uppercase text-white/50">
//             <span>{project.category}</span>
//             {project.isDemo && project.deliveryEstimate && (
//               <span className="border border-white/25 px-2 py-0.5 text-white">
//                 {project.deliveryEstimate}
//               </span>
//             )}
//             {project.clientApproved && (
//               <span className="border border-white/25 px-2 py-0.5 text-white">
//                 CLIENT APPROVED
//               </span>
//             )}
//           </div>

//           <div>
//             <div className="font-display font-bold text-lg sm:text-2xl uppercase tracking-tight leading-tight">
//               {project.plateHeadline}
//             </div>
//             <div className="text-[11px] text-white/65 mt-1">
//               {project.plateSub}
//             </div>
//           </div>

//           <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/15">
//             {project.businessHighlights.map((hl) => (
//               <span
//                 key={hl}
//                 className="text-[8px] tracking-[0.16em] uppercase text-white/80 bg-white/10 px-2 py-0.5">
//                 {hl}
//               </span>
//             ))}
//           </div>
//         </div>
//       )}

//       <div className="flex items-center justify-between text-[9px] tracking-[0.18em] uppercase font-semibold z-10">
//         <span className="truncate pr-2">{project.title}</span>
//         {isCenter && (
//           <span className="inline-flex items-center gap-1 underline underline-offset-4 shrink-0">
//             CASE STUDY <FiArrowUpRight />
//           </span>
//         )}
//       </div>
//     </div>
//   );

//   return (
//     <section
//       id="work"
//       className="max-w-[1360px] mx-auto px-6 md:px-12 py-16 md:py-24 border-b border-hairline">
//       <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
//         <div>
//           <p className="text-[10px] tracking-[0.24em] uppercase text-neutral-400 mb-2">
//             SELECTED ARCHIVE · DEMOS, CLIENT BUILDS & PLATFORMS
//           </p>
//           <h2 className="font-display font-bold text-3xl md:text-5xl tracking-[-0.03em] uppercase">
//             OUR COLLECTIONS
//           </h2>
//         </div>

//         {/* Category Filter Tabs */}
//         <div className="flex flex-wrap gap-2">
//           {categories.map((cat) => (
//             <button
//               key={cat.key}
//               onClick={() => handleCategoryChange(cat.key)}
//               className={`px-3.5 py-1.5 text-[10px] tracking-[0.18em] uppercase border transition ${
//                 activeCategory === cat.key
//                   ? "border-ink bg-ink text-paper font-semibold"
//                   : "border-hairline text-neutral-600 hover:border-ink"
//               }`}>
//               {cat.label}
//             </button>
//           ))}
//         </div>
//       </EditorialReveal>

//       {/* 3-Stage Editorial Showcase (Prev Faded / Active Center / Next Faded) */}
//       <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-8">
//         {/* Left Ghost Preview */}
//         <div
//           onClick={handlePrev}
//           onMouseEnter={() => onCursorChange("PREV ←")}
//           onMouseLeave={() => onCursorChange("")}
//           className="hidden md:block md:col-span-3 cursor-pointer opacity-30 hover:opacity-65 transition duration-300 scale-95">
//           {renderPlate(prev, false)}
//           <p className="text-[10px] tracking-[0.18em] uppercase text-neutral-500 mt-2 text-center truncate">
//             ← {prev.title}
//           </p>
//         </div>

//         {/* Center Active Showcase */}
//         <div
//           onClick={() => onSelectCaseStudy(active)}
//           onMouseEnter={() => onCursorChange("VIEW CASE ↗")}
//           onMouseLeave={() => onCursorChange("")}
//           className="md:col-span-6 cursor-pointer">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={active.id}
//               initial={{ opacity: 0, y: 12 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -12 }}
//               transition={{ duration: 0.32, ease: EDITORIAL_EASE }}>
//               {renderPlate(active, true)}
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         {/* Right Ghost Preview */}
//         <div
//           onClick={handleNext}
//           onMouseEnter={() => onCursorChange("NEXT →")}
//           onMouseLeave={() => onCursorChange("")}
//           className="hidden md:block md:col-span-3 cursor-pointer opacity-30 hover:opacity-65 transition duration-300 scale-95">
//           {renderPlate(next, false)}
//           <p className="text-[10px] tracking-[0.18em] uppercase text-neutral-500 mt-2 text-center truncate">
//             {next.title} →
//           </p>
//         </div>
//       </div>

//       {/* JUUN.J 2x2 Editorial Metadata Spec Grid */}
//       <div className="max-w-4xl mx-auto mt-8 border-t border-b border-hairline py-6">
//         <div className="grid grid-cols-2 gap-y-5 gap-x-8 text-left">
//           <div>
//             <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
//               PROJECT
//             </p>
//             <p className="font-display font-bold text-lg sm:text-xl uppercase tracking-tight text-ink">
//               {active.title}
//             </p>
//             <p className="text-[11px] text-neutral-500 mt-0.5">
//               {active.subtitle}
//             </p>
//           </div>

//           <div>
//             <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
//               CATEGORY & STATUS
//             </p>
//             <p className="text-xs sm:text-sm font-medium text-ink">
//               {active.category}
//             </p>
//             {active.isDemo && active.deliveryEstimate && (
//               <span className="inline-block mt-1 text-[9px] tracking-[0.18em] uppercase border border-ink px-2 py-0.5 font-semibold">
//                 READY IN {active.deliveryEstimate}
//               </span>
//             )}
//             {active.clientApproved && (
//               <span className="inline-flex items-center gap-1 mt-1 text-[9px] tracking-[0.18em] uppercase border border-ink px-2 py-0.5 font-semibold">
//                 <FiCheckCircle /> CLIENT APPROVED
//               </span>
//             )}
//           </div>

//           <div>
//             <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
//               EDITION / STACK
//             </p>
//             <p className="text-xs sm:text-sm text-neutral-700">
//               {Array.isArray(active.stack)
//                 ? active.stack.join(" · ")
//                 : active.stack}
//             </p>
//           </div>

//           <div>
//             <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
//               ACCESS
//             </p>
//             <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[11px] font-semibold tracking-[0.14em] uppercase">
//               <button
//                 onClick={() => onSelectCaseStudy(active)}
//                 className="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-60 transition">
//                 <FiLayers /> CASE STUDY
//               </button>
//               {active.liveUrl ? (
//                 <a
//                   href={active.liveUrl}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="inline-flex items-center gap-1 text-neutral-700 hover:text-ink transition">
//                   LIVE DEMO <FiArrowUpRight />
//                 </a>
//               ) : (
//                 <span className="text-[10px] tracking-[0.16em] text-neutral-400">
//                   PRIVATE CLIENT URL
//                 </span>
//               )}
//             </div>
//           </div>
//         </div>

//         <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mt-5 pt-4 border-t border-hairline">
//           {active.description}
//         </p>

//         {/* Business Highlights Strip */}
//         <div className="flex flex-wrap gap-2 mt-4">
//           {active.businessHighlights.map((item) => (
//             <span
//               key={item}
//               className="px-2.5 py-1 bg-mist border border-hairline text-[10px] tracking-[0.16em] uppercase font-medium text-ink">
//               {item}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* JUUN.J Pagination Bar (← 01 / 09 →) */}
//       <div className="flex items-center justify-center gap-8 mt-8">
//         <button
//           onClick={handlePrev}
//           aria-label="Previous Project"
//           className="w-10 h-10 border border-hairline hover:border-ink flex items-center justify-center text-sm transition">
//           <FiArrowLeft />
//         </button>
//         <div className="font-display text-sm tracking-[0.25em] font-semibold">
//           <span>{String((currentIndex % total) + 1).padStart(2, "0")}</span>{" "}
//           <span className="text-neutral-300">/</span>{" "}
//           <span className="text-neutral-400">
//             {String(total).padStart(2, "0")}
//           </span>
//         </div>
//         <button
//           onClick={handleNext}
//           aria-label="Next Project"
//           className="w-10 h-10 border border-hairline hover:border-ink flex items-center justify-center text-sm transition">
//           <FiArrowRight />
//         </button>
//       </div>
//     </section>
//   );
// }

import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiLayers,
  FiCheckCircle,
  FiPause,
  FiPlay,
} from "react-icons/fi";
import { PROJECTS_DATA } from "../data/portfolioData";
import { EditorialReveal, EDITORIAL_EASE } from "./MotionPrimitives";

const AUTO_INTERVAL_MS = 4500;

export default function Projects({
  onSelectCaseStudy,
  onCursorChange,
  isPausedExternally = false,
}) {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "ALL") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const total = filteredProjects.length;
  const safeIndex = currentIndex % total;
  const active = filteredProjects[safeIndex];
  const prev = filteredProjects[(safeIndex - 1 + total) % total];
  const next = filteredProjects[(safeIndex + 1) % total];

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentIndex(0);
  };

  const handleNext = () => setCurrentIndex((prevIdx) => (prevIdx + 1) % total);
  const handlePrev = () =>
    setCurrentIndex((prevIdx) => (prevIdx - 1 + total) % total);

  // Auto-advance timer (pauses on hover, modal open, or manual pause)
  useEffect(() => {
    if (!autoPlay || isHovered || isPausedExternally || total <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prevIdx) => (prevIdx + 1) % total);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [autoPlay, isHovered, isPausedExternally, total, safeIndex]);

  // Mobile Touch Swipe Handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const categories = [
    {
      key: "ALL",
      label: `ALL (${String(PROJECTS_DATA.length).padStart(2, "0")})`,
    },
    { key: "Live Demos", label: "LIVE DEMOS" },
    { key: "Client Builds", label: "CLIENT BUILDS" },
    { key: "Personal Platforms", label: "PERSONAL PLATFORMS" },
  ];

  const renderPlate = (project, isCenter = false) => (
    <div className="border border-ink bg-mist p-5 sm:p-7 aspect-[4/3] flex flex-col justify-between relative overflow-hidden group">
      <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-neutral-500 z-10">
        <span>{project.codeTag}</span>
        <span className="font-semibold text-ink">{project.index}</span>
      </div>

      {/* Real B&W Screenshot or Editorial Typographic Plate */}
      {project.image ? (
        <div className="my-3 relative flex-1 overflow-hidden border border-hairline bg-paper">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top grayscale contrast-125 group-hover:scale-[1.03] transition-transform duration-500"
          />
        </div>
      ) : (
        <div className="my-3 flex-1 border border-ink bg-charcoal text-paper p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8px] tracking-[0.22em] uppercase text-white/50">
            <span>{project.category}</span>
            {project.isDemo && project.deliveryEstimate && (
              <span className="border border-white/25 px-2 py-0.5 text-white">
                {project.deliveryEstimate}
              </span>
            )}
            {project.clientApproved && (
              <span className="border border-white/25 px-2 py-0.5 text-white">
                CLIENT APPROVED
              </span>
            )}
          </div>

          <div>
            <div className="font-display font-bold text-lg sm:text-2xl uppercase tracking-tight leading-tight">
              {project.plateHeadline}
            </div>
            <div className="text-[11px] text-white/65 mt-1">
              {project.plateSub}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/15">
            {project.businessHighlights.map((hl) => (
              <span
                key={hl}
                className="text-[8px] tracking-[0.16em] uppercase text-white/80 bg-white/10 px-2 py-0.5">
                {hl}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between text-[9px] tracking-[0.18em] uppercase font-semibold z-10">
        <span className="truncate pr-2">{project.title}</span>
        {isCenter && (
          <span className="inline-flex items-center gap-1 underline underline-offset-4 shrink-0">
            CASE STUDY <FiArrowUpRight />
          </span>
        )}
      </div>

      {/* Subtle Auto-Scroll Progress Bar at Bottom of Active Plate */}
      {isCenter && autoPlay && !isHovered && !isPausedExternally && (
        <motion.div
          key={`${project.id}-${safeIndex}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: AUTO_INTERVAL_MS / 1000, ease: "linear" }}
          style={{ transformOrigin: "left" }}
          className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-ink"
        />
      )}
    </div>
  );

  return (
    <section
      id="work"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="max-w-[1360px] mx-auto px-6 md:px-12 py-16 md:py-24 border-b border-hairline">
      <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-[10px] tracking-[0.24em] uppercase text-neutral-400 mb-2">
            SELECTED ARCHIVE · DEMOS, CLIENT BUILDS & PLATFORMS
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-[-0.03em] uppercase">
            OUR COLLECTIONS
          </h2>
        </div>

        {/* Category Filter Tabs + Auto-Scroll Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => handleCategoryChange(cat.key)}
              className={`px-3.5 py-1.5 text-[10px] tracking-[0.18em] uppercase border transition ${
                activeCategory === cat.key
                  ? "border-ink bg-ink text-paper font-semibold"
                  : "border-hairline text-neutral-600 hover:border-ink"
              }`}>
              {cat.label}
            </button>
          ))}

          <button
            onClick={() => setAutoPlay((prevAuto) => !prevAuto)}
            title={autoPlay ? "Pause Auto-Scroll" : "Resume Auto-Scroll"}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase border border-hairline hover:border-ink text-ink transition">
            {autoPlay ? (
              <FiPause className="text-xs" />
            ) : (
              <FiPlay className="text-xs" />
            )}
            <span>{autoPlay ? "AUTO" : "PAUSED"}</span>
          </button>
        </div>
      </EditorialReveal>

      {/* 3-Stage Editorial Showcase (Touch Swipeable on Mobile) */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-8 touch-pan-y">
        {/* Left Ghost Preview */}
        <div
          onClick={handlePrev}
          onMouseEnter={() => onCursorChange("PREV ←")}
          onMouseLeave={() => onCursorChange("")}
          className="hidden md:block md:col-span-3 cursor-pointer opacity-30 hover:opacity-65 transition duration-300 scale-95">
          {renderPlate(prev, false)}
          <p className="text-[10px] tracking-[0.18em] uppercase text-neutral-500 mt-2 text-center truncate">
            ← {prev.title}
          </p>
        </div>

        {/* Center Active Showcase */}
        <div
          onClick={() => onSelectCaseStudy(active)}
          onMouseEnter={() => onCursorChange("VIEW CASE ↗")}
          onMouseLeave={() => onCursorChange("")}
          className="md:col-span-6 cursor-pointer">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.32, ease: EDITORIAL_EASE }}>
              {renderPlate(active, true)}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Ghost Preview */}
        <div
          onClick={handleNext}
          onMouseEnter={() => onCursorChange("NEXT →")}
          onMouseLeave={() => onCursorChange("")}
          className="hidden md:block md:col-span-3 cursor-pointer opacity-30 hover:opacity-65 transition duration-300 scale-95">
          {renderPlate(next, false)}
          <p className="text-[10px] tracking-[0.18em] uppercase text-neutral-500 mt-2 text-center truncate">
            {next.title} →
          </p>
        </div>
      </div>

      {/* JUUN.J 2x2 Editorial Metadata Spec Grid */}
      <div className="max-w-4xl mx-auto mt-8 border-t border-b border-hairline py-6">
        <div className="grid grid-cols-2 gap-y-5 gap-x-8 text-left">
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
              PROJECT
            </p>
            <p className="font-display font-bold text-lg sm:text-xl uppercase tracking-tight text-ink">
              {active.title}
            </p>
            <p className="text-[11px] text-neutral-500 mt-0.5">
              {active.subtitle}
            </p>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
              CATEGORY & STATUS
            </p>
            <p className="text-xs sm:text-sm font-medium text-ink">
              {active.category}
            </p>
            {active.isDemo && active.deliveryEstimate && (
              <span className="inline-block mt-1 text-[9px] tracking-[0.18em] uppercase border border-ink px-2 py-0.5 font-semibold">
                READY IN {active.deliveryEstimate}
              </span>
            )}
            {active.clientApproved && (
              <span className="inline-flex items-center gap-1 mt-1 text-[9px] tracking-[0.18em] uppercase border border-ink px-2 py-0.5 font-semibold">
                <FiCheckCircle /> CLIENT APPROVED
              </span>
            )}
          </div>

          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
              EDITION / STACK
            </p>
            <p className="text-xs sm:text-sm text-neutral-700">
              {Array.isArray(active.stack)
                ? active.stack.join(" · ")
                : active.stack}
            </p>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
              ACCESS
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[11px] font-semibold tracking-[0.14em] uppercase">
              <button
                onClick={() => onSelectCaseStudy(active)}
                className="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-60 transition">
                <FiLayers /> CASE STUDY
              </button>
              {active.liveUrl ? (
                <a
                  href={active.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-neutral-700 hover:text-ink transition">
                  LIVE DEMO <FiArrowUpRight />
                </a>
              ) : (
                <span className="text-[10px] tracking-[0.16em] text-neutral-400">
                  PRIVATE CLIENT URL
                </span>
              )}
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mt-5 pt-4 border-t border-hairline">
          {active.description}
        </p>

        {/* Business Highlights Strip */}
        <div className="flex flex-wrap gap-2 mt-4">
          {active.businessHighlights.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 bg-mist border border-hairline text-[10px] tracking-[0.16em] uppercase font-medium text-ink">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Pagination Bar + Dot Indicators (← 01 / 09 →) */}
      <div className="flex flex-col items-center gap-4 mt-8">
        <div className="flex items-center justify-center gap-8">
          <button
            onClick={handlePrev}
            aria-label="Previous Project"
            className="w-10 h-10 border border-hairline hover:border-ink flex items-center justify-center text-sm transition">
            <FiArrowLeft />
          </button>
          <div className="font-display text-sm tracking-[0.25em] font-semibold">
            <span>{String(safeIndex + 1).padStart(2, "0")}</span>{" "}
            <span className="text-neutral-300">/</span>{" "}
            <span className="text-neutral-400">
              {String(total).padStart(2, "0")}
            </span>
          </div>
          <button
            onClick={handleNext}
            aria-label="Next Project"
            className="w-10 h-10 border border-hairline hover:border-ink flex items-center justify-center text-sm transition">
            <FiArrowRight />
          </button>
        </div>

        {/* Clickable Index Dots for Quick Mobile Jump */}
        <div className="flex items-center gap-1.5">
          {filteredProjects.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to ${p.title}`}
              className={`h-1.5 transition-all ${
                idx === safeIndex
                  ? "w-6 bg-ink"
                  : "w-1.5 bg-neutral-300 hover:bg-neutral-500"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
