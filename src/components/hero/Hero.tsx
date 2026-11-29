/* eslint-disable @next/next/no-img-element -- static export, decorative design assets */
import type { CSSProperties } from "react";
import { site } from "@/lib/site";
import {
  FRAME,
  colors,
  labels,
  letters,
  starBackgrounds,
  stars,
  tagline,
  u,
} from "./design";
import { StarShader } from "./StarShader";
import { TextureFilters } from "./TextureFilters";
import "./hero.css";

const ratio = FRAME.w / FRAME.h;

/** Background layers of the Figma frame, scaled to cover the viewport. */
const backdropStyle = {
  "--bw": `max(100cqw, 100cqh * ${ratio})`,
  width: "var(--bw)",
  height: `calc(var(--bw) / ${ratio})`,
  left: "calc(50% - var(--bw) / 2)",
  top: `calc(50% - var(--bw) / ${ratio} / 2)`,
  backgroundImage: colors.gradient,
} as CSSProperties;

/** Foreground composition, scaled to fit inside the viewport. */
const artboardStyle = {
  "--aw": `min(100cqw, 100cqh * ${ratio})`,
  width: "var(--aw)",
  height: `calc(var(--aw) / ${ratio})`,
  left: "calc(50% - var(--aw) / 2)",
  top: `calc(50% - var(--aw) / ${ratio} / 2)`,
} as CSSProperties;

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-layer" style={backdropStyle} aria-hidden="true">
        <img
          src="/hero/halftone.jpg"
          alt=""
          className="hero-halftone"
          style={{ height: u(7299) }}
          decoding="async"
          fetchPriority="low"
          draggable={false}
        />
        {starBackgrounds.map(([x, y]) => (
          <div
            key={`${x}-${y}`}
            className="hero-cell"
            style={{
              left: u(x),
              top: u(y),
              width: u(1055),
              height: u(1045),
              backgroundColor: colors.starBackground,
            }}
          />
        ))}
        <img src="/hero/perspective-grid.svg" alt="" className="hero-grid" draggable={false} />
      </div>

      <div className="hero-layer" style={artboardStyle}>
        <TextureFilters />

        <h1 id="hero-title" className="hero-title">
          <span className="sr-only">
            {site.name} ({site.shortName})
          </span>
          <span aria-hidden="true">
            {letters.map((l, i) => (
              <span
                key={l.id}
                data-node-id={l.id}
                className="hero-slot hero-float"
                style={
                  {
                    left: u(l.x),
                    top: u(l.y),
                    width: u(l.w),
                    height: u(l.h),
                    "--i": i,
                    "--tilt": `${i % 2 ? -1.2 : 1.2}deg`,
                  } as CSSProperties
                }
              >
                <span
                  className="hero-letter"
                  style={{
                    transform: `rotate(${l.rotate}deg)`,
                    fontSize: u(2000),
                    filter: `url(#msc-texture-letter) drop-shadow(0 ${u(4)} ${u(4)} rgb(0 0 0 / 0.25))`,
                  }}
                >
                  {l.ch}
                </span>
              </span>
            ))}
            {labels.map((l) => (
              <span
                key={l.id}
                data-node-id={l.id}
                className="hero-slot"
                style={{
                  left: u(l.x),
                  top: u(l.y),
                  ...(l.w ? { width: u(l.w), height: u(l.h) } : {}),
                }}
              >
                <span
                  className="hero-label"
                  style={{
                    transform: l.rotate ? `rotate(${l.rotate}deg)` : undefined,
                    fontSize: u(250),
                    // 45px OUTSIDE stroke = 90px centered stroke painted beneath the fill.
                    WebkitTextStroke: `${u(90)} ${colors.labelStroke}`,
                  }}
                >
                  {l.text}
                </span>
              </span>
            ))}
          </span>
        </h1>

        {stars.map((s) => (
          <div
            key={s.id}
            data-node-id={s.id}
            aria-hidden="true"
            className="hero-starSlot"
            style={{ left: u(s.x), top: u(s.y), width: u(s.box), height: u(s.box) }}
          >
            <div
              className="hero-star"
              style={{ transform: `rotate(${s.rotate}deg)`, width: u(s.size), height: u(s.size) }}
            >
              {/* Figma "Dither" shader effect via @figma/expressive-components. */}
              <StarShader>
                <div className="hero-starInset">
                  <img src={s.src} alt="" className="hero-starImg" draggable={false} />
                </div>
              </StarShader>
            </div>
          </div>
        ))}

        <p
          className="hero-tagline"
          style={{ top: u(tagline.y), fontSize: `max(14px, ${u(tagline.fontSize)})` }}
        >
          {site.tagline}
        </p>
      </div>

      {/* Figma frame effect: monotone noise, black 10%, size 0.5 */}
      <div className="hero-noise" aria-hidden="true" />
    </section>
  );
}
