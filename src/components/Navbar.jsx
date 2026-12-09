// import React, { useState } from "react";

// import { TiThMenuOutline } from "react-icons/ti";
// import { IoMdClose } from "react-icons/io";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="navbar">
//       <div className="navbar__container">
//         {/* brand name */}
//         <div className="navbar__logo">
//           <h1>
//             Lakshan<span>.</span>
//           </h1>
//         </div>

//         {/* Desktop Links */}
//         <ul className={`nav-links ${isOpen ? "active" : ""}`}>
//           <li>
//             <a href="#hero" onClick={() => setIsOpen(false)}>
//               Home
//             </a>
//           </li>
//           <li>
//             <a href="#about" onClick={() => setIsOpen(false)}>
//               About
//             </a>
//           </li>
//           <li>
//             <a href="#experince" onClick={() => setIsOpen(false)}>
//               Experience
//             </a>
//           </li>
//           <li>
//             <a href="#projects" onClick={() => setIsOpen(false)}>
//               Projects
//             </a>
//           </li>
//           <li>
//             <a href="#skills" onClick={() => setIsOpen(false)}>
//               Skills
//             </a>
//           </li>

//           <li>
//             <a href="#contact" onClick={() => setIsOpen(false)}>
//               Contact
//             </a>
//           </li>
//         </ul>

//         {/* Mobile Toggle Button */}
//         <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
//           {isOpen ? <IoMdClose /> : <TiThMenuOutline />}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// import React, { useState } from "react";
// // import { FiMenu, FiX } from "react-icons/fi";

// import { TiThMenuOutline } from "react-icons/ti";
// import { FaBarsStaggered } from "react-icons/fa6";
// // < />
// import { IoMdClose } from "react-icons/io";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   // Navigation Links
//   const navLinks = [
//     { name: "Home", href: "#hero" },
//     { name: "About", href: "#about" },
//     { name: "Experience", href: "#experience" },
//     { name: "Projects", href: "#projects" },
//     { name: "Skills", href: "#skills" },
//     { name: "Contact", href: "#contact" },
//   ];

//   return (
//     <nav className="editorial-navbar">
//       <div className="nav-container">

//         {/* Brand Logo */}
//         <a href="#hero" className="nav-logo">
//           <span className="logo-text">Lakshan</span>
//           <span className="logo-dot">.</span>
//         </a>

//         {/* Desktop Nav Links */}
//         <ul className="nav-links desktop-only">
//           {navLinks.map((link) => (
//             <li key={link.name}>
//               <a href={link.href}>{link.name}</a>
//             </li>
//           ))}
//         </ul>

//         {/* Status Badge (Desktop Only) */}
//         <div className="status-badge desktop-only">
//           <span className="pulse-dot"></span>
//           <span>AVAILABLE FOR ROLES</span>
//         </div>

//         {/* Mobile Menu Toggle Button */}
//         <button
//           type="button"
//           onClick={() => setIsOpen(!isOpen)}
//           className="menu-toggle-btn mobile-only"
//           aria-label="Toggle Navigation Menu"
//         >
//           {isOpen ? <IoMdClose /> : <FaBarsStaggered />}
//         </button>
//       </div>

//       {/* Mobile Menu Dropdown Overlay */}
//       {isOpen && (
//         <div className="mobile-menu">
//           <ul className="mobile-nav-links">
//             {navLinks.map((link) => (
//               <li key={link.name}>
//                 <a
//                   href={link.href}
//                   onClick={() => setIsOpen(false)}
//                 >
//                   {link.name}
//                 </a>
//               </li>
//             ))}
//           </ul>

//           <div className="mobile-status-container">
//             <div className="status-badge">
//               <span className="pulse-dot"></span>
//               <span>AVAILABLE FOR ROLES</span>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }

// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FaBarsStaggered } from "react-icons/fa6";
// import { IoMdClose } from "react-icons/io";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   // Handle scroll detection for glassmorphism navbar intensity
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

//   // Navigation Links
//   const navLinks = [
//     { name: "Home", href: "#hero" },
//     { name: "About", href: "#about" },
//     { name: "Experience", href: "#experience" },
//     { name: "Projects", href: "#projects" },
//     { name: "Skills", href: "#skills" },
//     { name: "Contact", href: "#contact" },
//   ];

//   return (
//     <nav
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-5 flex items-center justify-between ${
//         isScrolled
//           ? "bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-2xl py-4"
//           : "bg-gradient-to-b from-black/80 via-black/40 to-transparent"
//       }`}>
//       {/* Brand Logo */}
//       <a href="#hero" className="group flex items-center space-x-1">
//         <span className="font-serif tracking-[0.2em] text-lg md:text-xl font-medium text-white group-hover:text-[#d4af37] transition-colors duration-300">
//           Lakshan
//         </span>
//         <span className="text-[#d4af37] text-xl font-bold">.</span>
//       </a>

//       {/* Desktop Nav Links */}
//       <ul className="hidden md:flex items-center space-x-8">
//         {navLinks.map((link) => (
//           <li key={link.name}>
//             <a
//               href={link.href}
//               className="text-xs tracking-[0.25em] uppercase text-neutral-300 hover:text-white transition-all duration-300 relative py-1 group">
//               {link.name}
//               <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#d4af37] transition-all duration-300 group-hover:w-full"></span>
//             </a>
//           </li>
//         ))}
//       </ul>

//       {/* Status Badge (Desktop Only) */}
//       <div className="hidden lg:flex items-center space-x-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
//         <span className="relative flex h-2 w-2">
//           <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75"></span>
//           <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d4af37]"></span>
//         </span>
//         <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-300">
//           Available For Roles
//         </span>
//       </div>

//       {/* Mobile Menu Toggle Button */}
//       <button
//         type="button"
//         onClick={() => setIsOpen(!isOpen)}
//         className="md:hidden relative w-11 h-11 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white focus:outline-none hover:border-[#d4af37] transition-colors"
//         aria-label="Toggle Navigation Menu">
//         {isOpen ? <IoMdClose size={20} /> : <FaBarsStaggered size={18} />}
//       </button>

//       {/* Mobile Menu Dropdown Overlay */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
//             className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col justify-center px-8 md:hidden pt-24 pb-12">
//             <div className="flex flex-col space-y-6 items-center text-center">
//               <span className="text-[10px] tracking-[0.4em] text-[#d4af37] uppercase mb-2">
//                 Navigation
//               </span>
//               {navLinks.map((link, idx) => (
//                 <motion.a
//                   key={link.name}
//                   href={link.href}
//                   onClick={() => setIsOpen(false)}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: idx * 0.08 + 0.1 }}
//                   className="font-serif text-2xl tracking-[0.2em] text-white hover:text-[#d4af37] transition-colors">
//                   {link.name}
//                 </motion.a>
//               ))}

//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.5 }}
//                 className="pt-6 w-full max-w-xs flex items-center justify-center space-x-3 px-4 py-3 rounded-full bg-white/5 border border-white/10">
//                 <span className="relative flex h-2 w-2">
//                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75"></span>
//                   <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d4af37]"></span>
//                 </span>
//                 <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-300">
//                   Available For Roles
//                 </span>
//               </motion.div>
//             </div>

//             <div className="mt-auto text-center text-neutral-500 text-[10px] tracking-[0.3em]">
//               © 2026 LAKSHAN SANDEEPA
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// }

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCommand, FiCopy, FiX, FiArrowUpRight } from "react-icons/fi";
import { OWNER_INFO } from "../data/portfolioData";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export default function Navbar({ onOpenCommand, onOpenHire, onCopyEmail }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navLinks = [
    { num: "01", label: "Selected Work", href: "#work" },
    { num: "02", label: "Syncxel Studio", href: "#studio" },
    { num: "03", label: "Architecture", href: "#featured" },
    { num: "04", label: "About", href: "#about" },
    { num: "05", label: "Journey", href: "#journey" },
    { num: "06", label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md border-b border-hairline">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          {/* Geometric Wordmark */}
          <a
            href="#top"
            className="font-display font-bold text-xl tracking-[-0.04em] uppercase flex items-center gap-2">
            <span>{OWNER_INFO.brand}</span>
            <span className="hidden sm:inline-block text-[9px] font-sans font-medium tracking-[0.2em] text-neutral-400 border border-hairline px-2 py-0.5">
              SYNCXEL STUDIO
            </span>
          </a>

          {/* Desktop Navigation */}
          {/* <nav className="hidden lg:flex items-center gap-7 text-[11px] tracking-[0.18em] uppercase font-medium text-neutral-500">
            {navLinks.slice(0, 5).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-ink transition-colors">
                {link.label}
              </a>
            ))}
          </nav> */}

          {/* Right Utility Actions */}
          <div className="flex items-center gap-3">
            {/* Ctrl+K Quick Launcher Button */}
            <button
              onClick={onOpenCommand}
              title="Open Command Palette (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 border border-hairline hover:border-ink px-2.5 py-1.5 text-[10px] tracking-[0.16em] uppercase text-neutral-600 hover:text-ink transition">
              <FiCommand className="text-xs" />
              <span>CTRL+K</span>
            </button>

            {/* 1-Click Copy Email */}
            <button
              onClick={onCopyEmail}
              title="Copy Email Address"
              className="hidden md:inline-flex items-center gap-1.5 border border-hairline hover:border-ink px-2.5 py-1.5 text-[10px] tracking-[0.16em] uppercase text-neutral-600 hover:text-ink transition">
              <FiCopy className="text-xs" />
              <span>EMAIL</span>
            </button>

            {/* Hire CTA */}
            <button
              onClick={onOpenHire}
              className="bg-ink text-paper px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase hover:bg-neutral-800 transition">
              HIRE ME
            </button>

            {/* JUUN.J Minimal 2-Line Menu Trigger */}
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Index Menu"
              className="group flex items-center gap-2.5 py-2 pl-2 focus:outline-none">
              <div className="w-6 flex flex-col gap-[5px]">
                <span className="w-full h-[1.5px] bg-ink block transition-transform group-hover:translate-x-0.5" />
                <span className="w-full h-[1.5px] bg-ink block transition-transform group-hover:-translate-x-0.5" />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Index Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 bg-charcoal text-paper flex flex-col justify-between p-6 sm:p-10 md:p-16">
            <div className="flex items-center justify-between border-b border-white/15 pb-6">
              <span className="font-display font-bold text-xl tracking-[-0.04em] uppercase">
                {OWNER_INFO.fullName}
              </span>
              <button
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase border border-white/25 px-4 py-2 hover:bg-white hover:text-ink transition">
                CLOSE <FiX />
              </button>
            </div>

            <div className="grid md:grid-cols-12 gap-10 my-auto py-8">
              <ul className="md:col-span-7 space-y-3 sm:space-y-4 font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="hover:opacity-50 transition flex items-baseline gap-4">
                      <span className="text-xs font-sans font-normal text-white/40">
                        {item.num}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="md:col-span-5 flex flex-col justify-end space-y-6 text-xs tracking-[0.16em] uppercase text-white/60 border-t md:border-t-0 md:border-l border-white/15 pt-6 md:pt-0 md:pl-12">
                <div>
                  <p className="text-white/35 mb-1">VENTURE & PRODUCTS</p>
                  <a
                    href={OWNER_INFO.syncxelUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white inline-flex items-center gap-1.5 hover:underline">
                    {OWNER_INFO.studioName} <FiArrowUpRight />
                  </a>
                </div>
                <div>
                  <p className="text-white/35 mb-1">BASE</p>
                  <p className="text-white">{OWNER_INFO.location}</p>
                </div>
                <div>
                  <p className="text-white/35 mb-1">DIRECT DISPATCH</p>
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      onCopyEmail();
                    }}
                    className="text-white hover:underline uppercase text-left">
                    {OWNER_INFO.email} (COPY)
                  </button>
                </div>
              </div>
            </div>

            <div className="text-[10px] tracking-[0.2em] uppercase text-white/40 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-5 text-center">
              <span>{OWNER_INFO.role}</span>
              <span>EDITION 2026</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
