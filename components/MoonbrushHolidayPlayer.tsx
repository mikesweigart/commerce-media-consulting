"use client";

import { useRef, useState } from "react";

// Moonbrush holiday card, styled in Moonbrush's own brand (moonbrush.com):
// deep night blue, signal blue, peach and rust, Mona Sans + Space Grotesk.
const DEEP = "#0f232e";
const NIGHT = "#132b38";
const SIGNAL = "#b7d3e8";
const PEACH = "#f0b49f";
const RUST = "#a35139";
const RUST_HOVER = "#8e4430";
const MONA = "var(--font-mb-mona), 'Segoe UI', system-ui, sans-serif";
const GROTESK = "var(--font-mb-grotesk), 'Segoe UI', system-ui, sans-serif";
const MOONBRUSH = "https://moonbrush.com/";

const pill: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 12,
  minHeight: 48,
  padding: "0 24px",
  borderRadius: 999,
  fontFamily: GROTESK,
  fontWeight: 700,
  fontSize: 12.5,
  letterSpacing: "0.13em",
  textTransform: "uppercase",
  textDecoration: "none",
  whiteSpace: "nowrap",
  transition: "background .25s, border-color .25s",
};

export default function MoonbrushHolidayPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [hover, setHover] = useState(false);

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.muted = false;
    v.volume = 1;
    v.controls = true;
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
    setStarted(true);
    setEnded(false);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        overflow: "auto",
        background: `radial-gradient(ellipse 120% 80% at 50% 110%, #1b3544 0%, ${NIGHT} 40%, ${DEEP} 78%, #0a1922 100%)`,
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "clamp(20px,4vw,44px) clamp(16px,4vw,40px)",
      }}
    >
      <a href={MOONBRUSH} aria-label="Moonbrush home" style={{ display: "inline-block", lineHeight: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/moonbrush/wordmark-white.svg" alt="Moonbrush" style={{ width: "clamp(150px,18vw,210px)", height: "auto" }} />
      </a>

      <div style={{ flex: 1, minHeight: "clamp(18px,3.4vh,40px)" }} />

      <div style={{ width: "100%", maxWidth: 1120, textAlign: "center" }}>
        <div
          style={{
            position: "relative",
            aspectRatio: "16 / 9",
            borderRadius: 20,
            overflow: "hidden",
            background: DEEP,
            border: "1px solid rgba(183,211,232,.14)",
            boxShadow: "0 40px 120px -30px rgba(0,0,0,.7), 0 0 0 1px rgba(183,211,232,.08)",
          }}
        >
          <video
            ref={videoRef}
            src="/moonbrush/holiday.mp4"
            poster="/moonbrush/holiday-poster.jpg"
            muted
            autoPlay
            playsInline
            preload="auto"
            onEnded={() => setEnded(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />

          {(!started || ended) && (
            <button
              onClick={play}
              aria-label={ended ? "Watch again with sound" : "Play with sound"}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 18,
                background: "rgba(15,35,46,.42)",
                border: "none",
                cursor: "pointer",
                color: "#fff",
              }}
            >
              <span
                style={{
                  width: "clamp(62px,7.5vw,84px)",
                  height: "clamp(62px,7.5vw,84px)",
                  borderRadius: "50%",
                  background: RUST,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 14px 44px rgba(163,81,57,.45)",
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" style={{ marginLeft: 4 }}>
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span style={{ fontFamily: GROTESK, fontWeight: 700, fontSize: 13, letterSpacing: "0.22em", textTransform: "uppercase" }}>
                {ended ? "Watch again" : "Play with sound"}
              </span>
            </button>
          )}
        </div>

        <h1
          style={{
            fontFamily: MONA,
            fontWeight: 300,
            fontSize: "clamp(30px,4.2vw,52px)",
            lineHeight: 1.12,
            letterSpacing: "-0.012em",
            margin: "clamp(26px,4vw,40px) 0 0",
          }}
        >
          Happy Holidays from Moonbrush.
          <br />
          <span style={{ color: PEACH }}>Here&rsquo;s to a bright 2027.</span>
        </h1>

        <div
          style={{
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
            justifyContent: "center",
            marginTop: "clamp(22px,3vw,32px)",
          }}
        >
          <a
            href={MOONBRUSH}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
              ...pill,
              background: hover ? RUST_HOVER : RUST,
              border: `1px solid ${hover ? RUST_HOVER : RUST}`,
              color: "#fff",
            }}
          >
            Visit moonbrush.com
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M4 2.5h5.5V8M9.5 2.5L2.5 9.5" />
            </svg>
          </a>
          <a
            href="https://moonbrush.com/contact"
            style={{ ...pill, background: "transparent", border: "1px solid rgba(255,255,255,.7)", color: "#fff" }}
          >
            Start a conversation
          </a>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: "clamp(18px,3vh,36px)" }} />

      <div
        style={{
          fontFamily: GROTESK,
          fontWeight: 700,
          fontSize: 11.5,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: SIGNAL,
          opacity: 0.7,
        }}
      >
        Who could be moved, and why
      </div>
    </div>
  );
}
