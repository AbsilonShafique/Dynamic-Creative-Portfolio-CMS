import React from 'react';
import useSite from '../../hooks/useSite';
import { Section, TextStyle, Background, HeroSection, AboutSection, GallerySection, ProjectsSection, SkillsSection } from '../../types';
import { v4 as uuidv4 } from 'uuid';

interface SectionEditorProps {
    sectionId: string;
    setEditingSectionId: (id: string | null) => void;
}

const EditorField: React.FC<{label: string, children: React.ReactNode}> = ({ label, children }) => (
    <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        {children}
    </div>
);

const TextInput: React.FC<{ value: string; onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void; isTextArea?: boolean }> = ({ value, onChange, isTextArea = false }) => {
    const commonProps = {
        value,
        onChange,
        className: "w-full p-1 border border-gray-300 rounded-md shadow-sm"
    };
    return isTextArea ? <textarea {...commonProps} rows={3} /> : <input type="text" {...commonProps} />;
};


const ColorInput: React.FC<{ value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ value, onChange }) => (
    <input type="color" value={value} onChange={onChange} className="w-full h-8 p-0 border-none rounded-md" />
);


const SectionEditor: React.FC<SectionEditorProps> = ({ sectionId, setEditingSectionId }) => {
    const { siteData, dispatch } = useSite();
    const section = siteData.sections.find(s => s.id === sectionId);

    if (!section) return null;

    const updateSection = (updatedFields: Partial<Section>) => {
        dispatch({ type: 'UPDATE_SECTION', payload: { ...section, ...updatedFields } as Section });
    };

    const updateTextStyle = (styleKey: keyof Section, nestedKey: string, updatedStyle: Partial<TextStyle>) => {
        const currentSection = section as any;
        updateSection({ [styleKey]: { ...currentSection[styleKey], [nestedKey]: { ...currentSection[styleKey][nestedKey], ...updatedStyle } } } as Partial<Section>);
    };

    const updateBackground = (updatedBg: Partial<Background>) => {
        updateSection({ background: { ...section.background, ...updatedBg }});
    };
    
    const renderTextStyleEditor = (label: string, style: TextStyle, onUpdate: (updatedStyle: Partial<TextStyle>) => void) => (
      <div className="p-2 border rounded-md my-2">
        <p className="font-semibold text-md mb-2">{label}</p>
        <EditorField label="Color">
            <ColorInput value={style.color} onChange={e => onUpdate({ color: e.target.value })} />
        </EditorField>
        {/* Add more style editors here (font, size, etc.) */}
      </div>
    );
    
    const renderCommonFields = () => (
        <>
            <EditorField label="Section Title (for nav)">
                <TextInput value={section.title} onChange={e => updateSection({ title: e.target.value })} />
            </EditorField>
            <div className="p-2 border rounded-md">
                <p className="font-semibold text-md mb-2">Background</p>
                <EditorField label="Type">
                    <select value={section.background.type} onChange={e => updateBackground({ type: e.target.value as Background['type'] })} className="w-full p-1 border border-gray-300 rounded-md">
                        <option value="color">Color</option>
                        <option value="gradient">Gradient</option>
                        <option value="image">Image</option>
                    </select>
                </EditorField>
                {section.background.type === 'image' ? (
                     <EditorField label="Image">
                        <select value={section.background.value} onChange={e => updateBackground({value: e.target.value})} className="w-full p-1 border border-gray-300 rounded-md">
                            <option value="">Select Image</option>
                            {siteData.media.filter(m => m.type.startsWith('image/')).map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                        </select>
                    </EditorField>
                ) : (
                    <EditorField label="Value">
                        {section.background.type === 'color' ? <ColorInput value={section.background.value} onChange={e => updateBackground({ value: e.target.value })} />
                        : <TextInput value={section.background.value} onChange={e => updateBackground({ value: e.target.value })} />}
                    </EditorField>
                )}
                 <EditorField label="Overlay Opacity">
                    <input type="range" min="0" max="1" step="0.1" value={section.background.overlayOpacity} onChange={e => updateBackground({ overlayOpacity: parseFloat(e.target.value) })} />
                 </EditorField>
            </div>
        </>
    );

    const renderSectionSpecificFields = () => {
        switch (section.type) {
            case 'hero': {
                const hero = section as HeroSection;
                return <>
                    <EditorField label="Headline Text">
                        <TextInput value={hero.headline.text} onChange={e => updateSection({ headline: { ...hero.headline, text: e.target.value } })} />
                    </EditorField>
                    {renderTextStyleEditor('Headline Style', hero.headline.style, (s) => updateSection({ headline: { ...hero.headline, style: {...hero.headline.style, ...s} } }))}
                     <EditorField label="Subheadline Text">
                        <TextInput value={hero.subheadline.text} onChange={e => updateSection({ subheadline: { ...hero.subheadline, text: e.target.value } })} />
                    </EditorField>
                    {renderTextStyleEditor('Subheadline Style', hero.subheadline.style, (s) => updateSection({ subheadline: { ...hero.subheadline, style: {...hero.subheadline.style, ...s} } }))}
                </>;
            }
            case 'about': {
                const about = section as AboutSection;
                return <>
                    <EditorField label="Profile Image">
                         <select value={about.profileImageId} onChange={e => updateSection({profileImageId: e.target.value})} className="w-full p-1 border border-gray-300 rounded-md">
                            <option value="">Select Image</option>
                            {siteData.media.filter(m => m.type.startsWith('image/')).map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                        </select>
                    </EditorField>
                    <EditorField label="Bio Text">
                      <TextInput value={about.bio.text} onChange={e => updateSection({bio: {...about.bio, text: e.target.value}})} isTextArea={true}/>
                    </EditorField>
                    <EditorField label="Skills (comma-separated)">
                        <TextInput value={about.skills.join(', ')} onChange={e => updateSection({skills: e.target.value.split(',').map(s => s.trim())})} />
                    </EditorField>
                </>;
            }
            case 'gallery': {
                const gallery = section as GallerySection;
                return <>
                  <h4 className="font-semibold mt-4">Gallery Images</h4>
                  {gallery.images.map((img, index) => (
                    <div key={index} className="flex items-center space-x-2 my-2 p-2 border rounded">
                       <select value={img.mediaId} onChange={e => {
                           const newImages = [...gallery.images];
                           newImages[index].mediaId = e.target.value;
                           updateSection({ images: newImages });
                       }} className="flex-1 p-1 border border-gray-300 rounded-md">
                         <option value="">Select Image</option>
                         {siteData.media.filter(m => m.type.startsWith('image/')).map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                       </select>
                       <button onClick={() => {
                          const newImages = gallery.images.filter((_, i) => i !== index);
                          updateSection({images: newImages});
                       }} className="text-red-500 hover:text-red-700 font-bold">X</button>
                    </div>
                  ))}
                  <button onClick={() => updateSection({images: [...gallery.images, {mediaId: '', caption: 'New Image'}]})} className="text-sm bg-blue-500 text-white py-1 px-2 rounded mt-2">+ Add Image</button>
                </>;
            }
            case 'projects': {
                const projectsSection = section as ProjectsSection;
                const updateProject = (projectId: string, updatedFields: object) => {
                    const updatedProjects = projectsSection.projects.map(p => p.id === projectId ? { ...p, ...updatedFields } : p);
                    updateSection({ projects: updatedProjects });
                };
                return <>
                    <h4 className="font-semibold mt-4">Projects</h4>
                    {projectsSection.projects.map(project => (
                        <div key={project.id} className="p-3 my-2 border rounded-md space-y-2">
                            <EditorField label="Project Title"><TextInput value={project.title} onChange={e => updateProject(project.id, { title: e.target.value })} /></EditorField>
                            <EditorField label="Description"><TextInput value={project.description} onChange={e => updateProject(project.id, { description: e.target.value })} isTextArea={true} /></EditorField>
                            <EditorField label="URL"><TextInput value={project.url} onChange={e => updateProject(project.id, { url: e.target.value })} /></EditorField>
                            <EditorField label="Image">
                                <select value={project.imageId} onChange={e => updateProject(project.id, { imageId: e.target.value })} className="w-full p-1 border rounded-md">
                                    <option value="">Select Image</option>
                                    {siteData.media.filter(m => m.type.startsWith('image/')).map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                                </select>
                            </EditorField>
                            <button onClick={() => updateSection({ projects: projectsSection.projects.filter(p => p.id !== project.id) })} className="text-xs bg-red-500 text-white py-1 px-2 rounded">Delete Project</button>
                        </div>
                    ))}
                    <button onClick={() => updateSection({ projects: [...projectsSection.projects, { id: uuidv4(), title: 'New Project', description: '', imageId: '', url: '' }]})} className="text-sm bg-blue-500 text-white py-1 px-2 rounded mt-2">+ Add Project</button>
                </>;
            }
             case 'skills': {
                const skillsSection = section as SkillsSection;
                const updateCategory = (catId: string, updatedFields: object) => {
                    const updatedCategories = skillsSection.skillCategories.map(c => c.id === catId ? { ...c, ...updatedFields } : c);
                    updateSection({ skillCategories: updatedCategories });
                };
                 return <>
                    <h4 className="font-semibold mt-4">Skill Categories</h4>
                    {skillsSection.skillCategories.map(cat => (
                        <div key={cat.id} className="p-3 my-2 border rounded-md space-y-2">
                            <EditorField label="Category Title"><TextInput value={cat.categoryTitle} onChange={e => updateCategory(cat.id, { categoryTitle: e.target.value })} /></EditorField>
                            <EditorField label="Skills (comma-separated)"><TextInput value={cat.skills.join(', ')} onChange={e => updateCategory(cat.id, { skills: e.target.value.split(',').map(s => s.trim()) })} /></EditorField>
                             <button onClick={() => updateSection({ skillCategories: skillsSection.skillCategories.filter(c => c.id !== cat.id) })} className="text-xs bg-red-500 text-white py-1 px-2 rounded">Delete Category</button>
                        </div>
                    ))}
                    <button onClick={() => updateSection({ skillCategories: [...skillsSection.skillCategories, { id: uuidv4(), categoryTitle: 'New Category', skills: [] }]})} className="text-sm bg-blue-500 text-white py-1 px-2 rounded mt-2">+ Add Category</button>
                </>;
            }
            default:
                return <p>No specific settings for this section type.</p>;
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Editing: {section.type}</h3>
              <button onClick={() => setEditingSectionId(null)} className="text-sm text-gray-500 hover:text-gray-800">← Back</button>
            </div>
            {renderCommonFields()}
            {renderSectionSpecificFields()}
        </div>
    );
};

export default SectionEditor;