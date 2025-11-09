
import React, { useState, useEffect } from 'react';
import useSite from '../../hooks/useSite';

const ViewerNavbar: React.FC = () => {
    const { siteData } = useSite();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleScrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setMenuOpen(false);
    };

    const visibleSections = siteData.sections.filter(s => s.visible);

    return (
        <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white shadow-md text-gray-800' : 'bg-transparent text-white'}`}>
            <div className="container mx-auto px-4 flex justify-between items-center py-4">
                <div className="text-xl font-bold" style={{ color: scrolled ? 'var(--primary-color)' : 'white'}}>
                    MyPortfolio
                </div>
                <nav className="hidden md:flex space-x-6">
                    {visibleSections.map(section => (
                        <button 
                            key={section.id} 
                            onClick={() => handleScrollTo(section.title.toLowerCase().replace(/\s+/g, '-'))}
                            className="font-medium hover:text-[var(--primary-color)] transition-colors"
                        >
                            {section.title}
                        </button>
                    ))}
                </nav>
                <div className="md:hidden">
                    <button onClick={() => setMenuOpen(!menuOpen)}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                        </svg>
                    </button>
                </div>
            </div>
            {menuOpen && (
                <div className="md:hidden bg-white text-gray-800">
                    {visibleSections.map(section => (
                        <button 
                            key={section.id} 
                            onClick={() => handleScrollTo(section.title.toLowerCase().replace(/\s+/g, '-'))}
                            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                        >
                            {section.title}
                        </button>
                    ))}
                </div>
            )}
        </header>
    );
};

export default ViewerNavbar;
