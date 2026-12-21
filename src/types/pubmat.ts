export type PubmatTemplate =
  | "officer"
  | "dpblast"
  | "recruitment"
  | "event"
  | "advisory"
  | "spotlight"
  | "birthday";

export type VisualStyleId = "bento-grid" | "editorial-poster" | "swiss-clean";

export type CanvasFormatId = "square" | "portrait" | "story" | "landscape";

export type BrandThemeId = "midnight" | "navy" | "royal" | "editorial";

export type PhotoPosition = "top" | "center" | "bottom";

export interface CanvasFormat {
  id: CanvasFormatId;
  label: string;
  ratio: string;
  width: number;
  height: number;
}

export interface PubmatData {
  template: PubmatTemplate;
  visualStyle: VisualStyleId;
  format: CanvasFormatId;
  theme: BrandThemeId;
  eyebrow: string;
  headline: string;
  accentWord: string;
  body: string;
  date: string;
  time: string;
  venue: string;
  highlights: string;
  ctaNote: string;
  personName: string;
  personRole: string;
  personAffiliation: string;
  termLabel: string;
  backdropText: string;
  dpCaption: string;
  footerEmail: string;
  footerLink: string;
  photoUrl: string | null;
  photoPosition: PhotoPosition;
  photoZoom: number; // 1.0 to 1.6
  headlineScale: number; // 0.75 to 1.35
  logoUrl: string;
  photoOverlayOpacity: number;
  showDotGrid: boolean;
  showAmbientGlow: boolean;
  showFrameBorder: boolean;
}

export const CANVAS_FORMATS: CanvasFormat[] = [
  { id: "square", label: "Square Post", ratio: "1:1", width: 1080, height: 1080 },
  { id: "portrait", label: "FB / IG Portrait", ratio: "4:5", width: 1080, height: 1350 },
  { id: "story", label: "Story / Reel Cover", ratio: "9:16", width: 1080, height: 1920 },
  { id: "landscape", label: "Event Banner", ratio: "16:9", width: 1280, height: 720 },
];

export const MAIN_WEBSITE_URL = "https://yupo-website.vercel.app/";

export const DEFAULT_PUBMAT: PubmatData = {
  template: "officer",
  visualStyle: "bento-grid",
  format: "portrait",
  theme: "midnight",
  eyebrow: "EXECUTIVE COMMITTEE",
  headline: "EXECUTIVE",
  accentWord: "OFFICERS",
  body: "United Youth. Shared Purpose. Lasting Peace.",
  date: "MARCH 28, 2026",
  time: "8:00 AM – 4:00 PM",
  venue: "Tabuk City People's Gymnasium",
  highlights:
    "Public Information Officer (PIO) | 2 SLOTS | Public relations, official announcements & community communications\nAssistant Media Content Manager (Asst. MCM) | 1 SLOT | Graphic design, visual storytelling & social media content",
  ctaNote:
    "Open to passionate high school & college student leaders in Tabuk City. Send your application via email or visit our website.",
  personName: "John L. Palangeo",
  personRole: "President",
  personAffiliation: "STI College Legazpi • BS Information Technology",
  termLabel: "'26–'27",
  backdropText: "YUP-O",
  dpCaption:
    "UNITED YOUTH. SHARED PURPOSE. LASTING PEACE. ✨\n\nI am [Your Name], proudly standing with the Youth United for Peace Organization (YUP-O) — Tabuk City!\n\nTogether, let's lead, serve, and build meaningful change across our campuses and communities.\n\n#YUPO #TabukCityYouth #UnitedYouthForPeace",
  footerEmail: "yupotabukcity@gmail.com",
  footerLink: "yupo-website.vercel.app",
  photoUrl: null,
  photoPosition: "top",
  photoZoom: 1,
  headlineScale: 1,
  logoUrl: "/images/logo/YUP-O_LOGO.png",
  photoOverlayOpacity: 68,
  showDotGrid: true,
  showAmbientGlow: true,
  showFrameBorder: true,
};