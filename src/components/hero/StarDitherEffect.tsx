"use client";

import type { ReactNode } from "react";
import { ShaderEffect, type Shader } from "@figma/expressive-components";
import {
  manifest,
  render,
  setup,
} from "@/lib/custom-effects/CodeComponentId_55a4ca852373c81b69803326c5af7aa5f1af580b_412";

// Figma "Dither" effect on the stars (nodes 568:1897-1899), params exactly as authored.
// Module scope keeps the array stable so the effect isn't re-set-up on re-render.
const shaders: Shader[] = [
  {
    setup,
    render,
    params: {
      algorithm: "Bayer 2x2",
      monoColor: { r: 1, g: 1, b: 1, a: 1 },
      contrast: 1,
      levels: 3,
      mono: false,
      brightness: 100,
      pixelSize: 1,
    },
    manifest,
  },
];

export default function StarDitherEffect({ children }: { children: ReactNode }) {
  return (
    <ShaderEffect className="hero-shader" shaders={shaders}>
      {children}
    </ShaderEffect>
  );
}
