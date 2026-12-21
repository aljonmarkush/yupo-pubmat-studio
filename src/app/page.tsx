/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import {
  Download,
  ImagePlus,
  LayoutTemplate,
  Type,
  Palette,
  RotateCcw,
  Trash2,
  Check,
  Loader2,
  Megaphone,
  CalendarDays,
  Quote,
  Users,
  Cake,
  ExternalLink,
  UserSquare2,
  Camera,
  Sparkles,
  Send,
  Copy,
} from "lucide-react";
import PubmatCanvas from "@/components/PubmatCanvas";
import {
  BrandThemeId,
  CANVAS_FORMATS,
  DEFAULT_PUBMAT,
  MAIN_WEBSITE_URL,
  PhotoPosition,
  PubmatData,
  PubmatTemplate,
  VisualStyleId,
} from "@/types/pubmat";

type EditorTab = "layout" | "content" | "style";

const TEMPLATE_PRESETS: Record<
  PubmatTemplate,
  {
    label: string;
    icon: React.ReactNode;
    preset: Partial<PubmatData>;
  }
> = {
  officer: {
    label: "Officer Pubmat",
    icon: <UserSquare2 size={16} />,
    preset: {
      format: "portrait",
      visualStyle: "editorial-poster",
      eyebrow: "EXECUTIVE COMMITTEE",
      headline: "EXECUTIVE",
      accentWord: "OFFICERS",
      body: "United Youth. Shared Purpose. Lasting Peace.",
      personName: "John L. Palangeo",
      personRole: "President",
      personAffiliation: "STI College Legazpi • BS Information Technology",
      termLabel: "'26–'27",
      backdropText: "YUP-O",
    },
  },
  dpblast: {
    label: "DP Blast Frame",
    icon: <Camera size={16} />,
    preset: {
      format: "square",
      visualStyle: "bento-grid",
      eyebrow: "OFFICIAL DP BLAST",
      headline: "UNITED YOUTH.",
      accentWord: "LASTING PEACE.",
      body: "YUP-O TABUK CITY • YOUTH LEADERSHIP SUMMIT 2026",
      personName: "John L. Palangeo",
      personRole: "President • YUP-O Tabuk City",
      termLabel: "'26–'27",
    },
  },
  recruitment: {
    label: "Officer Vacancies",
    icon: <Users size={16} />,
    preset: {
      format: "square",
      visualStyle: "bento-grid",
      eyebrow: "CALL FOR OFFICERS • 2026",
      headline: "WE ARE LOOKING FOR",
      accentWord: "NEW YUP-O OFFICERS.",
      body: "Step up and serve Tabuk City youth. We are now accepting applications for vacant executive committee positions:",
      highlights:
        "Public Information Officer (PIO) | 2 SLOTS | Public relations, official announcements & community communications\nAssistant Media Content Manager (Asst. MCM) | 1 SLOT | Graphic design, visual storytelling & social media content",
      ctaNote:
        "Open to passionate high school & college student leaders in Tabuk City. Send your application via email or visit our website.",
    },
  },
  event: {
    label: "Event Poster",
    icon: <CalendarDays size={16} />,
    preset: {
      format: "square",
      visualStyle: "bento-grid",
      eyebrow: "YOUTH LEADERSHIP SUMMIT 2026",
      headline: "UNITED YOUTH. SHARED PURPOSE.",
      accentWord: "LASTING PEACE.",
      body: "Join student leaders, campus representatives, and youth advocates across Tabuk City for a full day of dialogue, collaboration, and community action.",
      date: "MARCH 28, 2026",
      time: "8:00 AM – 4:00 PM",
      venue: "Tabuk City People's Gymnasium",
    },
  },
  advisory: {
    label: "Official Advisory",
    icon: <Megaphone size={16} />,
    preset: {
      format: "square",
      visualStyle: "bento-grid",
      eyebrow: "OFFICIAL PUBLIC ADVISORY",
      headline: "GENERAL ASSEMBLY",
      accentWord: "SCHEDULE UPDATE",
      body: "All Executive Officers, Directorate members, and School Organization Representatives are advised to attend the upcoming city-wide coordination meeting.",
      highlights:
        "Bring your school organization activity plan\nOfficial YUP-O shirt or smart casual attire\nRegistration starts promptly at 8:00 AM",
    },
  },
  spotlight: {
    label: "Spotlight Quote",
    icon: <Quote size={16} />,
    preset: {
      format: "square",
      visualStyle: "bento-grid",
      eyebrow: "LEADERSHIP SPOTLIGHT",
      headline: "Lasting peace starts when young people step forward to",
      accentWord: "lead and serve together.",
      body: "Building a united, civic-minded generation across every barangay and campus in Tabuk City.",
      personName: "John L. Palangeo",
      personRole: "President, YUP-O Tabuk City",
    },
  },
  birthday: {
    label: "Happy Birthday",
    icon: <Cake size={16} />,
    preset: {
      format: "square",
      visualStyle: "editorial-poster",
      eyebrow: "YUP-O CELEBRATION",
      headline: "HAPPY",
      accentWord: "BIRTHDAY!",
      body: "Wishing you another year of good health, wisdom, and purpose as we continue empowering the youth of Tabuk City together. From your YUP-O Family!",
      personName: "John L. Palangeo",
      personRole: "President, YUP-O Tabuk City",
      date: "DECEMBER 21",
    },
  },
};

const VISUAL_STYLE_OPTIONS: {
  id: VisualStyleId;
  label: string;
  desc: string;
}[] = [
  {
    id: "bento-grid",
    label: "Bento Grid Glow",
    desc: "Luminous tiles, + crosshairs & corner brackets",
  },
  {
    id: "editorial-poster",
    label: "Editorial Poster",
    desc: "Giant backdrop type & geometric rings",
  },
  {
    id: "swiss-clean",
    label: "Swiss Clean",
    desc: "Minimalist architectural hairline grid",
  },
];

const THEME_OPTIONS: { id: BrandThemeId; label: string; swatch: string }[] = [
  { id: "midnight", label: "Midnight Studio", swatch: "#050914" },
  { id: "navy", label: "YUP-O Navy", swatch: "#0A1A40" },
  { id: "royal", label: "Royal Blue", swatch: "#12369C" },
  { id: "editorial", label: "Clean Paper", swatch: "#F6F5F0" },
];

const PHOTO_POSITIONS: { id: PhotoPosition; label: string }[] = [
  { id: "top", label: "Top (Faces)" },
  { id: "center", label: "Center" },
  { id: "bottom", label: "Bottom" },
];

const QUICK_AI_PROMPTS = [
  "Make an Officer Pubmat for Maryanne C. Blanco, Media Content Manager, Saint Tonis College",
  "Create a 1:1 DP Blast for YUP-O Youth Leadership Summit 2026",
  "Switch to Bento Grid Glow in Royal Blue and make headline bigger",
];

export default function PubmatStudioPage() {
  const [data, setData] = useState<PubmatData>(DEFAULT_PUBMAT);
  const [activeTab, setActiveTab] = useState<EditorTab>("layout");
  const [isExporting, setIsExporting] = useState(false);
  const [exportDone, setExportDone] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [scale, setScale] = useState(0.45);

  // AI Copilot State
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiReply, setAiReply] = useState<string | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeFormat =
    CANVAS_FORMATS.find((f) => f.id === data.format) ?? CANVAS_FORMATS[0];
  const isPortraitTemplate =
    data.template === "spotlight" ||
    data.template === "birthday" ||
    data.template === "officer" ||
    data.template === "dpblast";

  useEffect(() => {
    const updateScale = () => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const availWidth = Math.max(260, rect.width - 40);
      const availHeight = Math.max(260, rect.height - 68);
      const nextScale = Math.min(
        availWidth / activeFormat.width,
        availHeight / activeFormat.height,
        0.72
      );
      setScale(Math.max(0.2, nextScale));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    if (stageRef.current) observer.observe(stageRef.current);
    window.addEventListener("resize", updateScale);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, [activeFormat.width, activeFormat.height]);

  const updateField = <K extends keyof PubmatData>(
    key: K,
    value: PubmatData[K]
  ) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const applyTemplate = (template: PubmatTemplate) => {
    setData((prev) => ({
      ...prev,
      template,
      ...TEMPLATE_PRESETS[template].preset,
    }));
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    target: "photoUrl" | "logoUrl"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateField(target, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAiSubmit = async (customPrompt?: string) => {
    const promptToSend = (customPrompt ?? aiPrompt).trim();
    if (!promptToSend || aiLoading) return;

    setAiLoading(true);
    setAiReply(null);

    try {
      const res = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: promptToSend,
          currentData: data,
        }),
      });

      const json = (await res.json()) as {
        patch?: Partial<PubmatData>;
        reply?: string;
        error?: string;
      };

      if (!res.ok) {
        setAiReply(json.error || "Could not apply AI update.");
        return;
      }

      if (json.patch && Object.keys(json.patch).length > 0) {
        setData((prev) => ({ ...prev, ...json.patch }));
      }
      setAiReply(json.reply || "Design updated.");
      if (!customPrompt) setAiPrompt("");
    } catch {
      setAiReply("Network error while reaching AI Copilot.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopyDpCaption = async () => {
    try {
      await navigator.clipboard.writeText(data.dpCaption);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2000);
    } catch {
      alert("Could not copy caption automatically.");
    }
  };

  const handleExportPng = async () => {
    if (!canvasRef.current || isExporting) return;
    setIsExporting(true);
    setExportDone(false);

    try {
      const dataUrl = await toPng(canvasRef.current, {
        width: activeFormat.width,
        height: activeFormat.height,
        pixelRatio: 1.5,
        cacheBust: true,
        style: {
          transform: "none",
          margin: "0",
        },
      });

      const link = document.createElement("a");
      const safeTitle = (
        isPortraitTemplate ? data.personName : data.headline || "yupo-pubmat"
      )
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
        .slice(0, 40);

      link.download = `yupo-${data.template}-${safeTitle || "design"}.png`;
      link.href = dataUrl;
      link.click();

      setExportDone(true);
      setTimeout(() => setExportDone(false), 2400);
    } catch (error) {
      console.error("Failed to export pubmat:", error);
      alert("Export failed. If using a custom image, try uploading it again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050914] text-white flex flex-col">
      {/* Studio Top Bar */}
      <header className="sticky top-0 z-40 h-16 px-4 sm:px-6 bg-[#050914]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#FACC15]/60 bg-[#0A1633] shrink-0">
            <img
              src={data.logoUrl}
              alt="YUP-O Logo"
              className="w-full h-full object-cover scale-[1.06]"
            />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-sm sm:text-base font-black uppercase tracking-tight leading-none truncate">
              YUP-<span className="text-[#FACC15]">O</span> Pubmat Studio
            </h1>
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 mt-1 hidden sm:block">
              AI-Assisted Media &amp; Communications Studio
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={MAIN_WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-[#FACC15] transition-all"
          >
            <span>Main Website</span>
            <ExternalLink size={13} />
          </a>

          <button
            type="button"
            onClick={() => setData(DEFAULT_PUBMAT)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-all"
          >
            <RotateCcw size={14} />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={handleExportPng}
            disabled={isExporting}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#FACC15] hover:bg-white text-[#0A1633] font-black text-xs uppercase tracking-wider transition-all shadow-[0_8px_24px_-6px_rgba(250,204,21,0.45)] disabled:opacity-60"
          >
            {isExporting ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                Rendering...
              </>
            ) : exportDone ? (
              <>
                <Check size={15} />
                Downloaded
              </>
            ) : (
              <>
                <Download size={15} />
                Export PNG
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-4rem)]">
        {/* LEFT CONTROL PANEL */}
        <aside className="lg:col-span-4 bg-[#070D1E] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col">
          {/* ALWAYS-ON AI COPILOT BAR */}
          <div className="p-3.5 bg-[#0A132B] border-b border-white/10 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                <Sparkles size={13} />
                AI Design Copilot
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                Request live edits
              </span>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAiSubmit();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="e.g. Make a DP Blast for Youth Summit..."
                className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[#050914] border border-white/15 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#FACC15]"
              />
              <button
                type="submit"
                disabled={aiLoading || !aiPrompt.trim()}
                aria-label="Send AI request"
                className="p-2.5 rounded-xl bg-[#FACC15] hover:bg-white text-[#050914] disabled:opacity-50 transition-colors shrink-0"
              >
                {aiLoading ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Send size={14} />
                )}
              </button>
            </form>

            {/* Quick AI Chips */}
            <div className="flex flex-wrap gap-1.5">
              {QUICK_AI_PROMPTS.map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={aiLoading}
                  onClick={() => handleAiSubmit(chip)}
                  className="text-[10px] px-2 py-1 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors text-left truncate max-w-full"
                >
                  {chip}
                </button>
              ))}
            </div>

            {aiReply && (
              <div className="px-3 py-2 rounded-xl bg-[#1D4ED8]/20 border border-[#60A5FA]/30 text-[11px] text-blue-100 leading-relaxed">
                {aiReply}
              </div>
            )}
          </div>

          {/* Tab Switcher */}
          <div className="grid grid-cols-3 p-2 gap-1.5 border-b border-white/10 bg-[#050914]/60">
            {[
              { id: "layout" as const, label: "Template", icon: <LayoutTemplate size={14} /> },
              { id: "content" as const, label: "Content", icon: <Type size={14} /> },
              { id: "style" as const, label: "Media & Style", icon: <Palette size={14} /> },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-[11px] font-extrabold uppercase tracking-wider transition-all ${
                    active
                      ? "bg-[#FACC15] text-[#0A1633] shadow-sm"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Scrollable Form Panel */}
          <div className="p-5 space-y-6 overflow-y-auto lg:max-h-[calc(100vh-19rem)]">
            {/* TAB 1: TEMPLATE & FORMAT */}
            {activeTab === "layout" && (
              <>
                <div className="space-y-3">
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                    Pubmat Template
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(Object.keys(TEMPLATE_PRESETS) as PubmatTemplate[]).map(
                      (key) => {
                        const item = TEMPLATE_PRESETS[key];
                        const active = data.template === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => applyTemplate(key)}
                            className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                              active
                                ? "bg-[#1D4ED8]/25 border-[#FACC15] text-white shadow-md"
                                : "bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25"
                            }`}
                          >
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                active
                                  ? "bg-[#FACC15] text-[#0A1633]"
                                  : "bg-white/10 text-slate-300"
                              }`}
                            >
                              {item.icon}
                            </div>
                            <span className="text-xs font-black uppercase tracking-tight leading-tight">
                              {item.label}
                            </span>
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                    Design Style Engine
                  </label>
                  <div className="space-y-2">
                    {VISUAL_STYLE_OPTIONS.map((styleOpt) => {
                      const active = data.visualStyle === styleOpt.id;
                      return (
                        <button
                          key={styleOpt.id}
                          type="button"
                          onClick={() => updateField("visualStyle", styleOpt.id)}
                          className={`w-full p-3 rounded-xl border text-left transition-all ${
                            active
                              ? "bg-white/10 border-[#FACC15] text-white"
                              : "bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25"
                          }`}
                        >
                          <div className="text-xs font-black uppercase tracking-tight">
                            {styleOpt.label}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {styleOpt.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                    Canvas Size
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {CANVAS_FORMATS.map((fmt) => {
                      const active = data.format === fmt.id;
                      return (
                        <button
                          key={fmt.id}
                          type="button"
                          onClick={() => updateField("format", fmt.id)}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            active
                              ? "bg-white/10 border-[#FACC15] text-white"
                              : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white hover:border-white/25"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold">
                              {fmt.label}
                            </span>
                            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white/10 text-[#FACC15]">
                              {fmt.ratio}
                            </span>
                          </div>
                          <div className="text-[10px] font-mono text-slate-400 mt-1">
                            {fmt.width} × {fmt.height}px
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* TAB 2: CONTENT */}
            {activeTab === "content" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                    Top Badge / Category
                  </label>
                  <input
                    type="text"
                    value={data.eyebrow}
                    onChange={(e) => updateField("eyebrow", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                    {data.template === "spotlight"
                      ? "Quote Opening"
                      : data.template === "dpblast"
                      ? "Campaign Banner Title"
                      : "Main Headline"}
                  </label>
                  <input
                    type="text"
                    value={data.headline}
                    onChange={(e) => updateField("headline", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                    Highlighted Accent Line
                  </label>
                  <input
                    type="text"
                    value={data.accentWord}
                    onChange={(e) => updateField("accentWord", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-[#FACC15] font-semibold focus:outline-none focus:border-[#FACC15]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                    {data.template === "birthday"
                      ? "Birthday Message"
                      : data.template === "dpblast"
                      ? "Campaign Subline"
                      : "Description / Motto"}
                  </label>
                  <textarea
                    rows={3}
                    value={data.body}
                    onChange={(e) => updateField("body", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15] resize-none"
                  />
                </div>

                {isPortraitTemplate && (
                  <div className="grid grid-cols-1 gap-3 pt-2 border-t border-white/10">
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                        {data.template === "birthday"
                          ? "Celebrant Full Name"
                          : "Officer / Member Full Name"}
                      </label>
                      <input
                        type="text"
                        value={data.personName}
                        onChange={(e) =>
                          updateField("personName", e.target.value)
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                        Position / Role
                      </label>
                      <input
                        type="text"
                        value={data.personRole}
                        onChange={(e) =>
                          updateField("personRole", e.target.value)
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15]"
                      />
                    </div>

                    {data.template === "officer" && (
                      <>
                        <div>
                          <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                            School / Affiliation
                          </label>
                          <input
                            type="text"
                            value={data.personAffiliation}
                            onChange={(e) =>
                              updateField("personAffiliation", e.target.value)
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15]"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                              Term Year
                            </label>
                            <input
                              type="text"
                              value={data.termLabel}
                              onChange={(e) =>
                                updateField("termLabel", e.target.value)
                              }
                              className="w-full px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15]"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                              Giant Backdrop Word
                            </label>
                            <input
                              type="text"
                              value={data.backdropText}
                              onChange={(e) =>
                                updateField("backdropText", e.target.value)
                              }
                              className="w-full px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15]"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    {data.template === "dpblast" && (
                      <div className="space-y-2 pt-2 border-t border-white/10">
                        <div className="flex items-center justify-between">
                          <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-[#FACC15]">
                            Facebook DP Blast Caption
                          </label>
                          <button
                            type="button"
                            onClick={handleCopyDpCaption}
                            className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#FACC15] text-[#050914] hover:bg-white transition-colors"
                          >
                            {copiedCaption ? (
                              <>
                                <Check size={12} /> Copied
                              </>
                            ) : (
                              <>
                                <Copy size={12} /> Copy Caption
                              </>
                            )}
                          </button>
                        </div>
                        <textarea
                          rows={5}
                          value={data.dpCaption}
                          onChange={(e) =>
                            updateField("dpCaption", e.target.value)
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:outline-none focus:border-[#FACC15] resize-none"
                        />
                      </div>
                    )}

                    {data.template === "birthday" && (
                      <div>
                        <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                          Birthday Date (Optional)
                        </label>
                        <input
                          type="text"
                          value={data.date}
                          onChange={(e) => updateField("date", e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15]"
                        />
                      </div>
                    )}
                  </div>
                )}

                {data.template === "event" && (
                  <div className="grid grid-cols-1 gap-3 pt-2 border-t border-white/10">
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                        Date
                      </label>
                      <input
                        type="text"
                        value={data.date}
                        onChange={(e) => updateField("date", e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                        Time
                      </label>
                      <input
                        type="text"
                        value={data.time}
                        onChange={(e) => updateField("time", e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                        Venue
                      </label>
                      <input
                        type="text"
                        value={data.venue}
                        onChange={(e) => updateField("venue", e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15]"
                      />
                    </div>
                  </div>
                )}

                {data.template === "recruitment" && (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1">
                        Vacant Positions (One per line)
                      </label>
                      <p className="text-[10px] text-slate-400 mb-2">
                        Format: Position Title | Slot Badge | Short Duties
                      </p>
                      <textarea
                        rows={4}
                        value={data.highlights}
                        onChange={(e) =>
                          updateField("highlights", e.target.value)
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:outline-none focus:border-[#FACC15] resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                        Application Callout
                      </label>
                      <textarea
                        rows={2}
                        value={data.ctaNote}
                        onChange={(e) => updateField("ctaNote", e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:outline-none focus:border-[#FACC15] resize-none"
                      />
                    </div>
                  </div>
                )}

                {data.template === "advisory" && (
                  <div className="pt-2 border-t border-white/10">
                    <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                      Key Reminders (One per line)
                    </label>
                    <textarea
                      rows={4}
                      value={data.highlights}
                      onChange={(e) =>
                        updateField("highlights", e.target.value)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FACC15] resize-none"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 pt-2 border-t border-white/10">
                  <div>
                    <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                      Official Email Account (Footer Left)
                    </label>
                    <input
                      type="email"
                      value={data.footerEmail}
                      onChange={(e) =>
                        updateField("footerEmail", e.target.value)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:outline-none focus:border-[#FACC15]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                      Main Website Stamp (Footer Right)
                    </label>
                    <input
                      type="text"
                      value={data.footerLink}
                      onChange={(e) =>
                        updateField("footerLink", e.target.value)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:outline-none focus:border-[#FACC15]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: MEDIA & STYLE */}
            {activeTab === "style" && (
              <div className="space-y-6">
                <div className="space-y-2.5">
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                    {isPortraitTemplate ? "Portrait Photo" : "Background Photo"}
                  </label>

                  <div className="flex items-center gap-2">
                    <label className="flex-1 cursor-pointer flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-dashed border-white/25 text-xs font-bold uppercase tracking-wider transition-all">
                      <ImagePlus size={16} className="text-[#FACC15]" />
                      <span>
                        {data.photoUrl ? "Replace Photo" : "Upload Photo"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, "photoUrl")}
                        className="hidden"
                      />
                    </label>

                    {data.photoUrl && (
                      <button
                        type="button"
                        onClick={() => updateField("photoUrl", null)}
                        aria-label="Remove photo"
                        className="p-3 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>

                  {data.photoUrl && (
                    <div className="pt-2 space-y-3">
                      <div>
                        <span className="block text-[11px] font-mono text-slate-400 mb-1.5">
                          Photo Framing Focus
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {PHOTO_POSITIONS.map((pos) => (
                            <button
                              key={pos.id}
                              type="button"
                              onClick={() =>
                                updateField("photoPosition", pos.id)
                              }
                              className={`py-2 px-2 rounded-lg text-[11px] font-bold border transition-all ${
                                data.photoPosition === pos.id
                                  ? "bg-[#FACC15] text-[#0A1633] border-[#FACC15]"
                                  : "bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/25"
                              }`}
                            >
                              {pos.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                          <span>Photo Zoom</span>
                          <span className="text-[#FACC15]">
                            {Math.round(data.photoZoom * 100)}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min={100}
                          max={160}
                          value={Math.round(data.photoZoom * 100)}
                          onChange={(e) =>
                            updateField("photoZoom", Number(e.target.value) / 100)
                          }
                          className="w-full accent-[#FACC15]"
                        />
                      </div>
                    </div>
                  )}

                  {data.photoUrl && !isPortraitTemplate && (
                    <div className="pt-1">
                      <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                        <span>Overlay Dimming</span>
                        <span className="text-[#FACC15]">
                          {data.photoOverlayOpacity}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={20}
                        max={90}
                        value={data.photoOverlayOpacity}
                        onChange={(e) =>
                          updateField(
                            "photoOverlayOpacity",
                            Number(e.target.value)
                          )
                        }
                        className="w-full accent-[#FACC15]"
                      />
                    </div>
                  )}
                </div>

                {/* Headline Scale Slider */}
                <div className="space-y-2 pt-4 border-t border-white/10">
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span className="uppercase tracking-widest text-[#FACC15] font-bold">
                      Headline Scale
                    </span>
                    <span className="text-[#FACC15]">
                      {Math.round(data.headlineScale * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={75}
                    max={135}
                    value={Math.round(data.headlineScale * 100)}
                    onChange={(e) =>
                      updateField("headlineScale", Number(e.target.value) / 100)
                    }
                    className="w-full accent-[#FACC15]"
                  />
                </div>

                {/* Organization Logo */}
                <div className="space-y-2.5 pt-4 border-t border-white/10">
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                    Organization Emblem
                  </label>
                  <label className="cursor-pointer flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider transition-all">
                    <ImagePlus size={15} className="text-[#FACC15]" />
                    <span>Upload Custom Logo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, "logoUrl")}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Color Themes */}
                <div className="space-y-2.5 pt-4 border-t border-white/10">
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                    YUP-O Brand Theme
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {THEME_OPTIONS.map((theme) => {
                      const active = data.theme === theme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => updateField("theme", theme.id)}
                          className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-all ${
                            active
                              ? "border-[#FACC15] bg-white/10 text-white"
                              : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded-full border border-white/25 shrink-0"
                            style={{ background: theme.swatch }}
                          />
                          <span className="text-xs font-bold">
                            {theme.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Layer Toggles */}
                <div className="space-y-2.5 pt-4 border-t border-white/10">
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                    Design Layers
                  </label>
                  {[
                    { key: "showDotGrid" as const, label: "Grid & Geometric Lines" },
                    {
                      key: "showAmbientGlow" as const,
                      label: "Luminous Tiles & Accents",
                    },
                    {
                      key: "showFrameBorder" as const,
                      label: "Perimeter Hairline Frame",
                    },
                  ].map((toggle) => (
                    <button
                      key={toggle.key}
                      type="button"
                      onClick={() =>
                        updateField(toggle.key, !data[toggle.key])
                      }
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-bold text-slate-200 hover:border-white/25 transition-all"
                    >
                      <span>{toggle.label}</span>
                      <span
                        className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                          data[toggle.key]
                            ? "bg-[#FACC15] justify-end"
                            : "bg-white/15 justify-start"
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full bg-[#050914] shadow-sm" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT LIVE PREVIEW STAGE */}
        <section
          ref={stageRef}
          className="lg:col-span-8 relative flex flex-col items-center justify-center p-6 min-h-[540px] lg:min-h-0 overflow-hidden bg-[#03060E]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 mb-4 inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-mono text-slate-300">
            <span className="text-[#FACC15] font-bold">
              {activeFormat.label}
            </span>
            <span className="text-white/20">|</span>
            <span>
              {activeFormat.width} × {activeFormat.height}px
            </span>
            <span className="text-white/20">|</span>
            <span>{Math.round(scale * 100)}% View</span>
          </div>

          <div
            className="relative z-10 rounded-none overflow-hidden shadow-[0_30px_90px_-15px_rgba(0,0,0,0.85)] ring-1 ring-white/15"
            style={{
              width: `${activeFormat.width * scale}px`,
              height: `${activeFormat.height * scale}px`,
            }}
          >
            <div
              style={{
                width: `${activeFormat.width}px`,
                height: `${activeFormat.height}px`,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
            >
              <PubmatCanvas ref={canvasRef} data={data} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}