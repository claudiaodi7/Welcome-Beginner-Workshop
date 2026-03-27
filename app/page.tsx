"use client";

import type { CSSProperties } from "react";
import { useState } from "react";

const letters = "Claudia".split("");

const motionPresets = [
  { x: -88, y: -42, rotate: -18 },
  { x: -36, y: 68, rotate: 16 },
  { x: 42, y: -74, rotate: -20 },
  { x: 84, y: 34, rotate: 18 },
  { x: -56, y: 82, rotate: -15 },
  { x: 54, y: -36, rotate: 13 },
  { x: 96, y: 58, rotate: 20 },
];

export default function Home() {
  const [isBursting, setIsBursting] = useState(false);

  const handleNameClick = () => {
    setIsBursting(false);

    window.requestAnimationFrame(() => {
      setIsBursting(true);
      window.setTimeout(() => {
        setIsBursting(false);
      }, 1200);
    });
  };

  return (
    <main className="single-page">
      <div className="background-orb background-orb-left" aria-hidden="true" />
      <div className="background-orb background-orb-right" aria-hidden="true" />
      <div className="background-grid" aria-hidden="true" />
      <section className="single-hero">
        <p className="single-eyebrow">Developer Portfolio</p>
        <button
          type="button"
          className={`name-button${isBursting ? " is-bursting" : ""}`}
          onClick={handleNameClick}
          aria-label="Animate the name Claudia"
        >
          <h1 className="interactive-name">
            {letters.map((letter, index) => (
              <span
                className="name-letter"
                key={`${letter}-${index}`}
                style={
                  {
                    "--offset-x": `${motionPresets[index].x}px`,
                    "--offset-y": `${motionPresets[index].y}px`,
                    "--rotate": `${motionPresets[index].rotate}deg`,
                    "--delay": `${index * 45}ms`,
                    "--float-delay": `${index * 180}ms`,
                  } as CSSProperties
                }
              >
                {letter}
              </span>
            ))}
          </h1>
        </button>
        <p className="single-description">
          Click my name and watch the letters move. I build clean, modern, and
          focused web experiences.
        </p>
      </section>
      <p className="contact-number">My Contact: 000.000.000</p>
    </main>
  );
}
