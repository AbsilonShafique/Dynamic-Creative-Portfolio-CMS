
import React from 'react';
import { ContactSection as ContactSectionType } from '../../types';
import SectionWrapper from './SectionWrapper';

interface ContactSectionProps {
  section: ContactSectionType;
  isPreview?: boolean;
  onSectionClick?: (sectionId: string) => void;
  editingSectionId?: string | null;
}

const ContactSection: React.FC<ContactSectionProps> = (props) => {
  const { section, isPreview } = props;
  const isDarkBg = section.background.type === 'color' && section.background.value < '#808080' || section.background.type !== 'color';

  return (
    <SectionWrapper {...props}>
        <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4" style={{color: isDarkBg ? 'white' : 'var(--primary-color)'}}>{section.title}</h2>
            <p className={`mb-8 ${isDarkBg ? 'text-gray-300' : 'text-gray-600'}`}>Feel free to reach out. I'm always open to discussing new projects, creative ideas or opportunities to be part of an ambitious vision.</p>
            <a href={`mailto:${section.email}`} className="text-lg md:text-xl font-semibold" style={{ color: 'var(--primary-color)' }}>{section.email}</a>

            <div className="flex justify-center space-x-6 mt-8">
                {section.socialLinks.map(link => (
                    <a 
                        key={link.platform} 
                        href={link.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className={`${isDarkBg ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-800'} transition-colors`}
                        onClick={(e) => isPreview && e.preventDefault()}
                    >
                        <span className="sr-only">{link.platform}</span>
                        {/* Basic icon placeholder */}
                        <div className="w-6 h-6 border rounded-full flex items-center justify-center text-xs">{link.platform.substring(0,2)}</div>
                    </a>
                ))}
            </div>
        </div>
    </SectionWrapper>
  );
};

export default ContactSection;
