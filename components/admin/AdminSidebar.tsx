
import React from 'react';
import useSite from '../../hooks/useSite';
import ThemeEditor from './ThemeEditor';
import SectionList from './SectionList';
import SectionEditor from './SectionEditor';
import MediaLibrary from './MediaLibrary';

interface AdminSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  editingSectionId: string | null;
  setEditingSectionId: (id: string | null) => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeTab, setActiveTab, editingSectionId, setEditingSectionId }) => {
    const { logout } = useSite();

    const renderTabContent = () => {
      if (activeTab === 'editor' && editingSectionId) {
        return <SectionEditor sectionId={editingSectionId} setEditingSectionId={setEditingSectionId} />;
      }
      switch (activeTab) {
        case 'sections':
          return <SectionList setActiveTab={setActiveTab} setEditingSectionId={setEditingSectionId} />;
        case 'theme':
          return <ThemeEditor />;
        case 'media':
          return <MediaLibrary />;
        default:
          return <SectionList setActiveTab={setActiveTab} setEditingSectionId={setEditingSectionId} />;
      }
    };
    
    return (
        <div className="w-96 bg-white shadow-lg flex flex-col h-screen">
            <div className="p-4 border-b flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-800">Admin Panel</h2>
                <button onClick={logout} className="text-sm bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600">Logout</button>
            </div>
            <div className="border-b">
                <nav className="flex -mb-px">
                    <button onClick={() => setActiveTab('sections')} className={`flex-1 py-2 px-1 text-center text-sm font-medium ${activeTab === 'sections' || activeTab === 'editor' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}>Sections</button>
                    <button onClick={() => setActiveTab('theme')} className={`flex-1 py-2 px-1 text-center text-sm font-medium ${activeTab === 'theme' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}>Theme</button>
                    <button onClick={() => setActiveTab('media')} className={`flex-1 py-2 px-1 text-center text-sm font-medium ${activeTab === 'media' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}>Media</button>
                </nav>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
                {renderTabContent()}
            </div>
        </div>
    );
};

export default AdminSidebar;
