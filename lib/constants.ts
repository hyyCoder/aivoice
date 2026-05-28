import {
  Activity,
  AudioLines,
  Bot,
  Captions,
  Cloud,
  FileAudio,
  Languages,
  Mic2,
  Radio,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Video
} from "lucide-react";

export const acceptedFormats = ["MP3", "WAV", "M4A", "MP4", "MOV", "AVI", "MKV"];

export const enhancementPipeline = [
  "Upload audio/video",
  "Extract audio with FFmpeg",
  "Analyze noise profile",
  "Separate speech from background",
  "Apply AI enhancement chain",
  "Normalize loudness",
  "Generate transcript and subtitles",
  "Render export"
];

export const featureCards = [
  {
    icon: Sparkles,
    title: "Studio Voice Engine",
    text: "AI denoise, speech isolation, clarity boost, auto EQ, compression, de-essing, hum cleanup, and loudness mastering."
  },
  {
    icon: Video,
    title: "Video Audio Repair",
    text: "Extract, enhance, and mux clean audio back into MP4, MOV, AVI, or MKV without disturbing the original picture."
  },
  {
    icon: Bot,
    title: "Creator AI Toolkit",
    text: "Speaker detection, damaged audio recovery, transcript export, subtitles, translation, dubbing, and voice clone previews."
  },
  {
    icon: Radio,
    title: "Live Preview",
    text: "Before/after waveforms, spectrum visualization, websocket job progress, and instant comparison controls."
  },
  {
    icon: ShieldCheck,
    title: "Production Controls",
    text: "File validation, retry handling, rate limits, malware hooks, CDN-ready exports, and resilient background processing."
  },
  {
    icon: Cloud,
    title: "Cloud Workflow",
    text: "Supabase or PostgreSQL records, S3 or Cloudinary storage, share links, export history, and subscription metering."
  }
];

export const useCases = [
  { icon: Mic2, label: "Podcasts" },
  { icon: Captions, label: "Interviews" },
  { icon: AudioLines, label: "Voiceovers" },
  { icon: Activity, label: "Streams" },
  { icon: FileAudio, label: "Recordings" },
  { icon: Languages, label: "Dubbing" },
  { icon: SlidersHorizontal, label: "Mastering" }
];

export const plans = [
  {
    name: "Creator",
    price: "$19",
    blurb: "For solo creators shipping weekly audio and video.",
    features: ["10 enhanced hours/month", "HD audio exports", "Transcripts", "Recent project history"]
  },
  {
    name: "Studio",
    price: "$59",
    blurb: "For agencies, channels, editors, and production teams.",
    features: ["60 enhanced hours/month", "Video remux exports", "Multi-speaker enhancement", "Priority queue"],
    featured: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    blurb: "For platforms embedding enhancement at scale.",
    features: ["Dedicated workers", "SLA and audit logs", "Custom AI pipeline", "SSO and invoicing"]
  }
];
