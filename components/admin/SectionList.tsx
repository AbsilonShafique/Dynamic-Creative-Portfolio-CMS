
import React, { useState } from 'react';
import useSite from '../../hooks/useSite';
import { Section, SectionType } from '../../types';
import { createNewSection } from '../../constants';

interface SectionListProps {
  setActiveTab: (tab: string) => void;
  setEditingSectionId: (id: string) => void;
}

const SectionList: React.FC<SectionListProps> = ({ setActiveTab, setEditingSectionId }) => {
    const { siteData, dispatch } = useSite();
    const [draggedItem, setDraggedItem] = useState<Section | null>(null);

    const handleEdit = (id: string) => {
        setEditingSectionId(id);
        setActiveTab('editor');
    };

    const handleVisibilityToggle = (section: Section) => {
        dispatch({ type: 'UPDATE_SECTION', payload: { ...section, visible: !section.visible } });
    };

    const handleDelete = (id: string) => {
        if (window.confirm('Are you sure you want to delete this section?')) {
            dispatch({ type: 'DELETE_SECTION', payload: id });
        }
    };
    
    const handleAddSection = (type: SectionType) => {
        const newSection = createNewSection(type);
        dispatch({ type: 'ADD_SECTION', payload: newSection });
        setEditingSectionId(newSection.id);
        setActiveTab('editor');
    };

    const onDragStart = (e: React.DragEvent<HTMLDivElement>, section: Section) => {
        setDraggedItem(section);
        e.dataTransfer.effectAllowed = 'move';
    };

    const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const onDrop = (e: React.DragEvent<HTMLDivElement>, targetSection: Section) => {
        e.preventDefault();
        if (!draggedItem || draggedItem.id === targetSection.id) return;

        const currentIndex = siteData.sections.findIndex(s => s.id === draggedItem.id);
        const targetIndex = siteData.sections.findIndex(s => s.id === targetSection.id);
        
        let newSections = [...siteData.sections];
        const [removed] = newSections.splice(currentIndex, 1);
        newSections.splice(targetIndex, 0, removed);
        
        dispatch({ type: 'REORDER_SECTIONS', payload: newSections });
        setDraggedItem(null);
    };

    return (
        <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-700">Manage Sections</h3>
            <div className="space-y-2">
                {siteData.sections.map(section => (
                    <div 
                        key={section.id} 
                        className="bg-gray-50 p-2 rounded-md border flex items-center justify-between"
                        draggable
                        onDragStart={(e) => onDragStart(e, section)}
                        onDragOver={onDragOver}
                        onDrop={(e) => onDrop(e, section)}
                    >
                        <div className="flex items-center space-x-2">
                            <span className="cursor-move text-gray-400">☰</span>
                            <span className="font-medium text-gray-800">{section.title} ({section.type})</span>
                        </div>
                        <div className="flex items-center space-x-1">
                             <button onClick={() => handleVisibilityToggle(section)} title={section.visible ? 'Hide' : 'Show'}>
                                {section.visible ? '👁️' : '🙈'}
                            </button>
                            <button onClick={() => handleEdit(section.id)} className="text-blue-500 hover:text-blue-700 p-1">✏️</button>
                            <button onClick={() => handleDelete(section.id)} className="text-red-500 hover:text-red-700 p-1">🗑️</button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-6">
                <h4 className="font-semibold mb-2 text-gray-700">Add New Section</h4>
                <div className="grid grid-cols-2 gap-2">
                    {Object.values(SectionType).map(type => (
                        <button key={type} onClick={() => handleAddSection(type)} className="w-full text-sm bg-indigo-500 text-white py-2 rounded-md hover:bg-indigo-600 transition-colors">
                            + {type.charAt(0).toUpperCase() + type.slice(1)}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SectionList;
