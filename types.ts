export enum SectionType {
  HERO = 'hero',
  TEXT = 'text',
  GALLERY = 'gallery',
  VIDEO = 'video',
  CONTACT = 'contact',
  ABOUT = 'about',
  PROJECTS = 'projects',
  SKILLS = 'skills',
}

export type BackgroundType = 'color' | 'gradient' | 'image';
export type TextAlign = 'left' | 'center' | 'right' | 'justify';

export interface MediaItem {
  id: string;
  name: string;
  type: string; // e.g., 'image/png'
  dataUrl: string; // base64
}

export interface Background {
  type: BackgroundType;
  value: string; // hex color, css gradient, or media item id
  overlayOpacity: number; // 0 to 1
}

export interface TextStyle {
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
  color: string;
  textAlign: TextAlign;
}

export interface BaseSection {
  id: string;
  type: SectionType;
  title: string;
  visible: boolean;
  background: Background;
}

export interface HeroSection extends BaseSection {
  type: SectionType.HERO;
  headline: { text: string; style: TextStyle };
  subheadline: { text: string; style: TextStyle };
  ctaButton: { text: string; link: string; };
}

export interface TextSection extends BaseSection {
  type: SectionType.TEXT;
  content: { text: string; style: TextStyle };
}

export interface GallerySection extends BaseSection {
  type: SectionType.GALLERY;
  images: { mediaId: string; caption: string; }[];
  layout: 'grid' | 'masonry';
}

export interface VideoSection extends BaseSection {
  type: SectionType.VIDEO;
  mediaId: string;
  caption: { text: string; style: TextStyle };
}

export interface ContactSection extends BaseSection {
  type: SectionType.CONTACT;
  email: string;
  socialLinks: { platform: string; url: string; }[];
}

export interface AboutSection extends BaseSection {
    type: SectionType.ABOUT;
    profileImageId: string;
    bio: { text: string; style: TextStyle };
    skills: string[];
    resumeUrl: string;
}

export interface ProjectItem {
    id: string;
    title: string;
    description: string;
    imageId: string;
    url: string;
}

export interface ProjectsSection extends BaseSection {
    type: SectionType.PROJECTS;
    projects: ProjectItem[];
}

export interface SkillCategory {
    id: string;
    categoryTitle: string;
    skills: string[];
}
export interface SkillsSection extends BaseSection {
    type: SectionType.SKILLS;
    skillCategories: SkillCategory[];
}


export type Section = HeroSection | TextSection | GallerySection | VideoSection | ContactSection | AboutSection | ProjectsSection | SkillsSection;

export interface GlobalTheme {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string; // "Inter:sans"
}

export interface SiteData {
  theme: GlobalTheme;
  sections: Section[];
  media: MediaItem[];
}