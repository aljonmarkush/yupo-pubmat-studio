/* eslint-disable @next/next/no-img-element */
"use client";

import React, { forwardRef } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Quote,
  Globe,
  Mail,
  Cake,
  Sparkles,
  Briefcase,
} from "lucide-react";
import { BrandThemeId, CANVAS_FORMATS, PubmatData } from "@/types/pubmat";

interface PubmatCanvasProps {
  data: PubmatData;
}

const DISPLAY_FONT =
  "var(--font-jakarta), var(--font-inter), system-ui, sans-serif";

const themeStyles: Record<
  BrandThemeId,
  {
    bg: string;
    cardBg: string;
    cardBorder: string;
    textPrimary: string;
    textSecondary: string;
    accentText: string;
    badgeBg: string;
    badgeText: string;
    divider: string;
    dotColor: string;
    isLight: boolean;
  }
> = {
  midnight: {
    bg: "linear-gradient(145deg, #050914 0%, #0A1633 55%, #0C235C 100%)",
    cardBg: "rgba(255, 255, 255, 0.06)",
    cardBorder: "rgba(255, 255, 255, 0.14)",
    textPrimary: "#FFFFFF",
    textSecondary: "#CBD5E1",
    accentText: "#FACC15",
    badgeBg: "rgba(250, 204, 21, 0.14)",
    badgeText: "#FACC15",
    divider: "rgba(255, 255, 255, 0.14)",
    dotColor: "rgba(255, 255, 255, 0.8)",
    isLight: false,
  },
  navy: {
    bg: "linear-gradient(155deg, #091538 0%, #0E235E 60%, #15388A 100%)",
    cardBg: "rgba(5, 9, 20, 0.36)",
    cardBorder: "rgba(250, 204, 21, 0.28)",
    textPrimary: "#FFFFFF",
    textSecondary: "#DBEAFE",
    accentText: "#FACC15",
    badgeBg: "#FACC15",
    badgeText: "#0A1633",
    divider: "rgba(255, 255, 255, 0.16)",
    dotColor: "rgba(255, 255, 255, 0.75)",
    isLight: false,
  },
  royal: {
    bg: "linear-gradient(140deg, #102B7A 0%, #1D4ED8 55%, #0A1633 100%)",
    cardBg: "rgba(5, 9, 20, 0.38)",
    cardBorder: "rgba(255, 255, 255, 0.22)",
    textPrimary: "#FFFFFF",
    textSecondary: "#E0E7FF",
    accentText: "#FACC15",
    badgeBg: "rgba(255, 255, 255, 0.14)",
    badgeText: "#FACC15",
    divider: "rgba(255, 255, 255, 0.2)",
    dotColor: "rgba(255, 255, 255, 0.85)",
    isLight: false,
  },
  editorial: {
    bg: "linear-gradient(160deg, #FFFFFF 0%, #F8FAFC 60%, #EFF6FF 100%)",
    cardBg: "rgba(10, 22, 51, 0.04)",
    cardBorder: "rgba(10, 22, 51, 0.12)",
    textPrimary: "#0A1633",
    textSecondary: "#475569",
    accentText: "#1D4ED8",
    badgeBg: "#0A1633",
    badgeText: "#FACC15",
    divider: "rgba(10, 22, 51, 0.12)",
    dotColor: "rgba(10, 22, 51, 0.4)",
    isLight: true,
  },
};

const parseVacancyLine = (line: string) => {
  const parts = line.split("|").map((p) => p.trim());
  return {
    title: parts[0] || "",
    badge: parts[1] || "OPEN SLOT",
    description: parts[2] || "",
  };
};

const PubmatCanvas = forwardRef<HTMLDivElement, PubmatCanvasProps>(
  ({ data }, ref) => {
    const format =
      CANVAS_FORMATS.find((f) => f.id === data.format) ?? CANVAS_FORMATS[0];
    const theme = themeStyles[data.theme];
    const isLandscape = format.id === "landscape";
    const isPortrait = format.id === "portrait";
    const isStory = format.id === "story";
    const isPortraitTemplate =
      data.template === "spotlight" || data.template === "birthday";
    const isStackedPortrait = isPortrait || isStory;

    const highlightItems = data.highlights
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const padding = isLandscape ? 48 : isStory ? 72 : 62;

    const headlineSize = isLandscape
      ? isPortraitTemplate
        ? 42
        : 54
      : isStory
      ? isPortraitTemplate
        ? 64
        : 82
      : isPortrait
      ? isPortraitTemplate
        ? 50
        : 72
      : isPortraitTemplate
      ? 48
      : 68;

    const portraitBox = isLandscape
      ? { width: 390, height: 430 }
      : isStory
      ? { width: 660, height: 740 }
      : isPortrait
      ? { width: 620, height: 570 }
      : { width: 435, height: 590 };

    const renderPortraitFrame = (isBirthday: boolean) => (
      <div
        style={{
          position: "relative",
          width: `${portraitBox.width}px`,
          height: `${portraitBox.height}px`,
          borderRadius: isLandscape ? "28px" : "36px",
          padding: "6px",
          background: isBirthday
            ? "linear-gradient(135deg, #FACC15 0%, #F59E0B 45%, #2563EB 100%)"
            : "linear-gradient(135deg, #FACC15 0%, rgba(250,204,21,0.35) 55%, #2563EB 100%)",
          boxShadow: "0 28px 70px -10px rgba(0, 0, 0, 0.55)",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: isLandscape ? "23px" : "31px",
            overflow: "hidden",
            background:
              "linear-gradient(145deg, #070F26 0%, #0A1633 60%, #0C235C 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {data.photoUrl ? (
            <>
              <img
                src={data.photoUrl}
                alt={data.personName || "Featured Portrait"}
                crossOrigin="anonymous"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: data.photoPosition,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(5,9,20,0) 68%, rgba(5,9,20,0.45) 100%)",
                  pointerEvents: "none",
                }}
              />
            </>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "18px",
                padding: "28px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: isLandscape ? "150px" : "190px",
                  height: isLandscape ? "150px" : "190px",
                  borderRadius: "9999px",
                  overflow: "hidden",
                  border: "3px solid rgba(250, 204, 21, 0.65)",
                  boxShadow: "0 18px 40px rgba(0,0,0,0.4)",
                }}
              >
                <img
                  src={data.logoUrl}
                  alt="YUP-O Emblem"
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
                  fontSize: "14px",
                  fontFamily: "monospace",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                UPLOAD PORTRAIT PHOTO
              </span>
            </div>
          )}

          {isBirthday && data.date && (
            <div
              style={{
                position: "absolute",
                bottom: "18px",
                left: "18px",
                padding: "10px 18px",
                borderRadius: "9999px",
                background: "rgba(5, 9, 20, 0.82)",
                border: "1.5px solid rgba(250, 204, 21, 0.6)",
                color: "#FACC15",
                fontSize: "14px",
                fontWeight: 800,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontFamily: "monospace",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <Sparkles size={15} />
              {data.date}
            </div>
          )}
        </div>
      </div>
    );

    return (
      <div
        ref={ref}
        style={{
          width: `${format.width}px`,
          height: `${format.height}px`,
          background: theme.bg,
          color: theme.textPrimary,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: `${padding}px`,
          boxSizing: "border-box",
        }}
        className="font-sans select-none"
      >
        {/* Top Brand Gradient Accent Bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            background:
              "linear-gradient(90deg, #1D4ED8 0%, #FACC15 50%, #1D4ED8 100%)",
            zIndex: 20,
          }}
        />

        {/* Background Photo (Event, Advisory, Recruitment) */}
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
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: theme.isLight
                  ? `rgba(255, 255, 255, ${data.photoOverlayOpacity / 100})`
                  : `linear-gradient(160deg, rgba(5, 9, 20, ${Math.min(
                      0.96,
                      data.photoOverlayOpacity / 100 + 0.14
                    )}) 0%, rgba(10, 22, 51, ${
                      data.photoOverlayOpacity / 100
                    }) 55%, rgba(5, 9, 20, ${Math.min(
                      0.98,
                      data.photoOverlayOpacity / 100 + 0.18
                    )}) 100%)`,
                zIndex: 1,
              }}
            />
          </>
        )}

        {/* Ambient Brand Glows */}
        {data.showAmbientGlow && (
          <>
            <div
              style={{
                position: "absolute",
                top: "-150px",
                left: "-120px",
                width: "520px",
                height: "520px",
                borderRadius: "9999px",
                background: theme.isLight
                  ? "radial-gradient(circle, rgba(29,78,216,0.12) 0%, transparent 70%)"
                  : "radial-gradient(circle, rgba(37,99,235,0.36) 0%, transparent 70%)",
                zIndex: 2,
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "-150px",
                right: "-110px",
                width: "520px",
                height: "520px",
                borderRadius: "9999px",
                background:
                  data.template === "birthday"
                    ? "radial-gradient(circle, rgba(250,204,21,0.28) 0%, transparent 70%)"
                    : "radial-gradient(circle, rgba(250,204,21,0.18) 0%, transparent 70%)",
                zIndex: 2,
                pointerEvents: "none",
              }}
            />
          </>
        )}

        {/* Architectural Dot Grid */}
        {data.showDotGrid && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: theme.isLight ? 0.07 : 0.065,
              backgroundImage: `radial-gradient(${theme.dotColor} 1.5px, transparent 0)`,
              backgroundSize: "30px 30px",
              zIndex: 3,
              pointerEvents: "none",
            }}
          />
        )}

        {/* Optional Inner Editorial Border */}
        {data.showFrameBorder && (
          <div
            style={{
              position: "absolute",
              inset: "22px",
              borderRadius: "28px",
              border: `1.5px solid ${theme.divider}`,
              zIndex: 4,
              pointerEvents: "none",
            }}
          />
        )}

        {/* TOP HEADER BAR */}
        <header
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: isLandscape ? "62px" : "74px",
                height: isLandscape ? "62px" : "74px",
                borderRadius: "9999px",
                overflow: "hidden",
                border: "2.5px solid rgba(250, 204, 21, 0.75)",
                boxShadow: "0 12px 30px rgba(0, 0, 0, 0.35)",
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
                  lineHeight: 1.05,
                  textTransform: "uppercase",
                }}
              >
                YUP-<span style={{ color: "#FACC15" }}>O</span>
              </div>
              <div
                style={{
                  fontSize: isLandscape ? "11px" : "13px",
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: theme.textSecondary,
                  marginTop: "3px",
                  fontFamily: "monospace",
                }}
              >
                YOUTH UNITED FOR PEACE • TABUK CITY
              </div>
            </div>
          </div>

          {data.eyebrow && (
            <div
              style={{
                padding: isLandscape ? "9px 18px" : "11px 22px",
                borderRadius: "9999px",
                background: theme.badgeBg,
                border: `1.5px solid ${
                  theme.isLight ? "transparent" : "rgba(250, 204, 21, 0.45)"
                }`,
                color: theme.badgeText,
                fontSize: isLandscape ? "13px" : "15px",
                fontWeight: 800,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontFamily: "monospace",
                textAlign: "right",
                maxWidth: "48%",
              }}
            >
              {data.eyebrow}
            </div>
          )}
        </header>

        {/* CENTER MAIN BODY */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: isLandscape ? "20px" : "28px",
            margin: isLandscape ? "16px 0" : "28px 0",
          }}
        >
          {/* TEMPLATE 1: OFFICER VACANCIES / RECRUITMENT */}
          {data.template === "recruitment" && (
            <>
              <div>
                <div
                  style={{
                    width: "72px",
                    height: "6px",
                    borderRadius: "9999px",
                    background: "#FACC15",
                    marginBottom: isLandscape ? "14px" : "20px",
                  }}
                />
                <h1
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: `${headlineSize}px`,
                    fontWeight: 900,
                    lineHeight: 0.96,
                    letterSpacing: "-0.04em",
                    textTransform: "uppercase",
                  }}
                >
                  {data.headline}
                  {data.accentWord && (
                    <span
                      style={{
                        display: "block",
                        color: theme.accentText,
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
                      marginTop: isLandscape ? "14px" : "20px",
                      fontSize: isLandscape ? "18px" : isStory ? "26px" : "22px",
                      lineHeight: 1.48,
                      color: theme.textSecondary,
                      maxWidth: "94%",
                    }}
                  >
                    {data.body}
                  </p>
                )}
              </div>

              {highlightItems.length > 0 && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      isLandscape && highlightItems.length === 2
                        ? "repeat(2, minmax(0, 1fr))"
                        : "1fr",
                    gap: isLandscape ? "14px" : "18px",
                  }}
                >
                  {highlightItems.map((line, idx) => {
                    const role = parseVacancyLine(line);
                    return (
                      <div
                        key={idx}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          justifyContent: "space-between",
                          gap: "18px",
                          padding: isLandscape ? "18px 22px" : "24px 28px",
                          borderRadius: "22px",
                          background: theme.cardBg,
                          borderTop: `1.5px solid ${theme.cardBorder}`,
                          borderRight: `1.5px solid ${theme.cardBorder}`,
                          borderBottom: `1.5px solid ${theme.cardBorder}`,
                          borderLeft: "6px solid #FACC15",
                        }}
                      >
                        <div style={{ display: "flex", gap: "16px", flex: 1 }}>
                          <div
                            style={{
                              width: isLandscape ? "40px" : "48px",
                              height: isLandscape ? "40px" : "48px",
                              borderRadius: "14px",
                              background: "rgba(250, 204, 21, 0.16)",
                              border: "1.5px solid rgba(250, 204, 21, 0.45)",
                              color: "#FACC15",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                              marginTop: "2px",
                            }}
                          >
                            <Briefcase size={isLandscape ? 20 : 24} />
                          </div>

                          <div style={{ flex: 1 }}>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                flexWrap: "wrap",
                                gap: "12px",
                              }}
                            >
                              <span
                                style={{
                                  fontFamily: DISPLAY_FONT,
                                  fontSize: isLandscape ? "20px" : "26px",
                                  fontWeight: 900,
                                  letterSpacing: "-0.02em",
                                  lineHeight: 1.15,
                                }}
                              >
                                {role.title}
                              </span>
                              <span
                                style={{
                                  padding: "5px 12px",
                                  borderRadius: "9999px",
                                  background: "#FACC15",
                                  color: "#0A1633",
                                  fontSize: isLandscape ? "12px" : "13px",
                                  fontWeight: 900,
                                  letterSpacing: "0.14em",
                                  textTransform: "uppercase",
                                  fontFamily: "monospace",
                                }}
                              >
                                {role.badge}
                              </span>
                            </div>

                            {role.description && (
                              <p
                                style={{
                                  marginTop: "8px",
                                  fontSize: isLandscape ? "15px" : "19px",
                                  lineHeight: 1.4,
                                  color: theme.textSecondary,
                                }}
                              >
                                {role.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {data.ctaNote && (
                <div
                  style={{
                    padding: isLandscape ? "14px 20px" : "18px 24px",
                    borderRadius: "16px",
                    background: theme.isLight
                      ? "rgba(29, 78, 216, 0.08)"
                      : "rgba(37, 99, 235, 0.18)",
                    border: `1.5px solid ${
                      theme.isLight
                        ? "rgba(29, 78, 216, 0.25)"
                        : "rgba(96, 165, 250, 0.35)"
                    }`,
                    fontSize: isLandscape ? "15px" : "19px",
                    fontWeight: 700,
                    lineHeight: 1.45,
                    color: theme.textPrimary,
                  }}
                >
                  {data.ctaNote}
                </div>
              )}
            </>
          )}

          {/* TEMPLATE 2: EVENT POSTER */}
          {data.template === "event" && (
            <>
              <div>
                <div
                  style={{
                    width: "72px",
                    height: "6px",
                    borderRadius: "9999px",
                    background: "#FACC15",
                    marginBottom: isLandscape ? "14px" : "22px",
                  }}
                />
                <h1
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: `${headlineSize}px`,
                    fontWeight: 900,
                    lineHeight: 0.96,
                    letterSpacing: "-0.04em",
                    textTransform: "uppercase",
                  }}
                >
                  {data.headline}
                  {data.accentWord && (
                    <span
                      style={{
                        display: "block",
                        color: theme.accentText,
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
                      marginTop: isLandscape ? "16px" : "26px",
                      fontSize: isLandscape ? "19px" : isStory ? "28px" : "24px",
                      lineHeight: 1.5,
                      color: theme.textSecondary,
                      maxWidth: "92%",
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
                    gap: "18px",
                  }}
                >
                  {data.date && (
                    <div
                      style={{
                        padding: isLandscape ? "18px 20px" : "24px",
                        borderRadius: "22px",
                        background: theme.cardBg,
                        border: `1.5px solid ${theme.cardBorder}`,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          color: theme.accentText,
                          fontSize: "14px",
                          fontWeight: 800,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          fontFamily: "monospace",
                          marginBottom: "8px",
                        }}
                      >
                        <Calendar size={18} />
                        DATE
                      </div>
                      <div
                        style={{
                          fontSize: isLandscape ? "19px" : "22px",
                          fontWeight: 800,
                          lineHeight: 1.25,
                        }}
                      >
                        {data.date}
                      </div>
                    </div>
                  )}

                  {data.time && (
                    <div
                      style={{
                        padding: isLandscape ? "18px 20px" : "24px",
                        borderRadius: "22px",
                        background: theme.cardBg,
                        border: `1.5px solid ${theme.cardBorder}`,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          color: theme.accentText,
                          fontSize: "14px",
                          fontWeight: 800,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          fontFamily: "monospace",
                          marginBottom: "8px",
                        }}
                      >
                        <Clock size={18} />
                        TIME
                      </div>
                      <div
                        style={{
                          fontSize: isLandscape ? "19px" : "22px",
                          fontWeight: 800,
                          lineHeight: 1.25,
                        }}
                      >
                        {data.time}
                      </div>
                    </div>
                  )}

                  {data.venue && (
                    <div
                      style={{
                        padding: isLandscape ? "18px 20px" : "24px",
                        borderRadius: "22px",
                        background: theme.cardBg,
                        border: `1.5px solid ${theme.cardBorder}`,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          color: theme.accentText,
                          fontSize: "14px",
                          fontWeight: 800,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          fontFamily: "monospace",
                          marginBottom: "8px",
                        }}
                      >
                        <MapPin size={18} />
                        VENUE
                      </div>
                      <div
                        style={{
                          fontSize: isLandscape ? "19px" : "22px",
                          fontWeight: 800,
                          lineHeight: 1.25,
                        }}
                      >
                        {data.venue}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* TEMPLATE 3: OFFICIAL ADVISORY */}
          {data.template === "advisory" && (
            <div
              style={{
                padding: isLandscape ? "34px 40px" : "50px",
                borderRadius: "30px",
                background: theme.cardBg,
                borderTop: `1.5px solid ${theme.cardBorder}`,
                borderRight: `1.5px solid ${theme.cardBorder}`,
                borderBottom: `1.5px solid ${theme.cardBorder}`,
                borderLeft: "10px solid #FACC15",
              }}
            >
              <h1
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: `${Math.round(headlineSize * 0.9)}px`,
                  fontWeight: 900,
                  lineHeight: 0.98,
                  letterSpacing: "-0.04em",
                  textTransform: "uppercase",
                }}
              >
                {data.headline}{" "}
                {data.accentWord && (
                  <span style={{ color: theme.accentText }}>
                    {data.accentWord}
                  </span>
                )}
              </h1>

              {data.body && (
                <p
                  style={{
                    marginTop: "24px",
                    fontSize: isLandscape ? "20px" : "24px",
                    lineHeight: 1.55,
                    color: theme.textSecondary,
                  }}
                >
                  {data.body}
                </p>
              )}

              {highlightItems.length > 0 && (
                <div
                  style={{
                    marginTop: "28px",
                    paddingTop: "24px",
                    borderTop: `1.5px solid ${theme.divider}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  {highlightItems.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                        fontSize: isLandscape ? "18px" : "22px",
                        fontWeight: 700,
                      }}
                    >
                      <CheckCircle2
                        size={24}
                        style={{ color: "#FACC15", flexShrink: 0 }}
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TEMPLATE 4: LEADER / YOUTH SPOTLIGHT QUOTE */}
          {data.template === "spotlight" && (
            <div
              style={{
                display: "flex",
                flexDirection: isStackedPortrait ? "column" : "row",
                alignItems: "center",
                gap: isLandscape ? "42px" : isStackedPortrait ? "36px" : "44px",
              }}
            >
              {renderPortraitFrame(false)}

              <div
                style={{
                  flex: 1,
                  textAlign: isStackedPortrait ? "center" : "left",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: isStackedPortrait ? "center" : "flex-start",
                }}
              >
                <Quote
                  size={isLandscape ? 42 : 54}
                  style={{
                    color: "#FACC15",
                    marginBottom: "14px",
                  }}
                />
                <h1
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: `${headlineSize}px`,
                    fontWeight: 900,
                    lineHeight: 1.08,
                    letterSpacing: "-0.03em",
                  }}
                >
                  &ldquo;{data.headline}{" "}
                  {data.accentWord && (
                    <span style={{ color: theme.accentText }}>
                      {data.accentWord}
                    </span>
                  )}
                  &rdquo;
                </h1>

                {data.body && (
                  <p
                    style={{
                      marginTop: "18px",
                      fontSize: isLandscape ? "18px" : "21px",
                      lineHeight: 1.5,
                      color: theme.textSecondary,
                      maxWidth: isStackedPortrait ? "88%" : "100%",
                    }}
                  >
                    {data.body}
                  </p>
                )}

                <div
                  style={{
                    marginTop: "24px",
                    paddingTop: "18px",
                    borderTop: `1.5px solid ${theme.divider}`,
                    width: "100%",
                  }}
                >
                  <div
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: isLandscape ? "24px" : "28px",
                      fontWeight: 900,
                      textTransform: "uppercase",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {data.personName || "Youth Leader"}
                  </div>
                  <div
                    style={{
                      fontSize: isLandscape ? "14px" : "17px",
                      fontWeight: 700,
                      color: theme.accentText,
                      textTransform: "uppercase",
                      letterSpacing: "0.14em",
                      fontFamily: "monospace",
                      marginTop: "4px",
                    }}
                  >
                    {data.personRole || "YUP-O Tabuk City"}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TEMPLATE 5: HAPPY BIRTHDAY GREETING */}
          {data.template === "birthday" && (
            <div
              style={{
                display: "flex",
                flexDirection: isStackedPortrait ? "column" : "row",
                alignItems: "center",
                gap: isLandscape ? "42px" : isStackedPortrait ? "34px" : "44px",
              }}
            >
              {renderPortraitFrame(true)}

              <div
                style={{
                  flex: 1,
                  textAlign: isStackedPortrait ? "center" : "left",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: isStackedPortrait ? "center" : "flex-start",
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "8px 18px",
                    borderRadius: "9999px",
                    background: "rgba(250, 204, 21, 0.16)",
                    border: "1.5px solid rgba(250, 204, 21, 0.5)",
                    color: "#FACC15",
                    fontSize: isLandscape ? "13px" : "15px",
                    fontWeight: 800,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    fontFamily: "monospace",
                    marginBottom: "18px",
                  }}
                >
                  <Cake size={18} />
                  SPECIAL GREETINGS
                </div>

                <h1
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: `${Math.round(headlineSize * 1.15)}px`,
                    fontWeight: 900,
                    lineHeight: 0.95,
                    letterSpacing: "-0.04em",
                    textTransform: "uppercase",
                  }}
                >
                  {data.headline}
                  {data.accentWord && (
                    <span
                      style={{
                        display: "block",
                        color: theme.accentText,
                        marginTop: "4px",
                      }}
                    >
                      {data.accentWord}
                    </span>
                  )}
                </h1>

                <div
                  style={{
                    marginTop: "22px",
                    padding: isLandscape ? "16px 22px" : "20px 26px",
                    borderRadius: "20px",
                    background: theme.cardBg,
                    borderTop: `1.5px solid ${theme.cardBorder}`,
                    borderRight: `1.5px solid ${theme.cardBorder}`,
                    borderBottom: `1.5px solid ${theme.cardBorder}`,
                    borderLeft: isStackedPortrait
                      ? `1.5px solid ${theme.cardBorder}`
                      : "6px solid #FACC15",
                    width: "100%",
                  }}
                >
                  <div
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: isLandscape ? "26px" : "32px",
                      fontWeight: 900,
                      textTransform: "uppercase",
                      letterSpacing: "-0.02em",
                      lineHeight: 1.1,
                    }}
                  >
                    {data.personName || "Officer Name"}
                  </div>
                  <div
                    style={{
                      fontSize: isLandscape ? "14px" : "17px",
                      fontWeight: 800,
                      color: theme.accentText,
                      textTransform: "uppercase",
                      letterSpacing: "0.14em",
                      fontFamily: "monospace",
                      marginTop: "6px",
                    }}
                  >
                    {data.personRole || "YUP-O Officer"}
                  </div>
                </div>

                {data.body && (
                  <p
                    style={{
                      marginTop: "20px",
                      fontSize: isLandscape ? "17px" : "21px",
                      lineHeight: 1.52,
                      color: theme.textSecondary,
                      maxWidth: isStackedPortrait ? "92%" : "100%",
                    }}
                  >
                    {data.body}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* BOTTOM FOOTER BAR — EMAIL ACCOUNT + MAIN WEBSITE */}
        <footer
          style={{
            position: "relative",
            zIndex: 10,
            paddingTop: isLandscape ? "16px" : "22px",
            borderTop: `1.5px solid ${theme.divider}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              padding: isLandscape ? "8px 16px" : "10px 20px",
              borderRadius: "9999px",
              background: theme.cardBg,
              border: `1.5px solid ${theme.cardBorder}`,
              minWidth: 0,
            }}
          >
            <Mail
              size={isLandscape ? 16 : 19}
              style={{ color: theme.accentText, flexShrink: 0 }}
            />
            <span
              style={{
                fontSize: isLandscape ? "14px" : "17px",
                fontWeight: 700,
                letterSpacing: "0.04em",
                color: theme.textPrimary,
                fontFamily: "monospace",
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
                padding: isLandscape ? "9px 18px" : "11px 22px",
                borderRadius: "9999px",
                background: "#FACC15",
                color: "#0A1633",
                fontSize: isLandscape ? "14px" : "17px",
                fontWeight: 900,
                letterSpacing: "0.03em",
                flexShrink: 0,
              }}
            >
              <Globe size={isLandscape ? 16 : 19} />
              {data.footerLink}
            </div>
          )}
        </footer>
      </div>
    );
  }
);

PubmatCanvas.displayName = "PubmatCanvas";

export default PubmatCanvas;