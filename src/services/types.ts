// Strapi Image type
export type StrapiImage = {
  name: string;
  width: number;
  height: number;
  size: number;
  url: string;
  mime: string;
};

// Header component type
export type Header = {
  id: string;
  title: string;
  subtitle: string;
};

export type Feature = {
  id: string;
  title: string;
  description: string;
  image: StrapiImage;
};

export type Skill = {
  id: string;
  title: string;
  percent: number;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  image: StrapiImage;
};

export type Pricing = {
  id: string;
  title: string;
  price: string;
  period: string;
  disk_space: string;
  support: string;
  domains: string;
  license: string;
};

export type Testimonial = {
  id: string;
  name: string;
  position: string;
  comment: string;
  avatar: StrapiImage;
};

// Strapi GraphQL Response Types
export type HeroSection = {
  id: string;
  video_link: string;
  Header: Header;
  image: StrapiImage;
};

export type AboutSection = {
  id: string;
  text: string;
  Header: Header;
  image: StrapiImage;
  Skills: Skill[];
};

export type FeaturesSection = {
  id: string;
  text: string;
  Header: Header;
  Features: Feature[];
};

export type ServicesSection = {
  id: string;
  Header: Header;
  Items: Service[];
};

export type OffersSection = {
  id: string;
  toggle_left: string;
  toggle_right: string;
  Header: Header;
  Items: Pricing[];
};

export type TestimonialsSection = {
  id: string;
  Header: Header;
  Items: Testimonial[];
};

export type HomePage = {
  documentId: string;
  HeroSection: HeroSection;
  AboutSection: AboutSection;
  FeaturesSection: FeaturesSection;
  ServicesSection: ServicesSection;
  OffersSection: OffersSection;
  TestimonialsSection: TestimonialsSection;
};

export type GraphQLResponse = {
  homePage: HomePage;
  errors?: Array<{
    message: string;
    [key: string]: any;
  }>;
};
