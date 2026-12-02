import rawSite from "@/data/site.json";
import { SiteConfig } from "./types";

export const site: SiteConfig = rawSite as unknown as SiteConfig;

export function getSiteConfig(): SiteConfig {
  return site;
}

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || site.whatsappDefaultMessage);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export function getPhoneTel(): string {
  return `tel:${site.phone.replace(/[^0-9+]/g, "")}`;
}

export function getEmailMailto(): string {
  return `mailto:${site.email}`;
}
