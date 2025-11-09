import { SiteData, SectionType, Section } from './types';
import { v4 as uuidv4 } from 'uuid';

export const FONT_OPTIONS = [
    { name: 'Inter (Sans-Serif)', value: 'Inter:sans-serif' },
    { name: 'Playfair Display (Serif)', value: 'Playfair Display:serif' },
    { name: 'Roboto Mono (Monospace)', value: 'Roboto Mono:monospace' },
];

const defaultHeadlineStyle = {
    fontFamily: 'Playfair Display:serif',
    fontSize: '4rem',
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center' as const,
};

const defaultSubheadlineStyle = {
    fontFamily: 'Inter:sans-serif',
    fontSize: '1.25rem',
    fontWeight: '400',
    color: '#E5E7EB',
    textAlign: 'center' as const,
};

const defaultBodyStyle = {
    fontFamily: 'Inter:sans-serif',
    fontSize: '1rem',
    fontWeight: '400',
    color: '#111827',
    textAlign: 'left' as const,
};

export const DEFAULT_SITE_DATA: SiteData = {
  theme: {
    primaryColor: '#4F46E5',
    secondaryColor: '#EC4899',
    backgroundColor: '#F9FAFB',
    textColor: '#1F2937',
    fontFamily: 'Inter:sans-serif',
  },
  media: [],
  sections: [
    {
      id: uuidv4(),
      type: SectionType.HERO,
      title: 'Home',
      visible: true,
      background: {
        type: 'gradient',
        value: 'linear-gradient(to right, #4f46e5, #ec4899)',
        overlayOpacity: 0.5,
      },
      headline: { text: 'Welcome to My Portfolio', style: defaultHeadlineStyle },
      subheadline: { text: 'A showcase of my creative work and projects.', style: defaultSubheadlineStyle },
      ctaButton: { text: 'View My Work', link: '#projects' },
    },
    {
        id: uuidv4(),
        type: SectionType.ABOUT,
        title: 'About',
        visible: true,
        background: { type: 'color', value: '#FFFFFF', overlayOpacity: 0 },
        profileImageId: '',
        bio: { text: "I'm a passionate creator and developer with a love for building beautiful and functional web experiences. I specialize in React, TypeScript, and crafting intuitive user interfaces.", style: { ...defaultBodyStyle, textAlign: 'center' } },
        skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'UI/UX Design'],
        resumeUrl: '',
    },
    {
      id: uuidv4(),
      type: SectionType.PROJECTS,
      title: 'Projects',
      visible: true,
      background: { type: 'color', value: '#F9FAFB', overlayOpacity: 0 },
      projects: [],
    },
    {
      id: uuidv4(),
      type: SectionType.SKILLS,
      title: 'Skills',
      visible: true,
      background: { type: 'color', value: '#FFFFFF', overlayOpacity: 0 },
      skillCategories: [
        { id: uuidv4(), categoryTitle: 'Frontend', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue'] },
        { id: uuidv4(), categoryTitle: 'Backend', skills: ['Node.js', 'Express', 'Python', 'Django'] },
        { id: uuidv4(), categoryTitle: 'Tools', skills: ['Git', 'Webpack', 'Figma', 'Docker'] },
      ]
    },
    {
      id: uuidv4(),
      type: SectionType.GALLERY,
      title: 'Gallery',
      visible: true,
      background: { type: 'color', value: '#F9FAFB', overlayOpacity: 0 },
      images: [],
      layout: 'grid',
    },
    {
        id: uuidv4(),
        type: SectionType.CONTACT,
        title: 'Contact',
        visible: true,
        background: { type: 'color', value: '#111827', overlayOpacity: 0 },
        email: 'hello@example.com',
        socialLinks: [
            { platform: 'Twitter', url: 'https://twitter.com' },
            { platform: 'LinkedIn', url: 'https://linkedin.com' },
            { platform: 'GitHub', url: 'https://github.com' }
        ]
    }
  ],
};

export const createNewSection = (type: SectionType): Section => {
    const newId = uuidv4();
    const baseSection = {
        id: newId,
        type,
        title: type.charAt(0).toUpperCase() + type.slice(1),
        visible: true,
        background: { type: 'color' as const, value: '#FFFFFF', overlayOpacity: 0 },
    };

    switch (type) {
        case SectionType.HERO:
            return { ...baseSection, type: SectionType.HERO, title: 'Hero', headline: { text: 'New Hero Headline', style: defaultHeadlineStyle }, subheadline: { text: 'Subheadline', style: defaultSubheadlineStyle }, ctaButton: { text: 'Learn More', link: '#' } };
        case SectionType.ABOUT:
            return { ...baseSection, type: SectionType.ABOUT, title: 'About', profileImageId: '', bio: { text: 'New bio content goes here.', style: defaultBodyStyle}, skills: [], resumeUrl: '' };
        case SectionType.TEXT:
            return { ...baseSection, type: SectionType.TEXT, title: 'Text', content: { text: 'New text content goes here.', style: defaultBodyStyle } };
        case SectionType.PROJECTS:
            return { ...baseSection, type: SectionType.PROJECTS, title: 'Projects', projects: [] };
        case SectionType.SKILLS:
            return { ...baseSection, type: SectionType.SKILLS, title: 'Skills', skillCategories: [] };
        case SectionType.GALLERY:
            return { ...baseSection, type: SectionType.GALLERY, title: 'Gallery', images: [], layout: 'grid' };
        case SectionType.VIDEO:
            return { ...baseSection, type: SectionType.VIDEO, title: 'Video', mediaId: '', caption: { text: 'Video Caption', style: defaultSubheadlineStyle } };
        case SectionType.CONTACT:
            return { ...baseSection, type: SectionType.CONTACT, title: 'Contact', email: 'your.email@example.com', socialLinks: [] };
        default:
            throw new Error('Unknown section type');
    }
}