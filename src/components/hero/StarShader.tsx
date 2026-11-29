"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore, type ReactNode } from "react";

// Loaded only where it can run, so other browsers never download the shader code.
const StarDitherEffect = dynamic(() => import("./StarDitherEffect"), {
  ssr: false,
});

/**
 * ShaderEffect needs WebGPU plus HTML-in-Canvas. It draws its children inside a
 * <canvas>, and those children are invisible until the GPU runtime has started
 * (or failed and fallen back). To avoid stars blinking in or going missing:
 *  - the plain star is always rendered (also in the static HTML), and
 *  - where the APIs exist, the shader canvas is layered exactly on top of it.
 *    It's transparent until it draws; then the dithered star covers the plain one.
 */
function supportsShaderEffect() {
  return (
    "gpu" in navigator &&
    typeof HTMLCanvasElement !== "undefined" &&
    ("requestPaint" in HTMLCanvasElement.prototype ||
      "onpaint" in HTMLCanvasElement.prototype)
  );
}

const subscribe = () => () => {};

export function StarShader({ children }: { children: ReactNode }) {
  const supported = useSyncExternalStore(subscribe, supportsShaderEffect, () => false);
  return (
    <>
      {children}
      {supported && <StarDitherEffect>{children}</StarDitherEffect>}
    </>
  );
}
