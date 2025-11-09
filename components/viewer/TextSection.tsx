
import React from 'react';
import { TextSection as TextSectionType } from '../../types';
import SectionWrapper from './SectionWrapper';

interface TextSectionProps {
  section: TextSectionType;
  isPreview?: boolean;
  onSectionClick?: (sectionId: string) => void;
  editingSectionId?: string | null;
}

const TextSection: React.FC<TextSectionProps> = (props) => {
  const { section } = props;
  return (
    <SectionWrapper {...props}>
      <h2 style={{color: 'var(--primary-color)'}} className="text-3xl font-bold mb-4 text-center">{section.title}</h2>
      <div style={section.content.style} className="max-w-3xl mx-auto" dangerouslySetInnerHTML={{ __html: section.content.text }}></div>
    </SectionWrapper>
  );
};

export default TextSection;
