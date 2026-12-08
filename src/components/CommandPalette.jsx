// import { useState, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   FiSearch,
//   FiArrowUpRight,
//   FiCopy,
//   FiBriefcase,
//   FiLayers,
//   FiFolder,
//   FiX,
// } from "react-icons/fi";
// import { PROJECTS, OWNER_INFO } from "../data/portfolioData";
// import { EDITORIAL_EASE } from "./MotionPrimitives";

// export default function CommandPalette({
//   isOpen,
//   onClose,
//   onSelectProject,
//   onOpenHire,
//   onCopyEmail,
// }) {
//   const [query, setQuery] = useState("");

//   const actions = useMemo(
//     () => [
//       {
//         id: "hire",
//         group: "STUDIO & ACTIONS",
//         label: "Hire Lakshan / Book a Syncxel Studio Build",
//         hint: "INQUIRY",
//         icon: FiBriefcase,
//         run: onOpenHire,
//       },
//       {
//         id: "syncxel",
//         group: "STUDIO & ACTIONS",
//         label: "Visit Syncxel Studio (UI Packs & Templates)",
//         hint: "EXTERNAL ↗",
//         icon: FiLayers,
//         run: () => {
//           window.open(OWNER_INFO.syncxelUrl, "_blank", "noopener,noreferrer");
//           onClose();
//         },
//       },
//       {
//         id: "copy-email",
//         group: "STUDIO & ACTIONS",
//         label: `Copy Email (${OWNER_INFO.email})`,
//         hint: "CLIPBOARD",
//         icon: FiCopy,
//         run: onCopyEmail,
//       },
//       {
//         id: "github",
//         group: "STUDIO & ACTIONS",
//         label: "Open GitHub Profile (@lakshan-beast)",
//         hint: "GITHUB ↗",
//         icon: FiArrowUpRight,
//         run: () => {
//           window.open(OWNER_INFO.github, "_blank", "noopener,noreferrer");
//           onClose();
//         },
//       },
//       ...PROJECTS.map((project) => ({
//         id: `proj-${project.id}`,
//         group: "CASE STUDIES",
//         label: `${project.id} — ${project.title}`,
//         hint: project.group,
//         icon: FiFolder,
//         run: () => onSelectProject(project),
//       })),
//     ],
//     [onOpenHire, onClose, onCopyEmail, onSelectProject],
//   );

//   const filtered = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     if (!q) return actions;
//     return actions.filter(
//       (item) =>
//         item.label.toLowerCase().includes(q) ||
//         item.hint.toLowerCase().includes(q) ||
//         item.group.toLowerCase().includes(q),
//     );
//   }, [actions, query]);

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4">
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={onClose}
//             className="fixed inset-0 bg-black/65 backdrop-blur-xs"
//           />

//           <motion.div
//             initial={{ opacity: 0, scale: 0.97, y: -12 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             exit={{ opacity: 0, scale: 0.97, y: -10 }}
//             transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
//             className="relative z-10 w-full max-w-xl bg-paper border border-ink shadow-2xl overflow-hidden">
//             {/* Search Input Header */}
//             <div className="flex items-center gap-3 px-4 py-3.5 border-b border-hairline">
//               <FiSearch className="text-neutral-400 text-base shrink-0" />
//               <input
//                 type="text"
//                 autoFocus
//                 value={query}
//                 onChange={(e) => setQuery(e.target.value)}
//                 placeholder="Search case studies, Syncxel Studio, or actions..."
//                 className="w-full text-xs sm:text-sm bg-transparent outline-none placeholder:text-neutral-400"
//               />
//               <button
//                 onClick={onClose}
//                 className="text-[10px] tracking-[0.18em] uppercase border border-hairline px-2 py-1 text-neutral-500 hover:text-ink hover:border-ink transition flex items-center gap-1">
//                 ESC <FiX />
//               </button>
//             </div>

//             {/* Results List */}
//             <div className="max-h-80 overflow-y-auto divide-y divide-hairline">
//               {filtered.length === 0 ? (
//                 <div className="py-10 text-center text-xs tracking-[0.16em] uppercase text-neutral-400">
//                   NO MATCHING COMMANDS FOUND
//                 </div>
//               ) : (
//                 filtered.map((item) => {
//                   const Icon = item.icon;
//                   return (
//                     <button
//                       key={item.id}
//                       onClick={item.run}
//                       className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-mist transition group">
//                       <div className="flex items-center gap-3 min-w-0">
//                         <Icon className="text-neutral-500 group-hover:text-ink shrink-0" />
//                         <span className="text-xs sm:text-sm font-medium text-ink truncate">
//                           {item.label}
//                         </span>
//                       </div>
//                       <span className="text-[9px] tracking-[0.2em] uppercase text-neutral-400 group-hover:text-ink ml-3 shrink-0">
//                         {item.hint}
//                       </span>
//                     </button>
//                   );
//                 })
//               )}
//             </div>

//             <div className="bg-mist px-4 py-2.5 border-t border-hairline flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-neutral-500">
//               <span>LAKSHAN. // COMMAND INDEX</span>
//               <span>CTRL + K TO TOGGLE</span>
//             </div>
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// }

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiArrowUpRight,
  FiCopy,
  FiBriefcase,
  FiLayers,
  FiFolder,
  FiX,
} from "react-icons/fi";
import { PROJECTS_DATA, OWNER_INFO } from "../data/portfolioData";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
  onOpenHire,
  onCopyEmail,
}) {
  const [query, setQuery] = useState("");

  const actions = useMemo(
    () => [
      {
        id: "hire",
        group: "STUDIO & ACTIONS",
        label: "Hire Lakshan / Book a Syncxel Studio Build",
        hint: "INQUIRY",
        icon: FiBriefcase,
        run: onOpenHire,
      },
      {
        id: "syncxel",
        group: "STUDIO & ACTIONS",
        label: "Visit Syncxel Studio (Free Components, UI Packs & Templates)",
        hint: "EXTERNAL ↗",
        icon: FiLayers,
        run: () => {
          window.open(OWNER_INFO.syncxelUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "copy-email",
        group: "STUDIO & ACTIONS",
        label: `Copy Email (${OWNER_INFO.email})`,
        hint: "CLIPBOARD",
        icon: FiCopy,
        run: onCopyEmail,
      },
      {
        id: "github",
        group: "STUDIO & ACTIONS",
        label: "Open GitHub Profile (@lakshan-beast)",
        hint: "GITHUB ↗",
        icon: FiArrowUpRight,
        run: () => {
          window.open(OWNER_INFO.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      ...PROJECTS_DATA.map((project) => ({
        id: `proj-${project.id}`,
        group: "CASE STUDIES",
        label: `${project.index} — ${project.title}`,
        hint: project.category.toUpperCase(),
        icon: FiFolder,
        run: () => onSelectProject(project),
      })),
    ],
    [onOpenHire, onClose, onCopyEmail, onSelectProject],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-xl bg-paper border border-ink shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-hairline">
              <FiSearch className="text-neutral-400 text-base shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search case studies, live demos, Syncxel Studio, or actions..."
                className="w-full text-xs sm:text-sm bg-transparent outline-none placeholder:text-neutral-400"
              />
              <button
                onClick={onClose}
                className="text-[10px] tracking-[0.18em] uppercase border border-hairline px-2 py-1 text-neutral-500 hover:text-ink hover:border-ink transition flex items-center gap-1">
                ESC <FiX />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-hairline">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs tracking-[0.16em] uppercase text-neutral-400">
                  NO MATCHING COMMANDS FOUND
                </div>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={item.run}
                      className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-mist transition group">
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon className="text-neutral-500 group-hover:text-ink shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-ink truncate">
                          {item.label}
                        </span>
                      </div>
                      <span className="text-[9px] tracking-[0.2em] uppercase text-neutral-400 group-hover:text-ink ml-3 shrink-0">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="bg-mist px-4 py-2.5 border-t border-hairline flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-neutral-500">
              <span>LAKSHAN. // COMMAND INDEX</span>
              <span>CTRL + K TO TOGGLE</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
