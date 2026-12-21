export type PubmatTemplate =
  | "recruitment"
  | "event"
  | "advisory"
  | "spotlight"
  | "birthday";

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
  format: CanvasFormatId;
  theme: BrandThemeId;
  eyebrow: string;
  headline: string;
  accentWord: string;
  body: string;
  date: string;
  time: string;
  venue: string;
  /**
   * One item per line.
   * For Recruitment, you can use "Role Title | Badge | Short description"
   * e.g. "Public Information Officer (PIO) | 2 SLOTS | Press releases & community updates"
   */
  highlights: string;
  ctaNote: string;
  personName: string;
  personRole: string;
  footerEmail: string;
  footerLink: string;
  photoUrl: string | null;
  photoPosition: PhotoPosition;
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
  template: "recruitment",
  format: "square",
  theme: "midnight",
  eyebrow: "CALL FOR OFFICERS • 2026",
  headline: "WE ARE LOOKING FOR",
  accentWord: "NEW YUP-O OFFICERS.",
  body: "Step up and serve Tabuk City youth. We are now accepting applications for vacant executive committee positions:",
  date: "MARCH 28, 2026",
  time: "8:00 AM – 4:00 PM",
  venue: "Tabuk City People's Gymnasium",
  highlights:
    "Public Information Officer (PIO) | 2 SLOTS | Public relations, official announcements & community communications\nAssistant Media Content Manager (Asst. MCM) | 1 SLOT | Graphic design, visual storytelling & social media content",
  ctaNote:
    "Open to passionate high school & college student leaders in Tabuk City. Send your application via email or visit our website.",
  personName: "John L. Palangeo",
  personRole: "President, YUP-O Tabuk City",
  footerEmail: "youthunited4peaceorganization@gmail.com",
  footerLink: "yupo-website.vercel.app",
  photoUrl: null,
  photoPosition: "top",
  logoUrl: "/images/logo/YUP-O_LOGO.png",
  photoOverlayOpacity: 70,
  showDotGrid: true,
  showAmbientGlow: true,
  showFrameBorder: true,
};