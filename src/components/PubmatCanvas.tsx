/* eslint-disable @next/next/no-img-element */
"use client";

import React, { forwardRef } from "react";
import { Globe, Mail } from "lucide-react";
import { BrandThemeId, CANVAS_FORMATS, PubmatData } from "@/types/pubmat";

interface PubmatCanvasProps {
  data: PubmatData;
}

const DISPLAY_FONT =
  "var(--font-jakarta), var(--font-inter), system-ui, sans-serif";
const MONO_FONT =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';

interface StudioPalette {
  bg: string;
  ink: string;
  muted: string;
  accent: string;
  accentInk: string;
  secondaryAccent: string;
  rule: string;
  ruleStrong: string;
  surface: string;
  gridLine: string;
  ghostInk: string;
  stampBg: string;
  stampInk: string;
  plateBg: string;
  glowTileA: string;
  glowTileB: string;
  isLight: boolean;
}

const palettes: Record<BrandThemeId, StudioPalette> = {
  midnight: {
    bg: "#050914",
    ink: "#FFFFFF",
    muted: "#9FB0CB",
    accent: "#FACC15",
    accentInk: "#050914",
    secondaryAccent: "#2563EB",
    rule: "rgba(255, 255, 255, 0.14)",
    ruleStrong: "rgba(255, 255, 255, 0.4)",
    surface: "rgba(9, 17, 38, 0.78)",
    gridLine: "rgba(255, 255, 255, 0.075)",
    ghostInk: "rgba(37, 99, 235, 0.24)",
    stampBg: "#FACC15",
    stampInk: "#050914",
    plateBg: "#0A142B",
    glowTileA:
      "radial-gradient(circle at 35% 35%, rgba(59,130,246,0.92), rgba(29,78,216,0.55) 55%, rgba(5,9,20,0.2) 100%)",
    glowTileB:
      "radial-gradient(circle at 65% 45%, rgba(250,204,21,0.88), rgba(234,179,8,0.42) 55%, rgba(5,9,20,0.2) 100%)",
    isLight: false,
  },
  navy: {
    bg: "#0A1A40",
    ink: "#FFFFFF",
    muted: "#C4D6F5",
    accent: "#FACC15",
    accentInk: "#0A1A40",
    secondaryAccent: "#3B82F6",
    rule: "rgba(255, 255, 255, 0.18)",
    ruleStrong: "rgba(255, 255, 255, 0.48)",
    surface: "rgba(6, 15, 38, 0.72)",
    gridLine: "rgba(255, 255, 255, 0.085)",
    ghostInk: "rgba(250, 204, 21, 0.18)",
    stampBg: "#FACC15",
    stampInk: "#0A1A40",
    plateBg: "#07122E",
    glowTileA:
      "radial-gradient(circle at 40% 40%, rgba(96,165,250,0.88), rgba(37,99,235,0.48) 55%, rgba(10,26,64,0.2) 100%)",
    glowTileB:
      "radial-gradient(circle at 60% 50%, rgba(250,204,21,0.85), rgba(245,158,11,0.38) 58%, rgba(10,26,64,0.2) 100%)",
    isLight: false,
  },
  royal: {
    bg: "#12369C",
    ink: "#FFFFFF",
    muted: "#DBEAFE",
    accent: "#FACC15",
    accentInk: "#0A1633",
    secondaryAccent: "#60A5FA",
    rule: "rgba(255, 255, 255, 0.22)",
    ruleStrong: "rgba(255, 255, 255, 0.56)",
    surface: "rgba(10, 28, 84, 0.72)",
    gridLine: "rgba(255, 255, 255, 0.1)",
    ghostInk: "rgba(255, 255, 255, 0.16)",
    stampBg: "#FACC15",
    stampInk: "#0A1633",
    plateBg: "#0A226B",
    glowTileA:
      "radial-gradient(circle at 35% 35%, rgba(147,197,253,0.9), rgba(37,99,235,0.5) 58%, rgba(18,54,156,0.2) 100%)",
    glowTileB:
      "radial-gradient(circle at 60% 45%, rgba(250,204,21,0.9), rgba(234,179,8,0.45) 55%, rgba(18,54,156,0.2) 100%)",
    isLight: false,
  },
  editorial: {
    bg: "#F6F5F0",
    ink: "#070E20",
    muted: "#42506A",
    accent: "#1D4ED8",
    accentInk: "#FFFFFF",
    secondaryAccent: "#FACC15",
    rule: "rgba(7, 14, 32, 0.14)",
    ruleStrong: "rgba(7, 14, 32, 0.68)",
    surface: "rgba(255, 255, 255, 0.86)",
    gridLine: "rgba(7, 14, 32, 0.065)",
    ghostInk: "rgba(29, 78, 216, 0.12)",
    stampBg: "#FACC15",
    stampInk: "#070E20",
    plateBg: "#0A1633",
    glowTileA:
      "radial-gradient(circle at 40% 40%, rgba(37,99,235,0.42), rgba(59,130,246,0.18) 60%, rgba(246,245,240,0) 100%)",
    glowTileB:
      "radial-gradient(circle at 50% 50%, rgba(250,204,21,0.6), rgba(250,204,21,0.2) 60%, rgba(246,245,240,0) 100%)",
    isLight: true,
  },
};

const TEMPLATE_META: Record<
  PubmatData["template"],
  { index: string; label: string; coord: string }
> = {
  officer: { index: "01", label: "OFFICER PROFILE", coord: "YUP-01" },
  dpblast: { index: "02", label: "DP BLAST FRAME", coord: "DP-26" },
  recruitment: { index: "03", label: "OPEN POSITIONS", coord: "REC-03" },
  event: { index: "04", label: "PUBLIC EVENT", coord: "EVT-04" },
  advisory: { index: "05", label: "OFFICIAL NOTICE", coord: "ADV-05" },
  spotlight: { index: "06", label: "LEADER SPOTLIGHT", coord: "QUO-06" },
  birthday: { index: "07", label: "CELEBRATION", coord: "BDY-07" },
};

const parseVacancyLine = (line: string) => {
  const parts = line.split("|").map((p) => p.trim());
  return {
    title: parts[0] || "",
    badge: parts[1] || "OPEN SLOT",
    description: parts[2] || "",
  };
};

// Crisp viewfinder corner brackets (⌜ ⌝ ⌞ ⌟)
function CornerBrackets({
  color,
  size = 18,
  offset = 12,
}: {
  color: string;
  size?: number;
  offset?: number;
}) {
  const stroke = `2px solid ${color}`;
  return (
    <>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: `${offset}px`,
          left: `${offset}px`,
          width: `${size}px`,
          height: `${size}px`,
          borderTop: stroke,
          borderLeft: stroke,
          pointerEvents: "none",
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: `${offset}px`,
          right: `${offset}px`,
          width: `${size}px`,
          height: `${size}px`,
          borderTop: stroke,
          borderRight: stroke,
          pointerEvents: "none",
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: `${offset}px`,
          left: `${offset}px`,
          width: `${size}px`,
          height: `${size}px`,
          borderBottom: stroke,
          borderLeft: stroke,
          pointerEvents: "none",
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: `${offset}px`,
          right: `${offset}px`,
          width: `${size}px`,
          height: `${size}px`,
          borderBottom: stroke,
          borderRight: stroke,
          pointerEvents: "none",
        }}
      />
    </>
  );
}

const PubmatCanvas = forwardRef<HTMLDivElement, PubmatCanvasProps>(
  ({ data }, ref) => {
    const format =
      CANVAS_FORMATS.find((f) => f.id === data.format) ?? CANVAS_FORMATS[0];
    const theme = palettes[data.theme];
    const meta = TEMPLATE_META[data.template];

    const isLandscape = format.id === "landscape";
    const isPortrait = format.id === "portrait";
    const isStory = format.id === "story";
    const isPortraitTemplate =
      data.template === "spotlight" ||
      data.template === "birthday" ||
      data.template === "officer" ||
      data.template === "dpblast";
    const isStackedPortrait = isPortrait || isStory;

    const padX = isLandscape ? 42 : isStory ? 60 : isPortrait ? 52 : 48;
    const padY = isLandscape ? 32 : isStory ? 64 : isPortrait ? 44 : 40;

    const highlightItems = data.highlights
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const scaleText = (base: number) => Math.round(base * (data.headlineScale || 1));

    const displaySize = scaleText(
      isLandscape
        ? isPortraitTemplate
          ? 40
          : 58
        : isStory
        ? isPortraitTemplate
          ? 56
          : 92
        : isPortrait
        ? isPortraitTemplate
          ? 46
          : 78
        : isPortraitTemplate
        ? 40
        : 72
    );

    // Oversized portrait plate dimensions for Spotlight & Birthday
    const portraitBox = isLandscape
      ? { width: 410, height: 432 }
      : isStory
      ? { width: 956, height: 930 }
      : isPortrait
      ? { width: 976, height: 640 }
      : { width: 500, height: 655 };

    const accentRuleColor = data.theme === "editorial" ? "#FACC15" : theme.accent;

    // BACKGROUND ENGINE — switches cleanly between Bento Grid, Editorial Poster, and Swiss Clean
    const renderVisualBackdrop = () => {
      if (data.visualStyle === "bento-grid") {
        const cols = isLandscape ? 9 : 7;
        const rows = isLandscape ? 5 : isStory ? 11 : isPortrait ? 8 : 7;
        const total = cols * rows;

        // Deterministic luminous glow tiles on edges (clean center for readability)
        const glowA = new Set([1, cols - 2, cols * 2, total - cols + 1, total - 1]);
        const glowB = new Set([cols - 1, cols * 3 - 1, total - cols * 2]);
        const crosshairs = new Set([cols + 1, cols * 2 - 1, total - cols - 2]);

        return (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              display: "grid",
              gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
              zIndex: 2,
              pointerEvents: "none",
            }}
          >
            {Array.from({ length: total }).map((_, idx) => {
              const hasGlowA = data.showAmbientGlow && glowA.has(idx);
              const hasGlowB = data.showAmbientGlow && glowB.has(idx);
              const hasCrosshair = data.showDotGrid && crosshairs.has(idx);
              return (
                <div
                  key={idx}
                  style={{
                    position: "relative",
                    borderRight: data.showDotGrid
                      ? `1px solid ${theme.gridLine}`
                      : "none",
                    borderBottom: data.showDotGrid
                      ? `1px solid ${theme.gridLine}`
                      : "none",
                    background: hasGlowA
                      ? theme.glowTileA
                      : hasGlowB
                      ? theme.glowTileB
                      : "transparent",
                  }}
                >
                  {hasCrosshair && (
                    <span
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        fontFamily: MONO_FONT,
                        fontSize: "20px",
                        fontWeight: 300,
                        color: theme.muted,
                        opacity: 0.45,
                      }}
                    >
                      +
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        );
      }

      if (data.visualStyle === "editorial-poster") {
        return (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 2,
              pointerEvents: "none",
              overflow: "hidden",
            }}
          >
            {/* Architectural Wireframe Rings (YES-O / Editorial inspired) */}
            {data.showDotGrid && (
              <>
                <div
                  style={{
                    position: "absolute",
                    top: "-110px",
                    right: "-90px",
                    width: isLandscape ? "380px" : "460px",
                    height: isLandscape ? "380px" : "460px",
                    borderRadius: "9999px",
                    borderTop: `1.5px solid ${theme.ruleStrong}`,
                    borderRight: `1.5px solid ${theme.ruleStrong}`,
                    borderBottom: `1.5px solid ${theme.ruleStrong}`,
                    borderLeft: `1.5px solid ${theme.ruleStrong}`,
                    opacity: 0.45,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "120px",
                    left: "-120px",
                    width: isLandscape ? "320px" : "400px",
                    height: isLandscape ? "320px" : "400px",
                    borderRadius: "9999px",
                    borderTop: `1.5px solid ${theme.rule}`,
                    borderRight: `1.5px solid ${theme.rule}`,
                    borderBottom: `1.5px solid ${theme.rule}`,
                    borderLeft: `1.5px solid ${theme.rule}`,
                  }}
                />
                {/* Vertical Editorial Guide Rule */}
                <div
                  style={{
                    position: "absolute",
                    top: "12%",
                    bottom: "12%",
                    left: "88px",
                    width: "1px",
                    background: theme.rule,
                  }}
                />
              </>
            )}

            {/* Ambient Stage Spotlight */}
            {data.showAmbientGlow && (
              <>
                <div
                  style={{
                    position: "absolute",
                    top: "-120px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "760px",
                    height: "520px",
                    borderRadius: "9999px",
                    background: theme.isLight
                      ? "radial-gradient(circle, rgba(29,78,216,0.12) 0%, transparent 70%)"
                      : "radial-gradient(circle, rgba(37,99,235,0.42) 0%, transparent 70%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "-140px",
                    right: "-100px",
                    width: "520px",
                    height: "520px",
                    borderRadius: "9999px",
                    background:
                      "radial-gradient(circle, rgba(250,204,21,0.22) 0%, transparent 70%)",
                  }}
                />
              </>
            )}
          </div>
        );
      }

      // Swiss Clean Column Grid
      if (!data.showDotGrid) return null;
      const colCount = isLandscape ? 12 : 6;
      return (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${padX}px`,
            right: `${padX}px`,
            display: "grid",
            gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))`,
            pointerEvents: "none",
            zIndex: 2,
          }}
        >
          {Array.from({ length: colCount }).map((_, idx) => (
            <div
              key={idx}
              style={{
                borderLeft: `1px solid ${theme.gridLine}`,
                borderRight:
                  idx === colCount - 1 ? `1px solid ${theme.gridLine}` : "none",
              }}
            />
          ))}
        </div>
      );
    };

    const renderPhotoPlaceholder = (label: string, size = 180) => (
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "18px",
          background: theme.plateBg,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "24px",
            bottom: "24px",
            left: "50%",
            width: "1px",
            background: "rgba(255,255,255,0.08)",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "24px",
            right: "24px",
            top: "50%",
            height: "1px",
            background: "rgba(255,255,255,0.08)",
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: `${size}px`,
            height: `${size}px`,
            borderRadius: "9999px",
            overflow: "hidden",
            borderTop: "2.5px solid rgba(250, 204, 21, 0.72)",
            borderRight: "2.5px solid rgba(250, 204, 21, 0.72)",
            borderBottom: "2.5px solid rgba(250, 204, 21, 0.72)",
            borderLeft: "2.5px solid rgba(250, 204, 21, 0.72)",
            background: "#050914",
          }}
        >
          <img
            src={data.logoUrl}
            alt="YUP-O Official Logo"
            crossOrigin="anonymous"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: "scale(1.06)",
            }}
          />
        </div>
        <span
          style={{
            position: "relative",
            zIndex: 2,
            fontFamily: MONO_FONT,
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.62)",
            background: theme.plateBg,
            padding: "4px 12px",
          }}
        >
          {label}
        </span>
      </div>
    );

    const renderEditorialPlate = (isBirthday: boolean) => (
      <div
        style={{
          width: `${portraitBox.width}px`,
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: `${portraitBox.width}px`,
            height: `${portraitBox.height}px`,
            overflow: "hidden",
            background: theme.plateBg,
            borderTop: `1px solid ${theme.ruleStrong}`,
            borderRight: `1px solid ${theme.ruleStrong}`,
            borderBottom: `4px solid ${accentRuleColor}`,
            borderLeft: `1px solid ${theme.ruleStrong}`,
          }}
        >
          {data.photoUrl ? (
            <img
              src={data.photoUrl}
              alt={data.personName || "Featured Portrait"}
              crossOrigin="anonymous"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: data.photoPosition,
                transform: `scale(${data.photoZoom || 1})`,
                transformOrigin:
                  data.photoPosition === "top"
                    ? "center top"
                    : data.photoPosition === "bottom"
                    ? "center bottom"
                    : "center center",
                display: "block",
              }}
            />
          ) : (
            renderPhotoPlaceholder("UPLOAD PORTRAIT", isLandscape ? 140 : 185)
          )}

          {data.visualStyle === "bento-grid" && (
            <CornerBrackets color={accentRuleColor} size={22} offset={14} />
          )}
        </div>

        <div
          style={{
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            borderBottom: `1px solid ${theme.rule}`,
            fontFamily: MONO_FONT,
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: theme.muted,
          }}
        >
          <span>
            {meta.coord} — {isBirthday ? "HONOREE" : "FEATURED LEADER"}
          </span>
          <span style={{ color: theme.accent }}>
            {isBirthday && data.date ? data.date : "YUP-O TABUK"}
          </span>
        </div>
      </div>
    );

    // =========================================================================
    // SPECIAL FULL-BLEED LAYOUT: DP BLAST FRAME (1:1 PROFILE PIC OPTIMIZED)
    // =========================================================================
    if (data.template === "dpblast") {
      const frameSize = isLandscape
        ? 440
        : isStory
        ? 860
        : isPortrait
        ? 840
        : 710;

      return (
        <div
          ref={ref}
          style={{
            width: `${format.width}px`,
            height: `${format.height}px`,
            background: theme.bg,
            color: theme.ink,
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            paddingTop: `${padY}px`,
            paddingRight: `${padX}px`,
            paddingBottom: `${padY}px`,
            paddingLeft: `${padX}px`,
            boxSizing: "border-box",
            fontFamily: "var(--font-inter), system-ui, sans-serif",
          }}
          className="select-none"
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "10px",
              background:
                "linear-gradient(90deg, #1D4ED8 0%, #FACC15 50%, #1D4ED8 100%)",
              zIndex: 25,
            }}
          />

          {renderVisualBackdrop()}

          {/* Decorative Diagonal Color Ribbons in Corners (Original YUP-O Energy) */}
          {data.showAmbientGlow && (
            <>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "26px",
                  right: "-64px",
                  width: "260px",
                  height: "18px",
                  background: accentRuleColor,
                  transform: "rotate(35deg)",
                  zIndex: 4,
                  pointerEvents: "none",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "96px",
                  left: "-70px",
                  width: "260px",
                  height: "16px",
                  background: theme.secondaryAccent,
                  transform: "rotate(35deg)",
                  zIndex: 4,
                  pointerEvents: "none",
                }}
              />
            </>
          )}

          {data.showFrameBorder && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                bottom: "20px",
                left: "20px",
                borderTop: `1px solid ${theme.rule}`,
                borderRight: `1px solid ${theme.rule}`,
                borderBottom: `1px solid ${theme.rule}`,
                borderLeft: `1px solid ${theme.rule}`,
                zIndex: 4,
                pointerEvents: "none",
              }}
            />
          )}

          {/* Top Bar */}
          <header
            style={{
              position: "relative",
              zIndex: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "18px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "9999px",
                  overflow: "hidden",
                  borderTop: `2.5px solid ${accentRuleColor}`,
                  borderRight: `2.5px solid ${accentRuleColor}`,
                  borderBottom: `2.5px solid ${accentRuleColor}`,
                  borderLeft: `2.5px solid ${accentRuleColor}`,
                  background: "#050914",
                  flexShrink: 0,
                }}
              >
                <img
                  src={data.logoUrl}
                  alt="YUP-O Logo"
                  crossOrigin="anonymous"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: "scale(1.06)",
                  }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: "26px",
                    fontWeight: 900,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    textTransform: "uppercase",
                  }}
                >
                  YUP-<span style={{ color: theme.accent }}>O</span>
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: theme.muted,
                    marginTop: "4px",
                  }}
                >
                  TABUK CITY, KALINGA
                </div>
              </div>
            </div>

            {data.eyebrow && (
              <div
                style={{
                  background: theme.stampBg,
                  color: theme.stampInk,
                  fontFamily: MONO_FONT,
                  fontSize: "14px",
                  fontWeight: 900,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  padding: "8px 16px",
                }}
              >
                {data.eyebrow}
              </div>
            )}
          </header>

          {/* Center Oversized DP Portrait Stage */}
          <div
            style={{
              position: "relative",
              zIndex: 12,
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "18px 0",
            }}
          >
            <div
              style={{
                position: "relative",
                width: `${frameSize}px`,
                height: `${frameSize}px`,
                background: theme.plateBg,
                borderTop: `2px solid ${theme.ruleStrong}`,
                borderRight: `2px solid ${theme.ruleStrong}`,
                borderBottom: `6px solid ${accentRuleColor}`,
                borderLeft: `2px solid ${theme.ruleStrong}`,
                overflow: "hidden",
                boxShadow: "0 30px 70px rgba(0,0,0,0.5)",
              }}
            >
              {data.photoUrl ? (
                <img
                  src={data.photoUrl}
                  alt={data.personName || "DP Blast Portrait"}
                  crossOrigin="anonymous"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: data.photoPosition,
                    transform: `scale(${data.photoZoom || 1})`,
                    transformOrigin:
                      data.photoPosition === "top"
                        ? "center top"
                        : data.photoPosition === "bottom"
                        ? "center bottom"
                        : "center center",
                    display: "block",
                  }}
                />
              ) : (
                renderPhotoPlaceholder("UPLOAD YOUR PHOTO", 200)
              )}

              {/* Subtle Bottom Scrim for Floating Name Tag */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(5,9,20,0) 64%, rgba(5,9,20,0.82) 100%)",
                  pointerEvents: "none",
                }}
              />

              <CornerBrackets color={accentRuleColor} size={26} offset={16} />

              {/* Floating Name / Role Tag */}
              {(data.personName || data.personRole) && (
                <div
                  style={{
                    position: "absolute",
                    left: "24px",
                    right: "24px",
                    bottom: "22px",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    gap: "16px",
                    color: "#FFFFFF",
                  }}
                >
                  <div>
                    {data.personName && (
                      <div
                        style={{
                          fontFamily: DISPLAY_FONT,
                          fontSize: `${scaleText(34)}px`,
                          fontWeight: 900,
                          letterSpacing: "-0.03em",
                          lineHeight: 1.02,
                          textTransform: "uppercase",
                          textShadow: "0 4px 16px rgba(0,0,0,0.65)",
                        }}
                      >
                        {data.personName}
                      </div>
                    )}
                    {data.personRole && (
                      <div
                        style={{
                          fontFamily: MONO_FONT,
                          fontSize: "14px",
                          fontWeight: 800,
                          letterSpacing: "0.16em",
                          textTransform: "uppercase",
                          color: "#FACC15",
                          marginTop: "6px",
                        }}
                      >
                        {data.personRole}
                      </div>
                    )}
                  </div>

                  {data.termLabel && (
                    <span
                      style={{
                        background: "#FACC15",
                        color: "#050914",
                        fontFamily: MONO_FONT,
                        fontSize: "15px",
                        fontWeight: 900,
                        letterSpacing: "0.1em",
                        padding: "6px 14px",
                        flexShrink: 0,
                      }}
                    >
                      {data.termLabel}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Bottom DP Campaign Banner */}
          <footer
            style={{
              position: "relative",
              zIndex: 12,
              background: theme.surface,
              borderTop: `2px solid ${accentRuleColor}`,
              borderRight: `1px solid ${theme.rule}`,
              borderBottom: `1px solid ${theme.rule}`,
              borderLeft: `1px solid ${theme.rule}`,
              padding: "18px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: `${scaleText(30)}px`,
                  fontWeight: 900,
                  letterSpacing: "-0.035em",
                  lineHeight: 1,
                  textTransform: "uppercase",
                }}
              >
                {data.headline}{" "}
                {data.accentWord && (
                  <span style={{ color: theme.accent }}>{data.accentWord}</span>
                )}
              </div>
              {data.body && (
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: theme.muted,
                    marginTop: "6px",
                  }}
                >
                  {data.body}
                </div>
              )}
            </div>

            {data.footerLink && (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "9px 16px",
                  background: theme.stampBg,
                  color: theme.stampInk,
                  fontFamily: MONO_FONT,
                  fontSize: "13px",
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                <Globe size={15} />
                <span>{data.footerLink}</span>
              </div>
            )}
          </footer>
        </div>
      );
    }

    // =========================================================================
    // SPECIAL FULL-STAGE LAYOUT: OFFICER INTRO PUBMAT (YES-O / GRADUATING STYLE)
    // =========================================================================
    if (data.template === "officer") {
      const backdropWord = (data.backdropText || "YUP-O").toUpperCase();
      const backdropFontSize = isLandscape
        ? 180
        : isStory
        ? 290
        : isPortrait
        ? 265
        : 245;

      const stageHeight = isLandscape
        ? 455
        : isStory
        ? 1120
        : isPortrait
        ? 790
        : 620;

      return (
        <div
          ref={ref}
          style={{
            width: `${format.width}px`,
            height: `${format.height}px`,
            background: theme.bg,
            color: theme.ink,
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            paddingTop: `${padY}px`,
            paddingRight: `${padX}px`,
            paddingBottom: `${padY}px`,
            paddingLeft: `${padX}px`,
            boxSizing: "border-box",
            fontFamily: "var(--font-inter), system-ui, sans-serif",
          }}
          className="select-none"
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "10px",
              background: accentRuleColor,
              zIndex: 25,
            }}
          />

          {renderVisualBackdrop()}

          {data.showFrameBorder && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                bottom: "20px",
                left: "20px",
                borderTop: `1px solid ${theme.rule}`,
                borderRight: `1px solid ${theme.rule}`,
                borderBottom: `1px solid ${theme.rule}`,
                borderLeft: `1px solid ${theme.rule}`,
                zIndex: 4,
                pointerEvents: "none",
              }}
            />
          )}

          {/* Top Masthead */}
          <header
            style={{
              position: "relative",
              zIndex: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
              paddingBottom: "16px",
              borderBottom: `1.5px solid ${theme.ruleStrong}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div
                style={{
                  width: isLandscape ? "56px" : "66px",
                  height: isLandscape ? "56px" : "66px",
                  borderRadius: "9999px",
                  overflow: "hidden",
                  borderTop: `2px solid ${accentRuleColor}`,
                  borderRight: `2px solid ${accentRuleColor}`,
                  borderBottom: `2px solid ${accentRuleColor}`,
                  borderLeft: `2px solid ${accentRuleColor}`,
                  background: "#050914",
                  flexShrink: 0,
                }}
              >
                <img
                  src={data.logoUrl}
                  alt="YUP-O Logo"
                  crossOrigin="anonymous"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: "scale(1.06)",
                  }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: isLandscape ? "22px" : "26px",
                    fontWeight: 900,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    textTransform: "uppercase",
                  }}
                >
                  YUP-<span style={{ color: theme.accent }}>O</span>
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: theme.muted,
                    marginTop: "5px",
                  }}
                >
                  YOUTH UNITED FOR PEACE • TABUK CITY
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              {data.eyebrow && (
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: "12px",
                    fontWeight: 800,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: theme.muted,
                  }}
                >
                  {data.eyebrow}
                </span>
              )}
              {data.termLabel && (
                <span
                  style={{
                    background: theme.stampBg,
                    color: theme.stampInk,
                    fontFamily: MONO_FONT,
                    fontSize: "15px",
                    fontWeight: 900,
                    letterSpacing: "0.12em",
                    padding: "6px 14px",
                  }}
                >
                  {data.termLabel}
                </span>
              )}
            </div>
          </header>

          {/* Officer Editorial Center Stage */}
          <main
            style={{
              position: "relative",
              zIndex: 12,
              flex: 1,
              display: "flex",
              flexDirection: isLandscape ? "row" : "column",
              alignItems: "center",
              justifyContent: "center",
              gap: isLandscape ? "40px" : "0px",
              minHeight: 0,
              margin: "16px 0",
            }}
          >
            {/* Giant Monumental Backdrop Word (Behind the Officer Frame) */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: isLandscape ? "10px" : "24px",
                left: "50%",
                transform: "translateX(-50%)",
                fontFamily: DISPLAY_FONT,
                fontSize: `${backdropFontSize}px`,
                fontWeight: 900,
                letterSpacing: "-0.06em",
                lineHeight: 0.85,
                whiteSpace: "nowrap",
                color: theme.ghostInk,
                zIndex: 1,
                pointerEvents: "none",
              }}
            >
              {backdropWord}
            </div>

            {/* Layered Architectural Backplates (Graduating Officer Style) */}
            {!isLandscape && (
              <>
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "76px",
                    left: "24px",
                    width: "210px",
                    height: "240px",
                    background: theme.surface,
                    borderTop: `1px solid ${theme.ruleStrong}`,
                    borderRight: `1px solid ${theme.ruleStrong}`,
                    borderBottom: `1px solid ${theme.ruleStrong}`,
                    borderLeft: `4px solid ${accentRuleColor}`,
                    zIndex: 2,
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: "11px",
                      fontWeight: 800,
                      letterSpacing: "0.2em",
                      color: theme.accent,
                    }}
                  >
                    {meta.coord}
                  </span>
                  <div
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: "24px",
                      fontWeight: 900,
                      lineHeight: 0.96,
                      letterSpacing: "-0.03em",
                      textTransform: "uppercase",
                      color: theme.ink,
                    }}
                  >
                    {data.headline}
                    <span style={{ display: "block", color: theme.accent }}>
                      {data.accentWord}
                    </span>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "120px",
                    right: "24px",
                    width: "190px",
                    height: "170px",
                    background: theme.surface,
                    borderTop: `1px solid ${theme.rule}`,
                    borderRight: `1px solid ${theme.rule}`,
                    borderBottom: `1px solid ${theme.rule}`,
                    borderLeft: `1px solid ${theme.rule}`,
                    zIndex: 2,
                    padding: "18px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    textAlign: "right",
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: "12px",
                      fontWeight: 700,
                      lineHeight: 1.45,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: theme.muted,
                    }}
                  >
                    {data.body}
                  </span>
                </div>
              </>
            )}

            {/* Main Oversized Officer Portrait Container */}
            <div
              style={{
                position: "relative",
                zIndex: 5,
                width: isLandscape ? "420px" : isStory ? "760px" : "640px",
                height: `${stageHeight}px`,
                background: theme.plateBg,
                borderTop: `2px solid ${theme.ruleStrong}`,
                borderRight: `2px solid ${theme.ruleStrong}`,
                borderBottom: `5px solid ${accentRuleColor}`,
                borderLeft: `2px solid ${theme.ruleStrong}`,
                overflow: "hidden",
                boxShadow: "0 32px 75px rgba(0, 0, 0, 0.55)",
                flexShrink: 0,
              }}
            >
              {data.photoUrl ? (
                <img
                  src={data.photoUrl}
                  alt={data.personName || "YUP-O Officer"}
                  crossOrigin="anonymous"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: data.photoPosition,
                    transform: `scale(${data.photoZoom || 1})`,
                    transformOrigin:
                      data.photoPosition === "top"
                        ? "center top"
                        : data.photoPosition === "bottom"
                        ? "center bottom"
                        : "center center",
                    display: "block",
                  }}
                />
              ) : (
                renderPhotoPlaceholder("UPLOAD OFFICER PHOTO", 190)
              )}

              <CornerBrackets color={accentRuleColor} size={24} offset={16} />

              {/* Bottom Nameplate Overlay for Portrait/Square/Story */}
              {!isLandscape && (
                <>
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(5,9,20,0) 56%, rgba(5,9,20,0.92) 100%)",
                      pointerEvents: "none",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: "28px",
                      right: "28px",
                      bottom: "24px",
                      color: "#FFFFFF",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        display: "inline-block",
                        background: "#FACC15",
                        color: "#050914",
                        fontFamily: MONO_FONT,
                        fontSize: "14px",
                        fontWeight: 900,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        padding: "6px 16px",
                        marginBottom: "12px",
                      }}
                    >
                      {data.personRole || "EXECUTIVE OFFICER"}
                    </div>

                    <div
                      style={{
                        fontFamily: DISPLAY_FONT,
                        fontSize: `${scaleText(isStory ? 54 : 46)}px`,
                        fontWeight: 900,
                        letterSpacing: "-0.035em",
                        lineHeight: 0.96,
                        textTransform: "uppercase",
                        textShadow: "0 4px 20px rgba(0,0,0,0.7)",
                      }}
                    >
                      {data.personName || "OFFICER NAME"}
                    </div>

                    {data.personAffiliation && (
                      <div
                        style={{
                          fontFamily: MONO_FONT,
                          fontSize: "14px",
                          fontWeight: 700,
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: "#CBD5E1",
                          marginTop: "10px",
                        }}
                      >
                        {data.personAffiliation}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Side Editorial Details Block on Landscape 16:9 */}
            {isLandscape && (
              <div
                style={{
                  position: "relative",
                  zIndex: 6,
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "18px",
                  padding: "28px 32px",
                  background: theme.surface,
                  borderTop: `1px solid ${theme.rule}`,
                  borderRight: `1px solid ${theme.rule}`,
                  borderBottom: `1px solid ${theme.rule}`,
                  borderLeft: `6px solid ${accentRuleColor}`,
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    alignSelf: "flex-start",
                    background: theme.stampBg,
                    color: theme.stampInk,
                    fontFamily: MONO_FONT,
                    fontSize: "13px",
                    fontWeight: 900,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    padding: "6px 14px",
                  }}
                >
                  {data.personRole || "EXECUTIVE OFFICER"}
                </div>

                <h1
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: `${scaleText(54)}px`,
                    fontWeight: 900,
                    letterSpacing: "-0.04em",
                    lineHeight: 0.94,
                    textTransform: "uppercase",
                    margin: 0,
                  }}
                >
                  {data.personName || "OFFICER NAME"}
                </h1>

                {data.personAffiliation && (
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: "14px",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: theme.accent,
                    }}
                  >
                    {data.personAffiliation}
                  </div>
                )}

                {data.body && (
                  <p
                    style={{
                      margin: 0,
                      paddingTop: "14px",
                      borderTop: `1px solid ${theme.rule}`,
                      fontSize: "18px",
                      lineHeight: 1.48,
                      color: theme.muted,
                    }}
                  >
                    {data.body}
                  </p>
                )}
              </div>
            )}
          </main>

          {/* Bottom Colophon */}
          <footer
            style={{
              position: "relative",
              zIndex: 12,
              paddingTop: "14px",
              borderTop: `1.5px solid ${theme.ruleStrong}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <div style={{ display: "inline-flex", alignItems: "center", gap: "12px" }}>
              <Mail size={17} style={{ color: theme.accent, flexShrink: 0 }} />
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  color: theme.ink,
                }}
              >
                {data.footerEmail}
              </span>
            </div>

            {data.footerLink && (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "9px 18px",
                  background: theme.stampBg,
                  color: theme.stampInk,
                  fontFamily: MONO_FONT,
                  fontSize: "14px",
                  fontWeight: 900,
                  letterSpacing: "0.04em",
                }}
              >
                <Globe size={16} />
                <span>{data.footerLink}</span>
              </div>
            )}
          </footer>
        </div>
      );
    }

    // =========================================================================
    // STANDARD MULTI-TEMPLATE STAGE: RECRUITMENT, EVENT, ADVISORY, SPOTLIGHT, BIRTHDAY
    // =========================================================================
    return (
      <div
        ref={ref}
        style={{
          width: `${format.width}px`,
          height: `${format.height}px`,
          background: theme.bg,
          color: theme.ink,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingTop: `${padY}px`,
          paddingRight: `${padX}px`,
          paddingBottom: `${padY}px`,
          paddingLeft: `${padX}px`,
          boxSizing: "border-box",
          fontFamily: "var(--font-inter), system-ui, sans-serif",
        }}
        className="select-none"
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "10px",
            background: accentRuleColor,
            zIndex: 25,
          }}
        />

        {/* Background Photography (Event, Advisory, Recruitment) */}
        {data.photoUrl && !isPortraitTemplate && (
          <>
            <img
              src={data.photoUrl}
              alt="Background"
              crossOrigin="anonymous"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: data.photoPosition,
                transform: `scale(${data.photoZoom || 1})`,
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: theme.isLight
                  ? `rgba(246, 245, 240, ${Math.min(
                      0.96,
                      data.photoOverlayOpacity / 100 + 0.08
                    )})`
                  : `rgba(5, 9, 20, ${Math.min(
                      0.96,
                      data.photoOverlayOpacity / 100 + 0.06
                    )})`,
                zIndex: 1,
              }}
            />
          </>
        )}

        {renderVisualBackdrop()}

        {data.showFrameBorder && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              bottom: "20px",
              left: "20px",
              borderTop: `1px solid ${theme.rule}`,
              borderRight: `1px solid ${theme.rule}`,
              borderBottom: `1px solid ${theme.rule}`,
              borderLeft: `1px solid ${theme.rule}`,
              zIndex: 4,
              pointerEvents: "none",
            }}
          />
        )}

        {/* 1. MASTHEAD */}
        <header
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            paddingBottom: isLandscape ? "14px" : "18px",
            borderBottom: `1.5px solid ${theme.ruleStrong}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: isLandscape ? "56px" : "66px",
                height: isLandscape ? "56px" : "66px",
                borderRadius: "9999px",
                overflow: "hidden",
                borderTop: `2px solid ${accentRuleColor}`,
                borderRight: `2px solid ${accentRuleColor}`,
                borderBottom: `2px solid ${accentRuleColor}`,
                borderLeft: `2px solid ${accentRuleColor}`,
                background: "#050914",
                flexShrink: 0,
              }}
            >
              <img
                src={data.logoUrl}
                alt="YUP-O Logo"
                crossOrigin="anonymous"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: "scale(1.06)",
                }}
              />
            </div>

            <div>
              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: isLandscape ? "22px" : "26px",
                  fontWeight: 900,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.0,
                  textTransform: "uppercase",
                }}
              >
                YUP-<span style={{ color: theme.accent }}>O</span>
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: isLandscape ? "11px" : "12px",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: theme.muted,
                  marginTop: "5px",
                }}
              >
                YOUTH UNITED FOR PEACE • TABUK CITY
              </div>
            </div>
          </div>

          <div
            style={{
              textAlign: "right",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "4px",
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: theme.muted,
              }}
            >
              {meta.coord} // {meta.label}
            </span>
            {data.eyebrow && (
              <span
                style={{
                  background: theme.stampBg,
                  color: theme.stampInk,
                  fontFamily: MONO_FONT,
                  fontSize: isLandscape ? "12px" : "13px",
                  fontWeight: 900,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  padding: "5px 12px",
                }}
              >
                {data.eyebrow}
              </span>
            )}
          </div>
        </header>

        {/* 2. PRIMARY CONTENT STAGE */}
        <main
          style={{
            position: "relative",
            zIndex: 10,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: isPortraitTemplate ? "center" : "space-between",
            paddingTop: isLandscape ? "18px" : isStory ? "42px" : "26px",
            paddingBottom: isLandscape ? "18px" : isStory ? "42px" : "26px",
            minHeight: 0,
          }}
        >
          {/* RECRUITMENT / OFFICER VACANCIES */}
          {data.template === "recruitment" && (
            <>
              <div
                style={{
                  position: "relative",
                  padding:
                    data.visualStyle === "bento-grid"
                      ? isLandscape
                        ? "22px 26px"
                        : "30px 34px"
                      : "0px",
                  background:
                    data.visualStyle === "bento-grid"
                      ? theme.surface
                      : "transparent",
                  borderTop:
                    data.visualStyle === "bento-grid"
                      ? `1px solid ${theme.rule}`
                      : "none",
                  borderRight:
                    data.visualStyle === "bento-grid"
                      ? `1px solid ${theme.rule}`
                      : "none",
                  borderBottom:
                    data.visualStyle === "bento-grid"
                      ? `1px solid ${theme.rule}`
                      : "none",
                  borderLeft:
                    data.visualStyle === "bento-grid"
                      ? `1px solid ${theme.rule}`
                      : "none",
                }}
              >
                {data.visualStyle === "bento-grid" && (
                  <CornerBrackets color={accentRuleColor} size={18} offset={10} />
                )}
                <h1
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: `${displaySize}px`,
                    fontWeight: 900,
                    lineHeight: 0.91,
                    letterSpacing: "-0.045em",
                    textTransform: "uppercase",
                    margin: 0,
                  }}
                >
                  {data.headline}
                  {data.accentWord && (
                    <span
                      style={{
                        display: "block",
                        color: theme.accent,
                        marginTop: "6px",
                      }}
                    >
                      {data.accentWord}
                    </span>
                  )}
                </h1>
                {data.body && (
                  <p
                    style={{
                      marginTop: isLandscape ? "12px" : "20px",
                      marginBottom: 0,
                      fontSize: isLandscape ? "17px" : isStory ? "24px" : "20px",
                      lineHeight: 1.46,
                      color: theme.muted,
                      maxWidth: "88%",
                    }}
                  >
                    {data.body}
                  </p>
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: isLandscape ? "14px" : "18px",
                }}
              >
                {highlightItems.length > 0 && (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        isLandscape && highlightItems.length === 2
                          ? "repeat(2, minmax(0, 1fr))"
                          : "1fr",
                      gap: "14px",
                    }}
                  >
                    {highlightItems.map((line, idx) => {
                      const role = parseVacancyLine(line);
                      return (
                        <div
                          key={idx}
                          style={{
                            position: "relative",
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "20px",
                            padding: isLandscape ? "18px 22px" : "22px 26px",
                            background: theme.surface,
                            borderTop: `1px solid ${theme.rule}`,
                            borderRight: `1px solid ${theme.rule}`,
                            borderBottom: `1px solid ${theme.rule}`,
                            borderLeft: `5px solid ${accentRuleColor}`,
                          }}
                        >
                          <span
                            style={{
                              fontFamily: MONO_FONT,
                              fontSize: isLandscape ? "26px" : "34px",
                              fontWeight: 900,
                              lineHeight: 0.95,
                              color: theme.accent,
                              minWidth: "46px",
                            }}
                          >
                            0{idx + 1}
                          </span>
                          <div style={{ flex: 1 }}>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "12px",
                                flexWrap: "wrap",
                              }}
                            >
                              <span
                                style={{
                                  fontFamily: DISPLAY_FONT,
                                  fontSize: isLandscape ? "20px" : "25px",
                                  fontWeight: 900,
                                  letterSpacing: "-0.025em",
                                  textTransform: "uppercase",
                                  lineHeight: 1.1,
                                }}
                              >
                                {role.title}
                              </span>
                              <span
                                style={{
                                  background: theme.stampBg,
                                  color: theme.stampInk,
                                  fontFamily: MONO_FONT,
                                  fontSize: "12px",
                                  fontWeight: 900,
                                  letterSpacing: "0.14em",
                                  textTransform: "uppercase",
                                  padding: "5px 12px",
                                }}
                              >
                                {role.badge}
                              </span>
                            </div>
                            {role.description && (
                              <p
                                style={{
                                  marginTop: "8px",
                                  marginBottom: 0,
                                  fontSize: isLandscape ? "14px" : "18px",
                                  lineHeight: 1.42,
                                  color: theme.muted,
                                }}
                              >
                                {role.description}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {data.ctaNote && (
                  <div
                    style={{
                      padding: isLandscape ? "12px 18px" : "16px 22px",
                      background: theme.surface,
                      borderTop: `1px solid ${theme.rule}`,
                      borderRight: `1px solid ${theme.rule}`,
                      borderBottom: `1px solid ${theme.rule}`,
                      borderLeft: `5px solid ${theme.secondaryAccent}`,
                      fontSize: isLandscape ? "14px" : "17px",
                      fontWeight: 600,
                      lineHeight: 1.42,
                      color: theme.ink,
                    }}
                  >
                    {data.ctaNote}
                  </div>
                )}
              </div>
            </>
          )}

          {/* EVENT POSTER (AWS BENTO HERO PANEL + SCHEDULE PILLS) */}
          {data.template === "event" && (
            <>
              <div
                style={{
                  position: "relative",
                  padding: isLandscape ? "28px 34px" : "40px 44px",
                  background: theme.surface,
                  borderTop: `1px solid ${theme.ruleStrong}`,
                  borderRight: `1px solid ${theme.ruleStrong}`,
                  borderBottom: `1px solid ${theme.ruleStrong}`,
                  borderLeft: `1px solid ${theme.ruleStrong}`,
                }}
              >
                <CornerBrackets color={accentRuleColor} size={22} offset={14} />

                <h1
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: `${displaySize}px`,
                    fontWeight: 900,
                    lineHeight: 0.92,
                    letterSpacing: "-0.045em",
                    textTransform: "uppercase",
                    margin: 0,
                  }}
                >
                  {data.headline}
                  {data.accentWord && (
                    <span
                      style={{
                        display: "block",
                        color: theme.accent,
                        marginTop: "8px",
                      }}
                    >
                      {data.accentWord}
                    </span>
                  )}
                </h1>

                {data.body && (
                  <p
                    style={{
                      marginTop: isLandscape ? "16px" : "24px",
                      marginBottom: 0,
                      fontSize: isLandscape ? "18px" : isStory ? "25px" : "21px",
                      lineHeight: 1.5,
                      color: theme.muted,
                      maxWidth: "88%",
                    }}
                  >
                    {data.body}
                  </p>
                )}
              </div>

              {(data.date || data.time || data.venue) && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isStory
                      ? "1fr"
                      : "repeat(3, minmax(0, 1fr))",
                    gap: "14px",
                  }}
                >
                  {[
                    { code: "01", label: "DATE", value: data.date },
                    { code: "02", label: "TIME", value: data.time },
                    { code: "03", label: "VENUE", value: data.venue },
                  ]
                    .filter((item) => item.value)
                    .map((item) => (
                      <div
                        key={item.code}
                        style={{
                          padding: isLandscape ? "16px 20px" : "22px 24px",
                          background: theme.surface,
                          borderTop: `3px solid ${accentRuleColor}`,
                          borderRight: `1px solid ${theme.rule}`,
                          borderBottom: `1px solid ${theme.rule}`,
                          borderLeft: `1px solid ${theme.rule}`,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: MONO_FONT,
                            fontSize: "12px",
                            fontWeight: 800,
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                            color: theme.accent,
                            marginBottom: "8px",
                          }}
                        >
                          {item.code} / {item.label}
                        </div>
                        <div
                          style={{
                            fontFamily: DISPLAY_FONT,
                            fontSize: isLandscape ? "19px" : "22px",
                            fontWeight: 900,
                            lineHeight: 1.18,
                            textTransform: "uppercase",
                          }}
                        >
                          {item.value}
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </>
          )}

          {/* OFFICIAL ADVISORY */}
          {data.template === "advisory" && (
            <div
              style={{
                position: "relative",
                padding: isLandscape ? "30px 36px" : "44px 48px",
                background: theme.surface,
                borderTop: `1px solid ${theme.ruleStrong}`,
                borderRight: `1px solid ${theme.ruleStrong}`,
                borderBottom: `1px solid ${theme.ruleStrong}`,
                borderLeft: `8px solid ${accentRuleColor}`,
              }}
            >
              <CornerBrackets color={accentRuleColor} size={18} offset={12} />

              <h1
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: `${displaySize}px`,
                  fontWeight: 900,
                  lineHeight: 0.92,
                  letterSpacing: "-0.045em",
                  textTransform: "uppercase",
                  margin: 0,
                }}
              >
                {data.headline}
                {data.accentWord && (
                  <span
                    style={{
                      display: "block",
                      color: theme.accent,
                      marginTop: "6px",
                    }}
                  >
                    {data.accentWord}
                  </span>
                )}
              </h1>

              {data.body && (
                <p
                  style={{
                    marginTop: "22px",
                    marginBottom: 0,
                    fontSize: isLandscape ? "18px" : "22px",
                    lineHeight: 1.52,
                    color: theme.muted,
                  }}
                >
                  {data.body}
                </p>
              )}

              {highlightItems.length > 0 && (
                <div
                  style={{
                    marginTop: "24px",
                    borderTop: `1.5px solid ${theme.ruleStrong}`,
                  }}
                >
                  {highlightItems.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: "16px",
                        paddingTop: "14px",
                        paddingBottom: "14px",
                        borderBottom: `1px solid ${theme.rule}`,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: MONO_FONT,
                          fontSize: "14px",
                          fontWeight: 900,
                          color: theme.accent,
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        style={{
                          fontSize: isLandscape ? "16px" : "20px",
                          fontWeight: 700,
                          lineHeight: 1.38,
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SPOTLIGHT QUOTE (BENTO PANEL + OVERSIZED PORTRAIT) */}
          {data.template === "spotlight" && (
            <div
              style={{
                display: "flex",
                flexDirection: isStackedPortrait ? "column" : "row",
                alignItems: "stretch",
                gap: isLandscape ? "36px" : isStackedPortrait ? "26px" : "30px",
                width: "100%",
              }}
            >
              {renderEditorialPlate(false)}

              <div
                style={{
                  position: "relative",
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: isLandscape ? "26px 28px" : "30px 32px",
                  background: theme.surface,
                  borderTop: `1px solid ${theme.rule}`,
                  borderRight: `1px solid ${theme.rule}`,
                  borderBottom: `1px solid ${theme.rule}`,
                  borderLeft: `1px solid ${theme.rule}`,
                }}
              >
                <CornerBrackets color={accentRuleColor} size={18} offset={10} />

                <div>
                  <div
                    aria-hidden="true"
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: isLandscape ? "76px" : "86px",
                      fontWeight: 900,
                      lineHeight: 0.6,
                      color: theme.accent,
                      marginBottom: "10px",
                    }}
                  >
                    &ldquo;
                  </div>
                  <h1
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: `${displaySize}px`,
                      fontWeight: 900,
                      lineHeight: 1.06,
                      letterSpacing: "-0.03em",
                      margin: 0,
                    }}
                  >
                    {data.headline}{" "}
                    {data.accentWord && (
                      <span style={{ color: theme.accent }}>
                        {data.accentWord}
                      </span>
                    )}
                  </h1>
                  {data.body && (
                    <p
                      style={{
                        marginTop: "18px",
                        marginBottom: 0,
                        fontSize: isLandscape ? "16px" : "18px",
                        lineHeight: 1.48,
                        color: theme.muted,
                      }}
                    >
                      {data.body}
                    </p>
                  )}
                </div>

                <div
                  style={{
                    marginTop: "22px",
                    paddingTop: "16px",
                    borderTop: `2px solid ${theme.ruleStrong}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: isLandscape ? "24px" : "26px",
                      fontWeight: 900,
                      textTransform: "uppercase",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {data.personName || "Youth Leader"}
                  </div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: "13px",
                      fontWeight: 800,
                      color: theme.accent,
                      textTransform: "uppercase",
                      letterSpacing: "0.14em",
                      marginTop: "4px",
                    }}
                  >
                    {data.personRole || "YUP-O Tabuk City"}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* HAPPY BIRTHDAY (OVERSIZED PORTRAIT + CELEBRATION PANEL) */}
          {data.template === "birthday" && (
            <div
              style={{
                display: "flex",
                flexDirection: isStackedPortrait ? "column" : "row",
                alignItems: "stretch",
                gap: isLandscape ? "36px" : isStackedPortrait ? "26px" : "30px",
                width: "100%",
              }}
            >
              {renderEditorialPlate(true)}

              <div
                style={{
                  position: "relative",
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: isLandscape ? "26px 28px" : "30px 32px",
                  background: theme.surface,
                  borderTop: `1px solid ${theme.rule}`,
                  borderRight: `1px solid ${theme.rule}`,
                  borderBottom: `1px solid ${theme.rule}`,
                  borderLeft: `5px solid ${accentRuleColor}`,
                }}
              >
                <CornerBrackets color={accentRuleColor} size={18} offset={10} />

                <div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: "12px",
                      fontWeight: 800,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: theme.accent,
                      marginBottom: "12px",
                    }}
                  >
                    ■ SPECIAL GREETING
                  </div>
                  <h1
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: `${scaleText(isLandscape ? 54 : 58)}px`,
                      fontWeight: 900,
                      lineHeight: 0.9,
                      letterSpacing: "-0.045em",
                      textTransform: "uppercase",
                      margin: 0,
                    }}
                  >
                    {data.headline}
                    {data.accentWord && (
                      <span
                        style={{
                          display: "block",
                          color: theme.accent,
                          marginTop: "4px",
                        }}
                      >
                        {data.accentWord}
                      </span>
                    )}
                  </h1>

                  <div
                    style={{
                      marginTop: "20px",
                      paddingTop: "14px",
                      paddingBottom: "14px",
                      borderTop: `2px solid ${theme.ruleStrong}`,
                      borderBottom: `1px solid ${theme.rule}`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: DISPLAY_FONT,
                        fontSize: isLandscape ? "26px" : "30px",
                        fontWeight: 900,
                        textTransform: "uppercase",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {data.personName || "Officer Name"}
                    </div>
                    <div
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: "13px",
                        fontWeight: 800,
                        color: theme.accent,
                        textTransform: "uppercase",
                        letterSpacing: "0.14em",
                        marginTop: "6px",
                      }}
                    >
                      {data.personRole || "YUP-O Officer"}
                    </div>
                  </div>
                </div>

                {data.body && (
                  <p
                    style={{
                      marginTop: "18px",
                      marginBottom: 0,
                      fontSize: isLandscape ? "16px" : "18px",
                      lineHeight: 1.5,
                      color: theme.muted,
                    }}
                  >
                    {data.body}
                  </p>
                )}
              </div>
            </div>
          )}
        </main>

        {/* 3. COLOPHON FOOTER — OFFICIAL EMAIL + MAIN WEBSITE */}
        <footer
          style={{
            position: "relative",
            zIndex: 10,
            paddingTop: isLandscape ? "14px" : "16px",
            borderTop: `1.5px solid ${theme.ruleStrong}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "12px" }}>
            <Mail
              size={isLandscape ? 16 : 18}
              style={{ color: theme.accent, flexShrink: 0 }}
            />
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: isLandscape ? "13px" : "15px",
                fontWeight: 700,
                letterSpacing: "0.04em",
                color: theme.ink,
              }}
            >
              {data.footerEmail}
            </span>
          </div>

          {data.footerLink && (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: isLandscape ? "8px 16px" : "10px 18px",
                background: theme.stampBg,
                color: theme.stampInk,
                fontFamily: MONO_FONT,
                fontSize: isLandscape ? "13px" : "14px",
                fontWeight: 900,
                letterSpacing: "0.04em",
                flexShrink: 0,
              }}
            >
              <Globe size={isLandscape ? 15 : 17} />
              <span>{data.footerLink}</span>
            </div>
          )}
        </footer>
      </div>
    );
  }
);

PubmatCanvas.displayName = "PubmatCanvas";

export default PubmatCanvas;