
import React from 'react';
import { BaseSection, MediaItem } from '../../types';
import useSite from '../../hooks/useSite';

interface SectionWrapperProps {
  section: BaseSection;
  children: React.ReactNode;
  className?: string;
  isPreview?: boolean;
  onSectionClick?: (sectionId: string) => void;
  editingSectionId?: string | null;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ section, children, className = '', isPreview, onSectionClick, editingSectionId }) => {
  const { siteData } = useSite();

  const getBackgroundStyle = () => {
    const { type, value, overlayOpacity } = section.background;
    let bgStyle: React.CSSProperties = {};
    if (type === 'color') {
      bgStyle.backgroundColor = value;
    } else if (type === 'gradient') {
      bgStyle.backgroundImage = value;
    } else if (type === 'image') {
      const image = siteData.media.find(m => m.id === value);
      if (image) {
        bgStyle.backgroundImage = `url(${image.dataUrl})`;
        bgStyle.backgroundSize = 'cover';
        bgStyle.backgroundPosition = 'center';
      }
    }
    return bgStyle;
  };
  
  const isEditing = isPreview && editingSectionId === section.id;

  const handleClick = (e: React.MouseEvent) => {
    if (isPreview && onSectionClick) {
      e.preventDefault();
      e.stopPropagation();
      onSectionClick(section.id);
    }
  };

  return (
    <section
      id={section.title.toLowerCase().replace(/\s+/g, '-')}
      style={getBackgroundStyle()}
      className={`relative py-16 md:py-24 ${className} ${!section.visible && isPreview ? 'opacity-40' : ''} ${isPreview ? 'cursor-pointer hover:outline outline-2 outline-blue-500' : ''} ${isEditing ? 'outline outline-4 outline-green-500' : ''}`}
      onClick={handleClick}
    >
      <div className="absolute inset-0 bg-black" style={{ opacity: section.background.overlayOpacity || 0 }}></div>
      <div className="relative container mx-auto px-4 z-10">
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;
