import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiSend } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { OWNER_INFO } from "../data/portfolioData";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export default function HireDrawer({
  isOpen,
  defaultService = "Custom Web Application",
  onClose,
  onSuccess,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(defaultService);
  const [timeline, setTimeline] = useState("2–4 Weeks");
  const [brief, setBrief] = useState("");

  useEffect(() => {
    setService(defaultService);
  }, [defaultService]);

  const serviceOptions = [
    "Custom Web Application",
    "Editorial Brand Website",
    "Syncxel Studio UI Pack / Template",
    "Frontend Engineering Contract",
  ];

  const timelineOptions = [
    "Urgent (< 2 Weeks)",
    "2–4 Weeks",
    "1–2 Months",
    "Flexible",
  ];

  const buildFormattedMessage = () =>
    `Hi Lakshan,\n\nName: ${name || "Prospective Client"}\nEmail: ${email || "N/A"}\nScope: ${service}\nTimeline: ${timeline}\n\nProject Brief:\n${brief}`;

  const handleEmailDispatch = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Syncxel Studio Inquiry] ${service} — ${name}`,
    );
    const body = encodeURIComponent(buildFormattedMessage());
    window.open(
      `mailto:${OWNER_INFO.email}?subject=${subject}&body=${body}`,
      "_blank",
    );
    onSuccess();
    onClose();
  };

  const handleWhatsAppDispatch = () => {
    const text = encodeURIComponent(buildFormattedMessage());
    window.open(
      `https://wa.me/${OWNER_INFO.whatsappNumber}?text=${text}`,
      "_blank",
    );
    onSuccess();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-2xl bg-paper border-l border-ink h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-hairline pb-4 mb-6">
                <div>
                  <span className="text-[9px] tracking-[0.22em] uppercase text-neutral-400 block">
                    SYNCXEL STUDIO // BOOKING
                  </span>
                  <h3 className="font-display font-bold text-2xl uppercase tracking-tight">
                    INITIATE A BUILD
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 border border-hairline hover:border-ink px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase transition">
                  CLOSE <FiX />
                </button>
              </div>

              <form onSubmit={handleEmailDispatch} className="space-y-7">
                {/* Service Selection */}
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-2">
                    01 // ENGAGEMENT TYPE
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {serviceOptions.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setService(opt)}
                        className={`text-left px-3 py-2.5 text-[11px] border transition ${
                          service === opt
                            ? "border-ink bg-ink text-paper font-medium"
                            : "border-hairline text-neutral-700 hover:border-ink"
                        }`}>
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Timeline Selection */}
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-2">
                    02 // TARGET TIMELINE
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {timelineOptions.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setTimeline(t)}
                        className={`px-3 py-1.5 text-[10px] tracking-[0.14em] uppercase border transition ${
                          timeline === t
                            ? "border-ink bg-ink text-paper font-semibold"
                            : "border-hairline text-neutral-600 hover:border-ink"
                        }`}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1.5">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Perera"
                      className="w-full border border-hairline focus:border-ink px-3.5 py-2.5 text-xs outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1.5">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full border border-hairline focus:border-ink px-3.5 py-2.5 text-xs outline-none transition"
                    />
                  </div>
                </div>

                {/* Brief */}
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1.5">
                    03 // PROJECT BRIEF *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Describe your product, website goals, or Syncxel Studio UI requirements..."
                    className="w-full border border-hairline focus:border-ink px-3.5 py-2.5 text-xs outline-none transition"
                  />
                </div>

                {/* Dispatch Buttons */}
                <div className="pt-2 space-y-2.5">
                  <button
                    type="submit"
                    className="w-full bg-ink text-paper py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-neutral-800 transition flex items-center justify-center gap-2">
                    <FiSend /> SEND VIA EMAIL
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsAppDispatch}
                    className="w-full border border-ink text-ink py-3 text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-mist transition flex items-center justify-center gap-2">
                    <FaWhatsapp className="text-sm" /> FAST DISPATCH VIA
                    WHATSAPP
                  </button>
                </div>
              </form>
            </div>

            <div className="pt-6 border-t border-hairline text-[9px] tracking-[0.2em] uppercase text-neutral-400 flex justify-between">
              <span>{OWNER_INFO.studioName}</span>
              <span>RESPONSE TIME &lt; 24H</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
