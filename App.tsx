
import React from 'react';
import useSite from './hooks/useSite';
import Viewer from './components/viewer/Viewer';
import AdminDashboard from './components/admin/AdminDashboard';
import Login from './components/admin/Login';

export default function App(): React.JSX.Element {
  const { isAuthenticated, siteData, view, setView } = useSite();

  const renderView = () => {
    if (isAuthenticated) {
      return <AdminDashboard />;
    }
    if (view === 'login') {
      return <Login />;
    }
    return <Viewer />;
  };

  const dynamicStyles = `
    :root {
      --primary-color: ${siteData.theme.primaryColor};
      --secondary-color: ${siteData.theme.secondaryColor};
      --background-color: ${siteData.theme.backgroundColor};
    }
    body {
      font-family: ${siteData.theme.fontFamily.split(':')[1]}, ${siteData.theme.fontFamily.split(':')[0]};
      background-color: var(--background-color);
      color: ${siteData.theme.textColor};
    }
  `;

  return (
    <>
      <style>{dynamicStyles}</style>
      <div className="relative min-h-screen">
        {renderView()}
        {!isAuthenticated && view !== 'login' && (
           <button 
             onClick={() => setView('login')}
             className="fixed bottom-4 right-4 bg-gray-800 text-white p-2 rounded-full shadow-lg hover:bg-gray-700 transition-colors z-50"
             aria-label="Admin Login"
           >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </button>
        )}
      </div>
    </>
  );
}
