"use client";

import Image from "next/image";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { contact } from "@/data/portfolio";

const navigation = ["About", "Projects", "Experience", "Skills", "Pricing", "Contact"];

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const closeOutside = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setIsOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="site-nav" aria-label="Primary navigation" ref={navRef}>
      <a className="wordmark" href="#home" aria-label="Gihan Bandara home" onClick={closeMenu}><Image src="/icon.svg" alt="" width={36} height={36} /> Gihan Bandara</a>
      <div className="desktop-nav">
        {navigation.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
      </div>
      <a className="nav-resume" href={contact.resumeHref} target="_blank" rel="noreferrer">Résumé <Download aria-hidden="true" size={14} /></a>
      <button
        className="mobile-nav-button"
        type="button"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.span key={isOpen ? "close" : "menu"} initial={{ opacity: 0, rotate: reduceMotion ? 0 : -20 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: reduceMotion ? 0 : 20 }} transition={{ duration: reduceMotion ? 0.01 : 0.16 }}>
            {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </motion.span>
        </AnimatePresence>
      </button>
      <AnimatePresence>
        {isOpen ? (
          <>
            <motion.button className="mobile-nav-backdrop" type="button" aria-label="Close navigation" onClick={closeMenu} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.01 : 0.24 }} />
            <motion.div
              className="mobile-nav-panel mobile-nav-panel-controlled"
              id="mobile-navigation"
              initial={{ opacity: 0, y: reduceMotion ? 0 : -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {navigation.map((item, index) => (
                <motion.a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu} initial={{ opacity: 0, x: reduceMotion ? 0 : -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reduceMotion ? 0 : index * 0.035 }}>{item}</motion.a>
              ))}
              <a href={contact.resumeHref} target="_blank" rel="noreferrer" onClick={closeMenu}>Résumé</a>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </nav>
  );
}
