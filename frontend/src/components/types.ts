export type Destination = {
  id: number;
  name: string;
  slug: string;
  region: string;
  short_description: string;
  hero_image: string;
  seo_title?: string;
  seo_description?: string;
};

export type TourPackage = {
  id: number;
  title: string;
  slug: string;
  destination_name: string;
  destination_slug?: string;
  duration_days: number;
  starting_price: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  hero_image: string;
  seo_title?: string;
  seo_description?: string;
};

export type Testimonial = {
  id: number;
  name: string;
  location: string;
  rating: number;
  review: string;
};

export type Enquiry = {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
  package: number | null;
};
