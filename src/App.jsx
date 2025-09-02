import React, { useRef, useEffect, useState } from "react";
import Presentation from "./Presentation";
import { Canvas } from "@react-three/fiber";
import Scene from "./Scene";
import { Environment } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef();
  const [quality, setQuality] = useState("high"); // high or low

  useEffect(() => {
    // Use GSAP ScrollTrigger to write a global CSS var that the R3F scene reads.
    ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        document.documentElement.style.setProperty(
          "--scroll-progress",
          String(self.progress)
        );
      },
    });

    // allow arrow key navigation: up/down -> scroll by viewport height
    const keyHandler = (e) => {
      if (e.key === "ArrowDown") window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
      if (e.key === "ArrowUp") window.scrollBy({ top: -window.innerHeight, behavior: "smooth" });
    };
    window.addEventListener("keydown", keyHandler);
    return () => {
      window.removeEventListener("keydown", keyHandler);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="app" ref={rootRef}>
      <div className="canvas-wrap" aria-hidden>
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          {/* optional environment for reflections */}
          <Environment preset="city" />
          <Scene quality={quality} />
        </Canvas>
      </div>

      <div className="slides">
        <div className="slide-list">
          <Presentation />
        </div>
      </div>

      <div className="controls" role="toolbar" aria-label="controls">
        <div className="button" onClick={() => setQuality((q) => (q === "high" ? "low" : "high"))}>
          Quality: {quality === "high" ? "High" : "Low"}
        </div>
        <div className="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Top</div>
      </div>

      <div className="footer-note">
        SNP Genotyping • built with React + R3F + GSAP • Sources: Illumina, GATK & Genomics reviews.
      </div>
    </div>
  );
}
