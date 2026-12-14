"use client";

import React, { useEffect, useState } from "react";

type Phase = "dots" | "typing" | "holding" | "erasing";

interface StatusTypewriterProps {
  phrases: string[];
}

export function StatusTypewriter({ phrases }: StatusTypewriterProps) {
  const [phase, setPhase] = useState<Phase>("dots");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);

  // Reset animation cleanly when language/phrases change
  useEffect(() => {
    setPhase("dots");
    setPhraseIndex(0);
    setCharCount(0);
  }, [phrases]);

  useEffect(() => {
    if (!phrases.length) return;

    const currentPhrase = phrases[phraseIndex % phrases.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "dots") {
      timeout = setTimeout(() => {
        setCharCount(0);
        setPhase("typing");
      }, 1100);
    } else if (phase === "typing") {
      if (charCount < currentPhrase.length) {
        timeout = setTimeout(() => {
          setCharCount((prev) => prev + 1);
        }, 42);
      } else {
        timeout = setTimeout(() => {
          setPhase("holding");
        }, 120);
      }
    } else if (phase === "holding") {
      timeout = setTimeout(() => {
        setPhase("erasing");
      }, 2600);
    } else if (phase === "erasing") {
      if (charCount > 0) {
        timeout = setTimeout(() => {
          setCharCount((prev) => prev - 1);
        }, 24);
      } else {
        timeout = setTimeout(() => {
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
          setPhase("dots");
        }, 180);
      }
    }

    return () => clearTimeout(timeout);
  }, [phase, charCount, phraseIndex, phrases]);

  if (!phrases.length) return null;

  if (phase === "dots") {
    return (
      <span
        className="inline-flex items-center gap-1 h-4 px-0.5"
        aria-label="Digitando status"
      >
        <span className="w-1 h-1 rounded-full bg-current opacity-80 animate-bounce [animation-delay:0ms]" />
        <span className="w-1 h-1 rounded-full bg-current opacity-80 animate-bounce [animation-delay:150ms]" />
        <span className="w-1 h-1 rounded-full bg-current opacity-80 animate-bounce [animation-delay:300ms]" />
      </span>
    );
  }

  const currentPhrase = phrases[phraseIndex % phrases.length];
  const visibleText = currentPhrase.slice(0, charCount);

  return (
    <span className="inline-flex items-center h-4">
      <span>{visibleText}</span>
      <span
        aria-hidden="true"
        className={`ml-0.5 inline-block w-[1.5px] h-3.5 bg-current ${
          phase === "holding" ? "animate-pulse" : "opacity-90"
        }`}
      />
    </span>
  );
}
