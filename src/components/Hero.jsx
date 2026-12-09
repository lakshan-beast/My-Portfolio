// import { motion } from "framer-motion";
// import MenuButton from "./MenuButton";

// const navLinks = [
//   { label: "About", href: "#about" },
//   { label: "Experience", href: "#experience" },
//   { label: "Projects", href: "#projects" },
//   { label: "Skills", href: "#skills" },
//   { label: "Contact", href: "#contact" },
// ];

// const fadeUp = {
//   hidden: { opacity: 0, y: 24 },
//   visible: (i = 0) => ({
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.8, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] },
//   }),
// };

// export default function Hero() {
//   return (
//     <section className="relative flex min-h-screen flex-col justify-between p-6 sm:p-10 lg:p-14">
//       <div className="flex items-start justify-between">
//         <motion.a
//           href="#top"
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           custom={0}
//           className="font-display text-lg font-bold tracking-tight">
//           Lakshan<span className="text-violet-brand">.</span>
//         </motion.a>

//         <motion.div
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           custom={1}
//           className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs tracking-wide sm:flex">
//           <span className="size-2 rounded-full bg-violet-brand" />
//           Available for 2026
//         </motion.div>
//       </div>

//       <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
//         <motion.div
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           custom={2}
//           className="max-w-2xl">
//           <p className="mb-4 text-sm tracking-[0.25em] text-muted uppercase">
//             Frontend Developer
//           </p>

//           <h1 className="font-display text-5xl leading-[1.05] font-extrabold sm:text-7xl lg:text-8xl">
//             Building clean,
//             <br />
//             interactive
//             <br />
//             <span className="text-violet-brand">web experiences.</span>
//           </h1>

//           <p className="mt-6 max-w-xl text-base text-muted sm:text-lg">
//             I design and build modern interfaces with React, Tailwind CSS and
//             Motion — focused on performance, detail and real user experience.
//           </p>

//           <div className="mt-8 flex flex-wrap items-center gap-4">
//             <a
//               href="#projects"
//               className="rounded-full bg-violet-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-soft">
//               View Projects
//             </a>

//             <a
//               href="#contact"
//               className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold transition hover:border-violet-brand hover:text-violet-soft">
//               Contact Me
//             </a>
//           </div>
//         </motion.div>

//         <motion.nav
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           custom={3}
//           className="hidden flex-col items-end gap-3 lg:flex">
//           {navLinks.map((link) => (
//             <a
//               key={link.label}
//               href={link.href}
//               className="group flex items-center gap-3 text-sm text-muted transition hover:text-paper">
//               {link.label}
//               <span className="h-px w-6 bg-white/20 transition-all group-hover:w-10 group-hover:bg-violet-brand" />
//             </a>
//           ))}
//         </motion.nav>
//       </div>

//       <MenuButton links={navLinks} />
//     </section>
//   );
// }

// import { useRef } from "react";
// import {
//   motion,
//   useMotionValue,
//   useSpring,
//   useMotionTemplate,
// } from "framer-motion";
// import MenuButton from "./MenuButton";
// import AmbientFall from "./AmbientFall";

// const navLinks = [
//   { label: "About", href: "#about" },
//   { label: "Experience", href: "#experience" },
//   { label: "Projects", href: "#projects" },
//   { label: "Skills", href: "#skills" },
//   { label: "Contact", href: "#contact" },
// ];

// const fadeUp = {
//   hidden: { opacity: 0, y: 28 },
//   visible: (i = 0) => ({
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       delay: 0.25 * i,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   }),
// };

// export default function Hero() {
//   const heroRef = useRef(null);

//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);

//   const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
//   const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

//   const spotlight = useMotionTemplate`
//     radial-gradient(540px circle at ${springX}px ${springY}px,
//     rgba(124, 58, 237, 0.36),
//     transparent 75%)
//   `;

//   const handleMouseMove = (event) => {
//     const rect = heroRef.current.getBoundingClientRect();
//     mouseX.set(event.clientX - rect.left);
//     mouseY.set(event.clientY - rect.top);
//   };

//   return (
//     <section
//       ref={heroRef}
//       onMouseMove={handleMouseMove}
//       className="relative flex min-h-screen flex-col justify-between overflow-hidden py-8 px-6 pb-18 sm:p-10 lg:p-16">
//       {/* Cursor spotlight */}
//       <motion.div
//         style={{ background: spotlight }}
//         className="pointer-events-none absolute inset-0"
//       />

//       <AmbientFall />

//       {/* Center outline name */}
//       <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
//         <motion.h2
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
//           className="font-display text-[18vw] leading-none font-black tracking-tighter text-transparent uppercase select-none sm:text-[15vw]"
//           style={{
//             WebkitTextStroke: "1px rgba(245, 245, 245, 0.45)",
//           }}>
//           Lakshan
//         </motion.h2>
//       </div>

//       {/* Top row */}
//       <div className="relative z-10 flex items-start justify-between">
//         <motion.a
//           href="#top"
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           custom={0}
//           className="font-display text-3xl font-bold tracking-tight">
//           Lakshan<span className="text-violet-brand">.</span>
//         </motion.a>

//         <motion.div
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           custom={1}
//           className="items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-wide backdrop-blur-md sm:flex font-primary">
//           <span className="size-2 rounded-full bg-violet-brand animate-pulse" />
//           Available for 2026
//         </motion.div>
//       </div>

//       {/* Bottom row */}
//       <div className="relative z-10 flex flex-col justify-between gap-12 lg:flex-row lg:items-end sm:bottom-12 lg:bottom-0">
//         <motion.div
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           custom={2}
//           className="max-w-2xl">
//           <p className="mb-4 text-sm tracking-[0.25em] text-muted uppercase">
//             Frontend Developer
//           </p>

//           <h1 className="font-display leading-none font-extrabold text-6xl sm:text-7xl lg:text-8xl">
//             Building clean,
//             <br />
//             interactive
//             <br />
//             <span className="text-violet-brand">web experiences.</span>
//           </h1>

//           <p className="mt-6 max-w-xl text-base text-muted sm:text-lg leading-4.5 font-primary font-normal">
//             I design and build modern interfaces with React, Tailwind CSS and
//             Framer Motion — focused on performance, detail and real user
//             experience.
//           </p>

//           <div className="mt-8 flex flex-wrap items-center gap-2.5 font-primary">
//             <a
//               href="#projects"
//               className="rounded-full bg-violet-brand px-6 py-3 text-sm text-white transition hover:bg-violet-soft focus-visible: outline-2 focus-visible: outline-offset-2 focus-visible:outline-emerald-600 duration-150">
//               View Projects
//             </a>

//             <a
//               href="#contact"
//               className="rounded-full border border-white/15 px-6 py-2.5 text-sm transition hover:border-violet-brand hover:text-violet-soft focus-visible: outline-2 outline-violet-700 focus-visible: outline-offset-2 focus-visible:outline-emerald-600">
//               Contact Me
//             </a>
//           </div>
//         </motion.div>

//         <motion.nav
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           transition={{ delay: 0.2 }}
//           custom={3}
//           className="hidden flex-col items-end gap-3 lg:flex">
//           {navLinks.map((link) => (
//             <a
//               key={link.label}
//               href={link.href}
//               className="group flex items-center gap-3 text-xl text-muted transition hover:text-paper">
//               {link.label}
//               <span className="h-px w-6 bg-white/20 transition-all group-hover:w-10 group-hover:bg-violet-brand" />
//             </a>
//           ))}
//         </motion.nav>
//       </div>

//       <MenuButton />
//     </section>
//   );
// }

import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiCopy } from "react-icons/fi";
import heroCutoutImg from "/hero.webp";
import { OWNER_INFO } from "../data/portfolioData";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export default function Hero({ onOpenHire, onCopyEmail }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative max-w-[1360px] mx-auto px-6 md:px-12 pt-8 md:pt-14 pb-16 md:pb-24 border-b border-hairline overflow-hidden">
      {/* Top Status & Live Availability Bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        className="flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-[0.22em] uppercase text-neutral-500 mb-6">
        <span>
          {OWNER_INFO.role} · {OWNER_INFO.location}
        </span>
        <div className="flex items-center gap-8 justify-between">
          <button
            onClick={onCopyEmail}
            className="hidden sm:inline-flex items-center gap-3 text-neutral-500 hover:text-ink transition uppercase">
            <FiCopy className="text-xs" /> {OWNER_INFO.email}
          </button>
          <span className="inline-flex items-center gap-4 text-ink font-semibold ">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ink opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-ink" />
            </span>
            {OWNER_INFO.availability}
          </span>
        </div>
      </motion.div>

      {/* Giant Overlapping Editorial Headline (JUUN.J "FUSION STYLE" layout) */}
      <div className="relative z-0 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          className="font-display font-bold text-4xl sm:text-7xl md:text-[5.8rem] lg:text-[6.8rem] leading-[0.92] tracking-[-0.04em] uppercase text-ink">
          CRAFTING INTERFACES
        </motion.h1>
      </div>

      {/* Center Monochrome Studio Portrait Cutout Overlapping Text */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.12, ease: EDITORIAL_EASE }}
        className="relative z-10 -mt-3 sm:-mt-7 md:-mt-8 max-w-[430px] mx-auto">
        <div className="hero-fade-mask relative aspect-[4/4.2] bg-paper overflow-hidden flex items-end justify-center">
          {!imgError ? (
            <img
              src={heroCutoutImg}
              alt="Lakshan Sandeepa — Frontend Engineer and Founder of Syncxel Studio"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top grayscale contrast-125 brightness-105 select-none"
            />
          ) : (
            <div className="w-full h-full border border-hairline bg-mist flex flex-col items-center justify-center p-8 text-center">
              <span className="font-display font-bold text-3xl tracking-tight uppercase">
                LAKSHAN.
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-500 mt-2">
                Place hero-cutout.webp in src/assets/
              </span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Lower Editorial Tagline & CTAs ("BEYOND THE EXPECTED") */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.24, ease: EDITORIAL_EASE }}
        className="relative z-20 -mt-6 sm:-mt-8 text-center max-w-xl mx-auto">
        <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.03em] uppercase text-ink mb-3">
          BEYOND THE EXPECTED
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-7">
          I’m{" "}
          <strong className="text-ink font-semibold">
            {OWNER_INFO.fullName}
          </strong>{" "}
          — crafting high-craft React applications, motion design systems, and
          commercial UI kits at{" "}
          <strong className="text-ink font-semibold">
            {OWNER_INFO.studioName}
          </strong>
          .
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href="#work"
            className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase border-b border-ink pb-1.5 hover:opacity-60 transition">
            EXPLORE ARCHIVE <FiArrowRight />
          </a>
          <button
            onClick={onOpenHire}
            className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-neutral-800 transition">
            BOOK A BUILD <FiArrowRight />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
