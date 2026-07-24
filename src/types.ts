export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  icon: any;
}

export interface PortfolioItem {
  id: string;
  category: string;
  imageUrl: string;
  title: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface PackageData {
  id: string;
  name: string;
  price?: string;
  features: string[];
  isPopular?: boolean;
}
