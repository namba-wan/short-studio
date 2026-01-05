export type PackageType = "demo" | "pro" | "premium";

export interface Package {
  id: PackageType;
  name: string;
  price: number;
  videoCount: string;
  revisionLimit: number | "unlimited";
  features: string[];
  popular?: boolean;
  isDemo?: boolean;
}

export interface OrderFormData {
  email: string;
  requirements: string;
  purpose: string;
  package: PackageType;
  pdfFiles: File[];
}

export interface Order {
  id: string;
  email: string;
  package: PackageType;
  requirements: string | null;
  purpose: string | null;
  total_price: number;
  pdf_urls: string[];
  status: "pending" | "processing" | "completed";
  created_at: string;
}
