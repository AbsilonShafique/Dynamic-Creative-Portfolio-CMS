import React from 'react';
import { SkillsSection as SkillsSectionType } from '../../types';
import SectionWrapper from './SectionWrapper';

interface SkillsSectionProps {
  section: SkillsSectionType;
  isPreview?: boolean;
  onSectionClick?: (sectionId: string) => void;
  editingSectionId?: string | null;
}

const SkillsSection: React.FC<SkillsSectionProps> = (props) => {
    const { section, isPreview } = props;

    return (
        <SectionWrapper {...props}>
            <h2 style={{color: 'var(--primary-color)'}} className="text-3xl font-bold mb-12 text-center">{section.title}</h2>
            
            {section.skillCategories.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {section.skillCategories.map((category) => (
                        <div key={category.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                            <h3 className="text-xl font-semibold text-gray-800 border-b-2 pb-2 mb-4" style={{borderColor: 'var(--primary-color)'}}>{category.categoryTitle}</h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, index) => (
                                    <span key={index} className="bg-gray-200 text-gray-700 text-sm font-medium px-4 py-2 rounded-full">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center text-gray-500 py-10 border-2 border-dashed rounded-lg">
                    <p>{isPreview ? "Add skill categories in the editor." : "No skills listed yet."}</p>
                </div>
            )}
        </SectionWrapper>
    );
};

export default SkillsSection;