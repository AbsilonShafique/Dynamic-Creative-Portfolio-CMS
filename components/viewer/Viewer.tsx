import React from 'react';
import useSite from '../../hooks/useSite';
import { Section, SectionType } from '../../types';
import HeroSection from './HeroSection';
import GallerySection from './GallerySection';
import TextSection from './TextSection';
import ContactSection from './ContactSection';
import AboutSection from './AboutSection';
import ProjectsSection from './ProjectsSection';
import SkillsSection from './SkillsSection';
import ViewerNavbar from './ViewerNavbar';
import Footer from './Footer';

interface ViewerProps {
    isPreview?: boolean;
    onSectionClick?: (sectionId: string) => void;
    editingSectionId?: string | null;
}

export default function Viewer({ isPreview = false, onSectionClick, editingSectionId }: ViewerProps): React.JSX.Element {
  const { siteData } = useSite();

  const renderSection = (section: Section) => {
    // FIX: Pass section prop directly inside the switch case to allow TypeScript
    // to correctly narrow the type for each specific section component.
    // Previously, a generic `sectionProps` object containing the `section` was created 
    // before the switch, preventing type narrowing and causing type errors.
    const commonProps = { isPreview, onSectionClick, editingSectionId };
    
    if (!section.visible && !isPreview) return null;

    switch (section.type) {
      case SectionType.HERO:
        return <HeroSection key={section.id} section={section} {...commonProps} />;
      case SectionType.GALLERY:
        return <GallerySection key={section.id} section={section} {...commonProps} />;
      case SectionType.TEXT:
        return <TextSection key={section.id} section={section} {...commonProps} />;
      case SectionType.CONTACT:
        return <ContactSection key={section.id} section={section} {...commonProps} />;
      case SectionType.ABOUT:
        return <AboutSection key={section.id} section={section} {...commonProps} />;
      case SectionType.PROJECTS:
        return <ProjectsSection key={section.id} section={section} {...commonProps} />;
      case SectionType.SKILLS:
        return <SkillsSection key={section.id} section={section} {...commonProps} />;
      // Add other section types here
      default:
        return null;
    }
  };

  return (
    <div className={`viewer-container ${isPreview ? 'pointer-events-auto' : ''}`}>
        {!isPreview && <ViewerNavbar />}
        <main>
            {siteData.sections.map(renderSection)}
        </main>
        {!isPreview && <Footer />}
    </div>
  );
}