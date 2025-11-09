
import React from 'react';
import { HeroSection as HeroSectionType } from '../../types';
import SectionWrapper from './SectionWrapper';

interface HeroSectionProps {
  section: HeroSectionType;
  isPreview?: boolean;
  onSectionClick?: (sectionId: string) => void;
  editingSectionId?: string | null;
}

const HeroSection: React.FC<HeroSectionProps> = (props) => {
  const { section } = props;

  const handleCTAClick = (e: React.MouseEvent) => {
    if (props.isPreview) {
      e.preventDefault();
      return;
    }
    const targetId = section.ctaButton.link.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <SectionWrapper {...props} className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <h1 style={section.headline.style} className="mb-4 animate-slide-in-up" dangerouslySetInnerHTML={{ __html: section.headline.text }}></h1>
          <p style={section.subheadline.style} className="max-w-2xl mx-auto mb-8 animate-slide-in-up [animation-delay:0.2s]" dangerouslySetInnerHTML={{ __html: section.subheadline.text }}></p>
          {section.ctaButton.text && (
            <a 
              href={section.ctaButton.link} 
              onClick={handleCTAClick}
              className="inline-block text-white font-bold py-3 px-8 rounded-full transition-transform hover:scale-105 animate-slide-in-up [animation-delay:0.4s]"
              style={{ backgroundColor: 'var(--primary-color)' }}
            >
              {section.ctaButton.text}
            </a>
          )}
        </div>
    </SectionWrapper>
  );
};

export default HeroSection;
