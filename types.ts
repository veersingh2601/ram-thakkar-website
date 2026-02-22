
export interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface Testimonial {
  stars: number;
  text: string;
  author: string;
  role: string;
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
  linkedin: string;
}
