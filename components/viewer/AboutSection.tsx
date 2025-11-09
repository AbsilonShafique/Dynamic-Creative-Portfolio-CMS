
import React from 'react';
import { AboutSection as AboutSectionType } from '../../types';
import SectionWrapper from './SectionWrapper';
import useSite from '../../hooks/useSite';

interface AboutSectionProps {
    section: AboutSectionType;
    isPreview?: boolean;
    onSectionClick?: (sectionId: string) => void;
    editingSectionId?: string | null;
}

const AboutSection: React.FC<AboutSectionProps> = (props) => {
    const { section } = props;
    const { siteData } = useSite();
    const profileImage = siteData.media.find(m => m.id === section.profileImageId);

    return (
        <SectionWrapper {...props}>
            <div className="grid md:grid-cols-3 gap-12 items-center">
                <div className="md:col-span-1 flex justify-center">
                    {profileImage ? (
                        <img src={profileImage.dataUrl} alt="Profile" className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-lg" />
                    ) : (
                        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gray-300 flex items-center justify-center text-gray-500">
                           {props.isPreview ? "Select Image" : "No Image"}
                        </div>
                    )}
                </div>
                <div className="md:col-span-2 text-center md:text-left">
                    <h2 style={{color: 'var(--primary-color)'}} className="text-3xl font-bold mb-4">{section.title}</h2>
                    <p style={section.bio.style} className="mb-6" dangerouslySetInnerHTML={{__html: section.bio.text}}></p>
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-6">
                        {section.skills.map((skill, index) => (
                            <span key={index} className="bg-gray-200 text-gray-700 text-sm font-medium px-3 py-1 rounded-full">{skill}</span>
                        ))}
                    </div>
                    {section.resumeUrl && (
                        <a 
                            href={section.resumeUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-block text-white font-bold py-2 px-6 rounded-full transition-transform hover:scale-105"
                            style={{ backgroundColor: 'var(--primary-color)' }}
                            onClick={(e) => props.isPreview && e.preventDefault()}
                        >
                            Download Resume
                        </a>
                    )}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default AboutSection;
