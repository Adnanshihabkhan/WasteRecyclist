import React from "react";
import {
  BookOpen,
  ClipboardCheck,
  Compass,
  Factory,
  FileSpreadsheet,
  Gauge,
  GraduationCap,
  HardHat,
  Megaphone,
  Recycle,
  Repeat,
  Sparkles,
  Sprout,
  Trees,
  Wrench,
} from "lucide-react";
import { EnquiryServiceOption } from "@/lib/enquiryService";
import { DOWNLOADS } from "@/data/siteData";

export const SERVICE_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Recycle,
  Factory,
  Sprout,
  Repeat,
  Gauge,
  Trees,
  FileSpreadsheet,
  HardHat,
  Megaphone,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  Compass,
  Wrench,
  Sparkles,
};

export const SERVICES_SUBNAV = [
  { label: "All Services", to: "/services", exact: true },
  { label: "Circular Waste Systems", to: "/services/circular-waste" },
  { label: "Carbon & Climate", to: "/services/carbon-climate" },
  { label: "Workforce, Schools & Universities", to: "/services/training-education" },
  { label: "Advisory, Audit & Innovation", to: "/services/advisory-innovation" },
];

export const SERVICE_MEDIA_MAP: Record<string, { src: string; alt: string; caption: string }> = {
  "end-to-end-waste": {
    src: "/images/hero_banner.jpg",
    alt: "Sorted dry waste moving along a facility line",
    caption: "Structured collection, segregation, and material recovery for bulk generators.",
  },
  "mrf-expertise": {
    src: "/images/mrf_baling.jpg",
    alt: "Dry waste baling and weighing operations",
    caption: "Our 10,000 sq ft Noida MRF is now closed; layout, equipment, and operations expertise remains available.",
  },
  "composting": {
    src: "/images/plantation_drive.jpg",
    alt: "Organic compost applied to urban landscaping and native plantation",
    caption: "On-site wet waste composting supporting local landscaping and reduced landfill load.",
  },
  "10x-neutralisation": {
    src: "/images/plantation_drive.jpg",
    alt: "Urban plantation drive creating city forest habitat",
    caption: "High-sequestering urban and peri-urban city forests with five-pool biomass accounting.",
  },
  "litpik": {
    src: "/images/litpik_tool.jpg",
    alt: "Litpik collection tool",
    caption: "Stainless steel ergonomic picking tool (1 kg, 5.5 ft). 250 tools distributed with Saahas support.",
  },
};

export function getEnquiryOptionForCategory(categoryId: string, cardId: string): EnquiryServiceOption {
  if (cardId === "green-ambassadors" || cardId === "academic-leadership") return "Schools";
  if (cardId === "worker-training" || cardId === "awareness-iec") return "Training";
  if (categoryId === "carbon-climate") return "Carbon Footprint";
  if (categoryId === "advisory-innovation") return "Advisory";
  return "Waste Management";
}

export function getRelatedDownload(categoryId: string) {
  if (categoryId === "carbon-climate") {
    return DOWNLOADS.find((d) => d.id === "carbon-methodology") || DOWNLOADS[0];
  }
  if (categoryId === "circular-waste") {
    return DOWNLOADS.find((d) => d.id === "sop-9-step") || DOWNLOADS[0];
  }
  if (categoryId === "advisory-innovation") {
    return DOWNLOADS.find((d) => d.id === "brsr-guide") || DOWNLOADS[0];
  }
  return DOWNLOADS[0];
}
