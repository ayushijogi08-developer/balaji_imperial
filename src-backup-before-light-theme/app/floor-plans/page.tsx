import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import FloorPlanViewer from "@/components/FloorPlanViewer";

export const metadata: Metadata = {
  title: `Interactive CAD Floor Plans | ${site.companyName} • ${site.state}`,
  description: `Interactive CAD floor plans for luxury residences and flats in ${site.state}. Inspect room dimensions, switch between Blueprint and Furnished architectural views, and view interior room photography.`,
  openGraph: {
    title: `CAD Floor Plans Studio | ${site.companyName}`,
    description: `Inspect volumetric room layouts, spatial dimensions, and furnished interior perspectives for Balaji Imperial residences.`,
  },
};

export default function FloorPlansPage() {
  return <FloorPlanViewer projects={projects} />;
}
