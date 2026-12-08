export type ProductWorldId =
  | "nursery"
  | "respiratory"
  | "digestive"
  | "nutrition"
  | "topical"
  | "scientific";

export type DosageForm =
  | "Tablet"
  | "Dispersible Tablet"
  | "Capsule"
  | "Oral Syrup"
  | "Oral Suspension"
  | "Softgel Capsule"
  | "Topical Gel"
  | "Injectable Suspension";

export type RxStatus = "Rx Only" | "Nutraceutical" | "OTC";

export interface ProductWorldMeta {
  id: ProductWorldId;
  name: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  accentHex: string;
  productCount: number;
}

export interface Medicine {
  slug: string;
  brandName: string;
  composition: string;
  strength: string;
  productCode: string;
  packSize: string;
  worldId: ProductWorldId;
  therapeuticCategory: string;
  dosageForm: DosageForm;
  rxStatus: RxStatus;
  tagline: string;
  summary: string;
  keyIngredients: string[];
  indications: string[];
  mechanismOfAction: string;
  dosingSummary: string;
  storage: string;
  boxedWarning?: string;
  keyHighlights: string[];
  contraindications: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface BusinessAreaItem {
  id: string;
  title: string;
  actionLabel: string;
  summary: string;
  highlights: string[];
  targetHref: string;
}

export interface ContactDetails {
  companyName: string;
  tagline: string;
  officeAddressLine1: string;
  officeAddressLine2: string;
  cityStatePin: string;
  country: string;
  websites: string[];
  emailPlaceholder: string;
  phonePlaceholder: string;
  businessHours: string;
  mapQueryUrl: string;
}
