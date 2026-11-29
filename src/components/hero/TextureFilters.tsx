"use client";

import { useEffect, useRef, useState } from "react";
import { FRAME } from "./design";

// Figma "Texture" effects re-created as SVG displacement filters:
//   letters: radius 5, noise size 15 · labels: radius 15, noise size 7
// SVG filter values are in CSS px, so they're rescaled to the artboard size.
const DEFAULT_SCALE = 900 / FRAME.w;

function Texture({
  id,
  radius,
  noiseSize,
  scale,
  seed,
}: {
  id: string;
  radius: number;
  noiseSize: number;
  scale: number;
  seed: number;
}) {
  const freq = Math.min(1, 1 / Math.max(noiseSize * scale, 0.01));
  return (
    <filter
      id={id}
      x="-10%"
      y="-10%"
      width="120%"
      height="120%"
      colorInterpolationFilters="sRGB"
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency={freq.toFixed(4)}
        numOctaves={2}
        seed={seed}
        result="noise"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="noise"
        scale={(radius * 2 * scale).toFixed(3)}
        xChannelSelector="R"
        yChannelSelector="G"
      />
    </filter>
  );
}

export function TextureFilters() {
  const ref = useRef<SVGSVGElement>(null);
  const [scale, setScale] = useState(DEFAULT_SCALE);

  useEffect(() => {
    const artboard = ref.current?.parentElement;
    if (!artboard) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / FRAME.w);
    });
    ro.observe(artboard);
    return () => ro.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: "absolute" }}
    >
      <defs>
        <Texture id="msc-texture-letter" radius={5} noiseSize={15} scale={scale} seed={7} />
        <Texture id="msc-texture-label" radius={15} noiseSize={7} scale={scale} seed={3} />
      </defs>
    </svg>
  );
}
