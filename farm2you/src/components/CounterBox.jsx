import React, { useEffect, useRef, useState } from "react";
import "./styles/CounterBox.css";

/**
 * Props:
 *  - end (number) final value
 *  - suffix (string) e.g. "+"
 *  - label (string)
 *  - duration (ms) optional
 */
export default function CounterBox({ end = 1000, suffix = "+", label = "", duration = 1600 }) {
  const [value, setValue] = useState(0);
  const ref = useRef(false);

  useEffect(() => {
    // animate only once when component mounts
    if (ref.current) return;
    ref.current = true;

    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = easeOutCubic(progress);
      setValue(Math.floor(eased * end));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setValue(end);
      }
    };
    requestAnimationFrame(step);

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }
  }, [end, duration]);

  return (
    <div className="counter-box">
      <div className="counter-value">
        {value.toLocaleString()}
        {suffix}
      </div>
      <div className="counter-label">{label}</div>
    </div>
  );
}
