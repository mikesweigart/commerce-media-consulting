"use client";

import { useRef, useState } from "react";
import Link from "next/link";

const NAVY_TOP = "#0a1430";
const NAVY_BOTTOM = "#060d20";
const GOLD = "#c9a84c";
const GOLD_SOFT = "#dcc07e";
const CREAM = "#f5efe2";

export default function HappyHolidaysPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);

  const playWithSound = () => {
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

  const replay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.muted = false;
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
    setEnded(false);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: `linear-gradient(160deg, ${NAVY_TOP} 0%, ${NAVY_BOTTOM} 100%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(16px,4vw,40px)",
        overflow: "auto",
      }}
    >
      {/* soft vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 40%, rgba(201,168,76,.06) 0%, rgba(6,13,32,0) 55%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", width: "100%", maxWidth: 1120, textAlign: "center" }}>
        <div
          style={{
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            color: GOLD_SOFT,
            fontSize: "clamp(11px,1.5vw,13px)",
            letterSpacing: "0.34em",
            textTransform: "uppercase",
            fontWeight: 600,
            marginBottom: "clamp(14px,2.4vw,22px)",
          }}
        >
          Commerce Media Consulting Group
        </div>

        {/* video frame */}
        <div
          style={{
            position: "relative",
            borderRadius: 18,
            overflow: "hidden",
            border: "1px solid rgba(201,168,76,.35)",
            boxShadow: "0 30px 90px rgba(0,0,0,.55)",
            aspectRatio: "16 / 9",
            background: "#000",
          }}
        >
          <video
            ref={videoRef}
            src="/happyholidays.mp4"
            poster="/happyholidays-poster.jpg"
            muted
            autoPlay
            playsInline
            preload="auto"
            onEnded={() => setEnded(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />

          {/* play-with-sound overlay */}
          {!started && (
            <button
              onClick={playWithSound}
              aria-label="Play with sound"
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                background: "rgba(6,13,32,.42)",
                border: "none",
                cursor: "pointer",
                color: "#fff",
              }}
            >
              <span
                style={{
                  width: "clamp(64px,8vw,86px)",
                  height: "clamp(64px,8vw,86px)",
                  borderRadius: "50%",
                  background: GOLD,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 12px 40px rgba(201,168,76,.45)",
                }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="#1a1408" style={{ marginLeft: 4 }}>
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                  fontSize: "clamp(13px,1.8vw,16px)",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Play with sound
              </span>
            </button>
          )}

          {/* replay overlay */}
          {ended && (
            <button
              onClick={replay}
              aria-label="Replay"
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                background: "rgba(6,13,32,.55)",
                border: "none",
                cursor: "pointer",
                color: "#fff",
                fontFamily: "var(--font-inter), system-ui, sans-serif",
                fontSize: "clamp(13px,1.8vw,16px)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 4v6h6M23 20v-6h-6" />
                <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
              </svg>
              Replay
            </button>
          )}
        </div>

        {/* caption + CTA */}
        <div
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            color: "#fff",
            fontSize: "clamp(20px,2.8vw,30px)",
            lineHeight: 1.2,
            marginTop: "clamp(22px,3.4vw,34px)",
          }}
        >
          Happy Holidays from Don Knapp and the entire CMCG team.
        </div>
        <div
          style={{
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            color: "rgba(245,239,226,.75)",
            fontSize: "clamp(14px,1.8vw,17px)",
            marginTop: 10,
          }}
        >
          Wishing you a joyful season and a bold, successful new year.
        </div>

        <div
          style={{
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "clamp(22px,3vw,30px)",
          }}
        >
          <Link
            href="/book-a-call"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: GOLD,
              color: "#1a1408",
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(14px,1.7vw,16px)",
              padding: "14px 28px",
              borderRadius: 999,
              textDecoration: "none",
              boxShadow: "0 12px 34px rgba(201,168,76,.38)",
            }}
          >
            Book a 2027 strategy session
          </Link>
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              color: GOLD_SOFT,
              fontSize: "clamp(13px,1.6vw,15px)",
              letterSpacing: "0.1em",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Visit cmcgco.com
          </Link>
        </div>

        <div
          style={{
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            color: "rgba(245,239,226,.4)",
            fontSize: 12,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            marginTop: "clamp(20px,3vw,28px)",
          }}
        >
          <span style={{ color: CREAM, opacity: 0.6 }}>Strategy. Media. Results.</span>
        </div>
      </div>
    </div>
  );
}
