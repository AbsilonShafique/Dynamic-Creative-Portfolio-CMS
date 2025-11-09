
import React, { useState } from 'react';
import Viewer from '../viewer/Viewer';
import AdminSidebar from './AdminSidebar';

export default function AdminDashboard(): React.JSX.Element {
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('sections');

  const handleSectionClick = (sectionId: string) => {
    setEditingSectionId(sectionId);
    setActiveTab('editor');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        editingSectionId={editingSectionId}
        setEditingSectionId={setEditingSectionId}
      />
      <div className="flex-1 overflow-y-auto">
        <Viewer 
          isPreview={true} 
          onSectionClick={handleSectionClick} 
          editingSectionId={editingSectionId}
        />
      </div>
    </div>
  );
}
