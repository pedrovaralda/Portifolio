"use client";

import React from "react";
import { ArrowUp, Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ScrambleText } from "./ScrambleText";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { content } = useLanguage();
  const { footer, data } = content;
  const { personal, socials } = data;

  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const startY = window.scrollY;
    if (startY === 0) return;

    const duration = Math.min(900, Math.max(450, startY * 0.25));
    const startTime = performance.now();

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      window.scrollTo({ top: startY * (1 - eased), behavior: "instant" });

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  return (
    <footer className="border-t border-zinc-900 py-10 mt-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-zinc-600" />
          <span>
            © {currentYear} {personal.name}.
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2 py-1 rounded text-zinc-400 hover:text-black transition-all duration-150 hover-invert"
          >
            GitHub
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2 py-1 rounded text-zinc-400 hover:text-black transition-all duration-150 hover-invert"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={handleScrollToTop}
            className="group inline-flex items-center gap-1 px-2 py-1 rounded text-zinc-400 hover:text-black transition-all duration-150 hover-invert pl-2 border-l border-zinc-850 cursor-pointer"
            aria-label={footer.backToTop}
          >
            <span>
              <ScrambleText>{footer.backToTop}</ScrambleText>
            </span>
            <ArrowUp className="w-3 h-3 group-hover:text-black transition-colors" />
          </button>
        </div>
      </div>
    </footer>
  );
}
