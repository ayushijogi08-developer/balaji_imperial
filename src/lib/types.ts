export interface SiteAddress {
  title: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
  fullAddress: string;
  coordinates: string;
  googleMapsUrl: string;
}

export interface SecondaryOffice {
  title: string;
  city: string;
  fullAddress: string;
  coordinates: string;
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  youtube: string;
  linkedin: string;
}

export interface SiteCounters {
  yearsExperience: string;
  deliveredLandmarks: string;
  happyFamilies: string;
  sqFtConstructed: string;
  onTimeCompliance: string;
}

export interface FounderData {
  name: string;
  title: string;
  experienceYears: string;
  quote: string;
  story: string;
}

export interface TeamMember {
  name: string;
  role: string;
  qualification: string;
}

export interface WhyChooseUsPoint {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
}

export interface TestimonialItem {
  name: string;
  residence: string;
  city: string;
  quote: string;
}

export interface TimelineItem {
  year: string;
  milestone: string;
}

export interface SiteConfig {
  companyName: string;
  brandMonogram: string;
  tagline: string;
  subTagline: string;
  descriptor: string;
  establishedYear: string;
  state: string;
  reraNumber: string;
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  email: string;
  officeAddress: SiteAddress;
  secondaryOffice: SecondaryOffice;
  officeTimings: string;
  socialLinks: SocialLinks;
  counters: SiteCounters;
  founder: FounderData;
  team: TeamMember[];
  whyChooseUs: WhyChooseUsPoint[];
  testimonials: TestimonialItem[];
  timeline: TimelineItem[];
  showSampleNotice: boolean;
}

export interface CadLayout {
  livingSalon: string;
  masterSuite: string;
  skyBalcony: string;
  kitchenPrep: string;
}

export interface FloorPlanItem {
  id?: string; // e.g. "2bhk-a". Flats point to this
  type: string;
  carpetArea: string;
  superBuiltUp: string;
  dimensionString: string;
  description: string;
  image: string;
  cadLayout: CadLayout;
}

export interface ProjectSpecs {
  ceilingHeight: string;
  structure: string;
  glazing: string;
  flooring: string;
  fittings: string;
  automation: string;
}

export interface NearbyPlace {
  place: string;
  distance: string;
}

export interface MapLocation {
  latitude: number;
  longitude: number;
  addressText: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  status: "Ongoing" | "Upcoming" | "Completed";
  location: string;
  city: string;
  state: string;
  coordinates: string;
  elevation: string;
  bhkOptions: string;
  areaSqFt: string;
  price: string;
  priceFrom?: number; // starting price in rupees, e.g. 6500000
  reraNumber: string;
  possession: string;
  progressPercent?: number;
  progressNote?: string;
  floors: string;
  shortDescription: string;
  architecturalConcept: string;
  amenities: string[];
  nearbyPlaces?: NearbyPlace[];
  mapLocation?: MapLocation;
  specs: ProjectSpecs;
  images: string[];
  floorPlan: FloorPlanItem[];
  interior: string[];
}

export type UnitStatus = "Available" | "Booked" | "Sold";

export interface Unit {
  id: string;
  projectId: string;
  tower?: string;
  floor: number;
  flatNo: string;
  type: string;      // "2 BHK", "3 BHK"
  planId: string;    // must match floorPlan[].id in projects.json
  carpetArea: string;
  facing?: string;
  price?: number;    // in rupees
  status: UnitStatus;
}
