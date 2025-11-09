import React from 'react';
import { ProjectsSection as ProjectsSectionType } from '../../types';
import SectionWrapper from './SectionWrapper';
import useSite from '../../hooks/useSite';

interface ProjectsSectionProps {
  section: ProjectsSectionType;
  isPreview?: boolean;
  onSectionClick?: (sectionId: string) => void;
  editingSectionId?: string | null;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = (props) => {
    const { section, isPreview } = props;
    const { siteData } = useSite();

    const projects = section.projects.map(proj => {
        const media = siteData.media.find(m => m.id === proj.imageId);
        return media ? { ...proj, imageUrl: media.dataUrl } : { ...proj, imageUrl: null };
    });

    return (
        <SectionWrapper {...props}>
            <h2 style={{color: 'var(--primary-color)'}} className="text-3xl font-bold mb-8 text-center">{section.title}</h2>
            
            {projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {projects.map((project) => (
                    <div key={project.id} className="group bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                        <div className="relative h-56 bg-gray-200">
                           {project.imageUrl ? (
                                <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
                           ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-500">No Image</div>
                           )}
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                            <p className="text-gray-600 mb-4 h-24 overflow-y-auto">{project.description}</p>
                            <a 
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => isPreview && e.preventDefault()}
                                className="inline-block text-white font-semibold py-2 px-4 rounded transition-colors"
                                style={{ backgroundColor: 'var(--primary-color)'}}
                            >
                                View Project
                            </a>
                        </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center text-gray-500 py-10 border-2 border-dashed rounded-lg">
                <p>{isPreview ? "Add projects in the editor." : "No projects yet."}</p>
              </div>
            )}
        </SectionWrapper>
    );
};

export default ProjectsSection;