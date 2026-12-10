// // import React from "react";

// // import { AiOutlineCopyright } from "react-icons/ai";
// // import { FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";
// // import { SiFreelancer } from "react-icons/si";
// // import { FaRegEnvelope } from "react-icons/fa";

// // const Footer = () => {
// //   // copyright for currentyear
// //   const currentYear = new Date().getFullYear();

// //   return (
// //     <footer className="footer" data-aos-offset="0" data-aos="fade-up">
// //       <div className="footer-container">
// //         <div className="footer-content">
// //           {/* footer logo */}
// //           <div className="footer-logo">
// //             <h1>
// //               Lakshan<span>.</span>
// //             </h1>
// //             <p>Frontend Developer</p>
// //           </div>

// //           {/* footer socail links */}
// //           <div className="footer-links">
// //             <a href="https://github.com/lakshan-beast" target="_blank">
// //               <FiGithub />
// //             </a>
// //             <a
// //               href="https://www.linkedin.com/in/lakshan-sandeepa"
// //               target="_blank">
// //               <FiLinkedin />
// //             </a>
// //             <a href="mailto:lakshansandeepa0305@gmail.com">
// //               <FaRegEnvelope />
// //             </a>
// //           </div>

// //           {/* copyright clam */}
// //           <p className="copyright">
// //             <AiOutlineCopyright /> {currentYear} | Desgined & Built by
// //             <a href="https://github.com/lakshan-beast"> Lakshan</a>
// //           </p>
// //         </div>
// //       </div>
// //     </footer>
// //   );
// // };

// // export default Footer;

// import React from "react";
// import {
//   FiGithub,
//   FiLinkedin,
//   FiMail,
//   FiArrowUpRight,
//   FiArrowUp,
// } from "react-icons/fi";
// import { FaRegCopyright } from "react-icons/fa6";

// export default function Footer() {
//   const currentYear = new Date().getFullYear();

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <footer id="contact" className="editorial-footer">
//       <div className="footer-container">
//         {/* 1. Header Bar: Logo, Subtitle & Scroll to Top */}
//         <div className="footer-top-bar">
//           <div className="footer-brand">
//             <span className="logo">
//               Lakshan<span className="dot">.</span>
//             </span>
//             <span className="role-tag">FRONTEND DEVELOPER</span>
//           </div>

//           <button
//             type="button"
//             onClick={scrollToTop}
//             className="back-to-top-btn">
//             <span className="btn-text">BACK TO TOP</span>
//             <div className="icon-wrapper">
//               <FiArrowUp />
//             </div>
//           </button>
//         </div>

//         {/* 2. Main Hero Headline & Direct Contact Meta */}
//         <div className="footer-main-hero">
//           <h2 className="editorial-headline">
//             LET'S <br />
//             COLLABORATE. <br />
//             <span className="muted-text">BUILD YOUR NEXT IDEA.</span>
//           </h2>

//           <div className="contact-meta-grid">
//             <div className="meta-item">
//               <p className="meta-label">Email Inquiry</p>
//               <a
//                 href="mailto:lakshansandeepa0305@gmail.com"
//                 className="meta-value email-link">
//                 lakshansandeepa0305@gmail.com
//               </a>
//             </div>

//             <div className="meta-item">
//               <p className="meta-label">Location & Status</p>
//               <p className="meta-value">Kandy, Sri Lanka 🇱🇰</p>
//               <div className="status-badge">
//                 <span className="pulse-dot"></span>
//                 <span>Available for Roles & Freelance</span>
//               </div>
//             </div>

//             <a
//               href="mailto:lakshansandeepa0305@gmail.com?subject=Project%20Inquiry"
//               className="get-in-touch-btn">
//               <span>GET IN TOUCH</span>
//               <FiArrowUpRight className="cta-icon" />
//             </a>
//           </div>
//         </div>

//         {/* 3. Bottom Bar: Social Links, Copyright & CTA Button */}
//         <div className="footer-bottom-bar">
//           <div className="footer-social-links">
//             <a
//               href="https://github.com/lakshan-beast"
//               target="_blank"
//               rel="noreferrer">
//               <FiGithub /> | <span>GitHub</span>
//             </a>
//             <a
//               href="https://www.linkedin.com/in/lakshan-sandeepa"
//               target="_blank"
//               rel="noreferrer">
//               <FiLinkedin /> | <span>LinkedIn</span>
//             </a>
//             <a href="mailto:lakshansandeepa0305@gmail.com">
//               <FiMail /> | <span>Email</span>
//             </a>
//             <a href=""></a>
//           </div>

//           <div className="footer-action-group">
//             {/* <p className="copyright-text">
//               <FaRegCopyright /> Copyrights {currentYear} | Designed & Built by
//               <a
//                 href="https://github.com/lakshan-beast"
//                 target="_blank"
//                 rel="noreferrer">
//                 Lakshan
//               </a>
//             </p> */}
//             <p className="copyright-text">
//               Copyright <FaRegCopyright /> {currentYear}
//               <span> SyncXel Web Solutions.</span> All rights reserved.
//             </p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import {
//   FiGithub,
//   FiLinkedin,
//   FiMail,
//   FiArrowUpRight,
//   FiArrowUp,
// } from "react-icons/fi";
// import { FaRegCopyright } from "react-icons/fa6";

// const fadeUp = {
//   hidden: { opacity: 0, y: 32 },
//   visible: (i = 0) => ({
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       delay: 0.12 * i,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   }),
// };

// export default function Footer() {
//   const currentYear = new Date().getFullYear();
//   const [time, setTime] = useState("");

//   useEffect(() => {
//     const formatter = new Intl.DateTimeFormat("en-GB", {
//       hour: "2-digit",
//       minute: "2-digit",
//       second: "2-digit",
//       hour12: false,
//       timeZone: "Asia/Colombo",
//     });

//     const updateTime = () => setTime(formatter.format(new Date()));

//     updateTime();
//     const interval = setInterval(updateTime, 1000);

//     return () => clearInterval(interval);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <footer
//       id="contact"
//       className="w-full border-nonenpm r border-white/10 bg-ink px-5 pt-20 pb-20 text-paper lg:px-[5%] lg:pt-24 lg:pb-12">
//       <div className="mx-auto flex min-h-[70vh] max-w-[1400px] flex-col justify-between">
//         {/* Top bar */}
//         <motion.div
//           variants={fadeUp}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.3 }}
//           custom={0}
//           className="flex items-center justify-between border-b border-white/10 pb-3">
//           <div className="flex items-center gap-3">
//             <span className="font-display text-2xl font-black tracking-widest uppercase">
//               Lakshan<span className="text-violet-brand">.</span>
//             </span>

//             <span className="hidden text-xs tracking-widest text-muted/60 lg:inline font-primary">
//               FRONTEND DEVELOPER
//             </span>
//           </div>

//           <button
//             type="button"
//             aria-label="Back to top"
//             onClick={scrollToTop}
//             className="group flex items-center gap-2.5 text-xs text-muted transition hover:text-paper">
//             <span className="hidden lg:inline font-primary">BACK TO TOP</span>

//             <span className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 transition group-hover:-translate-y-0.5 group-hover:border-violet-brand group-hover:text-violet-soft">
//               <FiArrowUp aria-hidden="true" className="text-sm" />
//             </span>
//           </button>
//         </motion.div>

//         {/* Main hero */}
//         <motion.div
//           variants={fadeUp}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.25 }}
//           custom={1}
//           className="my-14 lg:my-6">
//           <h2 className="font-display text-5xl leading-[0.92] font-black tracking-tighter uppercase sm:text-6xl lg:text-[5.8rem]">
//             Let&rsquo;s
//             <br />
//             Collaborate.
//             <br />
//             <span className="text-muted/40">Build your next idea.</span>
//           </h2>

//           <div className="mt-5 pb-5 grid grid-cols-1 gap-6 lg:grid-cols-1 border-t border-white/10">
//             <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between mt-6">
//               <div>
//                 <p className="mb-1.5 text-[0.65rem] tracking-[0.15em] text-muted/50 uppercase">
//                   Email Inquiry
//                 </p>

//                 <a
//                   href="mailto:lakshansandeepa0305@gmail.com"
//                   className="block text-sm break-all transition hover:text-violet-brand font-primary pl-2">
//                   lakshansandeepa0305@gmail.com
//                 </a>
//               </div>

//               <div className="mt-1.5 py-3 px-1 flex items-center gap-2 text-lg text-violet-brand font-primary">
//                 <span className="size-1.5 animate-pulse rounded-full bg-violet-brand shadow-[0_0_10px_#7c3aed]" />
//                 Available for Roles & Freelance
//               </div>

//               <div>
//                 <p className="mb-1.5 text-[0.65rem] tracking-[0.15em] text-muted/50 uppercase">
//                   Location & Status
//                 </p>

//                 <p className="text-sm pl-2 flex items-center gap-2 font-primary">
//                   Kandy, Sri Lanka 🇱🇰{" "}
//                 </p>

//                 <p className="mt-2 pl-2 text-xs text-muted  font-primary">
//                   Local time — {time}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Bottom bar */}
//         <motion.div
//           variants={fadeUp}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.3 }}
//           custom={2}
//           className="flex flex-col items-center gap-8 border-t border-white/10 pt-8 lg:flex-row lg:justify-between">
//           <div className="flex flex-wrap items-center justify-center gap-8 font-primary">
//             <a
//               href="https://github.com/lakshan-beast"
//               target="_blank"
//               rel="noreferrer"
//               className="flex items-center gap-2 text-sm text-muted transition hover:border-b hover:border-paper/50 hover:text-paper">
//               <FiGithub aria-hidden="true" className="text-base" />
//               <span className="hidden sm:inline">|</span>
//               <span>GitHub</span>
//             </a>

//             <a
//               href="https://www.linkedin.com/in/lakshan-sandeepa"
//               target="_blank"
//               rel="noreferrer"
//               className="flex items-center gap-2 text-sm text-muted transition hover:border-b hover:border-paper/50 hover:text-paper">
//               <FiLinkedin aria-hidden="true" className="text-base" />
//               <span className="hidden sm:inline">|</span>
//               <span>LinkedIn</span>
//             </a>

//             <a
//               href="mailto:lakshansandeepa0305@gmail.com"
//               className="flex items-center gap-2 text-sm text-muted transition hover:border-b hover:border-paper/50 hover:text-paper">
//               <FiMail aria-hidden="true" className="text-base" />
//               <span className="hidden sm:inline">|</span>
//               <span>Email</span>
//             </a>
//           </div>

//           <p className="flex items-center gap-1.5 text-xs text-muted/60 flex-wrap font-primary">
//             Copyright <FaRegCopyright /> {currentYear}
//             <span> SyncXel Web Solutions.</span>
//             <span className="items-center"> All rights reserved.</span>
//           </p>
//         </motion.div>
//       </div>
//     </footer>
//   );
// }

// import { FiArrowRight, FiArrowUp } from "react-icons/fi";
// import { OWNER_INFO } from "../data/portfolioData";

// export default function Footer({ onOpenHire, onCopyEmail }) {
//   return (
//     <footer id="contact" className="relative mt-10">
//       {/* Overlapping Architectural Cutout Straddling White Canvas & Dark Charcoal */}
//       <div className="max-w-full mx-auto px-6 md:px-12 relative z-20 -mb-16 md:-mb-20">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
//           <div className="pb-4 md:pb-24">
//             <p className="text-[10px] tracking-[0.22em] uppercase text-neutral-400 mb-2">
//               START A CONVERSATION
//             </p>
//             <button
//               onClick={onOpenHire}
//               className="group text-left font-display font-bold text-2xl sm:text-4xl tracking-[-0.03em] uppercase text-ink hover:opacity-65 transition inline-flex items-center gap-3">
//               LET’S BUILD SOMETHING
//               <br />
//               WORTH SHIPPING{" "}
//               <FiArrowRight className="text-2xl group-hover:translate-x-1.5 transition-transform" />
//             </button>
//           </div>

//           {/* High-Contrast Monochrome Sculpture Card Overlapping the Seam */}
//           <div className="w-56 sm:w-64 h-48 sm:h-56 bg-ink border border-white/20 shadow-2xl p-5 flex flex-col justify-between text-paper self-end">
//             <div className="flex justify-between items-center text-[9px] tracking-[0.2em] text-white/50 uppercase">
//               <span>EDITION // 2026</span>
//               <span>LK-KDY</span>
//             </div>
//             <svg viewBox="0 0 180 90" className="w-full h-20 my-auto">
//               <polygon
//                 points="20,80 65,15 110,80"
//                 fill="#FFFFFF"
//                 fillOpacity="0.92"
//               />
//               <polygon
//                 points="65,80 115,10 165,80"
//                 fill="#737373"
//                 fillOpacity="0.72"
//               />
//               <line
//                 x1="10"
//                 y1="80"
//                 x2="170"
//                 y2="80"
//                 stroke="#FFFFFF"
//                 strokeWidth="1"
//               />
//             </svg>
//             <div className="text-[9px] tracking-[0.22em] uppercase text-white/80 text-center">
//               SYNCXEL STUDIO SYSTEM
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Dark Charcoal Footer Block */}
//       <div className="bg-charcoal text-paper pt-28 pb-12 px-6 md:px-12">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-white/15 text-[10px] tracking-[0.18em] uppercase">
//             <div>
//               <p className="text-white/40 mb-3">STUDIO</p>
//               <ul className="space-y-2 text-white/85">
//                 <li>{OWNER_INFO.location}</li>
//                 <li>{OWNER_INFO.studioName}</li>
//                 <li>REMOTE WORLDWIDE</li>
//               </ul>
//             </div>
//             <div>
//               <p className="text-white/40 mb-3">CAPABILITIES</p>
//               <ul className="space-y-2 text-white/85">
//                 <li>WEB APPLICATIONS</li>
//                 <li>SYNCXEL UI PACKS</li>
//                 <li>MOTION INTERFACES</li>
//               </ul>
//             </div>
//             <div>
//               <p className="text-white/40 mb-3">CONTACT</p>
//               <ul className="space-y-2 text-white/85">
//                 <li>
//                   <button
//                     onClick={onOpenHire}
//                     className="hover:underline uppercase">
//                     BOOK A BUILD ↗
//                   </button>
//                 </li>
//                 <li>
//                   <button
//                     onClick={onCopyEmail}
//                     className="hover:underline uppercase">
//                     COPY EMAIL ↗
//                   </button>
//                 </li>
//               </ul>
//             </div>
//             <div>
//               <p className="text-white/40 mb-3">INDEX</p>
//               <ul className="space-y-2 text-white/85">
//                 <li>
//                   <a
//                     href={OWNER_INFO.github}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="hover:underline">
//                     GITHUB / LAKSHAN-BEAST
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href={OWNER_INFO.syncxelUrl}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="hover:underline">
//                     SYNCXEL STUDIO
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#top"
//                     className="hover:underline inline-flex items-center gap-1">
//                     BACK TO TOP <FiArrowUp />
//                   </a>
//                 </li>
//               </ul>
//             </div>
//           </div>

//           <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-[0.2em] uppercase text-white/40 text-center">
//             <span className="font-display font-bold text-base text-paper tracking-[-0.04em]">
//               {OWNER_INFO.brand}
//             </span>
//             <span>
//               © 2026 {OWNER_INFO.fullName} · {OWNER_INFO.studioName}
//             </span>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

import {
  FiArrowRight,
  FiArrowUp,
  FiArrowUpRight,
  FiLayers,
} from "react-icons/fi";
import {
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
  FaRedditAlien,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa6";
import { BiSupport } from "react-icons/bi";
import { TbBrandFiverr } from "react-icons/tb";

import { OWNER_INFO, SOCIAL_LINKS } from "../data/portfolioData";

const FOOTER_ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  reddit: FaRedditAlien,
  facebook: FaFacebookF,
  whatsapp: FaWhatsapp,
  whatsapp_business: BiSupport,
  syncxel: FiLayers,
  fiverr: TbBrandFiverr,
};

export default function Footer({ onOpenHire, onCopyEmail }) {
  return (
    <footer id="contact" className="relative mt-10">
      {/* Overlapping Architectural Cutout Straddling White Canvas & Dark Charcoal */}
      <div className="max-w-[1360px] mx-auto px-6 md:px-12 relative z-20 -mb-16 md:-mb-20">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="pb-4 md:pb-24">
            <p className="text-[10px] tracking-[0.22em] uppercase text-neutral-400 mb-2">
              START A CONVERSATION
            </p>
            <button
              onClick={onOpenHire}
              className="group text-left font-display font-bold text-2xl sm:text-4xl tracking-[-0.03em] uppercase text-ink hover:opacity-65 transition inline-flex items-center gap-3">
              LET’S BUILD SOMETHING
              <br />
              WORTH SHIPPING{" "}
              <FiArrowRight className="text-2xl group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

          {/* High-Contrast Monochrome Sculpture Card Overlapping the Seam */}
          <div className="w-56 sm:w-64 h-48 sm:h-56 bg-ink border border-white/20 shadow-2xl p-5 flex flex-col justify-between text-paper self-end">
            <div className="flex justify-between items-center text-[9px] tracking-[0.2em] text-white/50 uppercase">
              <span>EDITION // 2026</span>
              <span>LK-KDY</span>
            </div>
            <svg viewBox="0 0 180 90" className="w-full h-20 my-auto">
              <polygon
                points="20,80 65,15 110,80"
                fill="#FFFFFF"
                fillOpacity="0.92"
              />
              <polygon
                points="65,80 115,10 165,80"
                fill="#737373"
                fillOpacity="0.72"
              />
              <line
                x1="10"
                y1="80"
                x2="170"
                y2="80"
                stroke="#FFFFFF"
                strokeWidth="1"
              />
            </svg>
            <div className="text-[9px] tracking-[0.22em] uppercase text-white/80">
              SYNCXEL STUDIO SYSTEM
            </div>
          </div>
        </div>
      </div>

      {/* Dark Charcoal Footer Block */}
      <div className="bg-charcoal text-paper pt-28 pb-12 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-white/15 text-[10px] tracking-[0.18em] uppercase">
            <div>
              <p className="text-white/40 mb-3">STUDIO</p>
              <ul className="space-y-2 text-white/85">
                <li>{OWNER_INFO.location}</li>
                <li>{OWNER_INFO.studioName}</li>
                <li>REMOTE WORLDWIDE</li>
              </ul>
            </div>
            <div>
              <p className="text-white/40 mb-3">CAPABILITIES</p>
              <ul className="space-y-2 text-white/85">
                <li>WEB APPLICATIONS</li>
                <li>SYNCXEL UI PACKS</li>
                <li>LIVE STOREFRONT DEMOS</li>
              </ul>
            </div>
            <div>
              <p className="text-white/40 mb-3">DIRECT CONTACT</p>
              <ul className="space-y-2 text-white/85">
                <li>
                  <button
                    onClick={onOpenHire}
                    className="hover:underline uppercase">
                    EMAILJS INQUIRY ↗
                  </button>
                </li>
                <li>
                  <button
                    onClick={onCopyEmail}
                    className="hover:underline uppercase">
                    COPY EMAIL ↗
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-white/40 mb-3">NAVIGATION</p>
              <ul className="space-y-2 text-white/85">
                <li>
                  <a href="#work" className="hover:underline">
                    SELECTED WORK
                  </a>
                </li>
                <li>
                  <a href="#studio" className="hover:underline">
                    SYNCXEL STUDIO
                  </a>
                </li>
                <li>
                  <a
                    href="#top"
                    className="hover:underline inline-flex items-center gap-1">
                    BACK TO TOP <FiArrowUp />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Social Links Row */}
          <div className="py-6 border-b border-white/15 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[9px] tracking-[0.22em] uppercase text-white/40">
              SOCIAL & DEVELOPER PROFILES
            </span>
            <div className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((item) => {
                const Icon = FOOTER_ICON_MAP[item.id] || FiArrowUpRight;
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 border border-white/20 hover:border-white hover:bg-white hover:text-ink px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase transition">
                    <Icon className="text-xs" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-[0.2em] uppercase text-white/40">
            <span className="font-display font-bold text-base text-paper tracking-[-0.04em]">
              {OWNER_INFO.brand}
            </span>
            <span>
              © 2026 {OWNER_INFO.fullName} · {OWNER_INFO.studioName}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
