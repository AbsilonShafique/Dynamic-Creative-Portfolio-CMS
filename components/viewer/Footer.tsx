
import React from 'react';

const Footer: React.FC = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-gray-800 text-gray-300 py-8">
            <div className="container mx-auto px-4 text-center">
                <p>&copy; {new Date().getFullYear()} Your Name Here. All Rights Reserved.</p>
                <button 
                    onClick={scrollToTop}
                    className="mt-4 text-sm text-gray-400 hover:text-white"
                >
                    Back to Top &uarr;
                </button>
            </div>
        </footer>
    );
};

export default Footer;
