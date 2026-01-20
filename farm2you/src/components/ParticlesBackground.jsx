import React from "react";
import "./styles/Particles.css";

/**
 * Simple floating leaves / crop icons background.
 * Renders several absolutely positioned <span> elements that animate with CSS.
 */
export default function ParticlesBackground({ count = 12 }) {
  const leaves = Array.from({ length: count }, (_, i) => i + 1);
  return (
    <div className="particles-wrapper" aria-hidden="true">
      {leaves.map((n) => (
        <span key={n} className={`leaf leaf-${n % 6 + 1}`} />
      ))}
    </div>
  );

  
}
