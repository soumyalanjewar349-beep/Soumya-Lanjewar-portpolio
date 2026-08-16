export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  mediaType?: 'image' | 'video' | 'mixed';
  shortDescription: string;
  fullDescription: string;
  image: string;
  galleryImages?: string[];
  videoUrl?: string;
  videoPoster?: string;
  videoDuration?: string;
  videoModel?: string;
  videoFps?: number;
  cameraMotion?: string;
  aspectRatio?: 'landscape' | 'portrait' | 'square';
  tools: string[];
  metrics?: string;
  client?: string;
  promptTechnique?: string;
  featured?: boolean;
  liveUrl?: string;
}

export interface AIProductShot {
  id: string;
  title: string;
  category: string;
  image: string;
  brand: string;
  lightingStyle: string;
  environment: string;
  renderEngine: string;
  promptSnippet: string;
  dimensions: string;
  tags: string[];
}

export interface AIVideoReel {
  id: string;
  title: string;
  brand: string;
  videoUrl: string;
  posterUrl: string;
  duration: string;
  model: string;
  resolution: string;
  aspectRatio: '16:9' | '9:16' | '1:1';
  cameraMotion: string;
  prompt: string;
  category: string;
  metrics: string;
  tags: string[];
}

export type ProjectCategory = 
  | 'All'
  | 'AI Videos'
  | 'AI Product Ads'
  | 'AI Advertising Campaigns'
  | 'Posters'
  | 'Brand Identity'
  | 'Social Media Creatives'
  | 'AI Visuals';

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  deliverables: string[];
  badge: string;
  highlightColor: string;
}

export interface Skill {
  id: string;
  name: string;
  proficiency: number;
  category: 'Core AI' | 'Design & Branding' | 'Motion & Video';
  description: string;
  tags: string[];
}

export interface ToolItem {
  name: string;
  category: string;
  icon: string;
  badge: string;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  year: string;
  type: 'certification' | 'award' | 'highlight';
  description: string;
  badgeText: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  feedback: string;
  rating: number;
  projectTag: string;
}

export interface ContactInfo {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  availability: string;
  socials: {
    instagram: string;
    youtube: string;
    linkedin: string;
    behance: string;
  };
}
