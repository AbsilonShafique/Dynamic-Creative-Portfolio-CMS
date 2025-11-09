
import React, { useState } from 'react';
import { GallerySection as GallerySectionType } from '../../types';
import SectionWrapper from './SectionWrapper';
import useSite from '../../hooks/useSite';

interface GallerySectionProps {
  section: GallerySectionType;
  isPreview?: boolean;
  onSectionClick?: (sectionId: string) => void;
  editingSectionId?: string | null;
}

const GallerySection: React.FC<GallerySectionProps> = (props) => {
    const { section, isPreview } = props;
    const { siteData } = useSite();
    const [lightboxImage, setLightboxImage] = useState<string | null>(null);

    const images = section.images.map(img => {
        const media = siteData.media.find(m => m.id === img.mediaId);
        return media ? { ...img, ...media } : null;
    }).filter(Boolean);

    const openLightbox = (dataUrl: string) => {
      if (isPreview) return;
      setLightboxImage(dataUrl);
    }
    const closeLightbox = () => setLightboxImage(null);

    return (
        <SectionWrapper {...props}>
            <h2 style={{color: section.background.type === 'color' && section.background.value > '#808080' ? 'white' : 'var(--primary-color)'}} className="text-3xl font-bold mb-8 text-center">{section.title}</h2>
            
            {images.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {images.map((image) => image && (
                      <div key={image.id} className="group relative overflow-hidden rounded-lg cursor-pointer" onClick={() => openLightbox(image.dataUrl)}>
                          <img src={image.dataUrl} alt={image.caption} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-end p-4">
                              <p className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">{image.caption}</p>
                          </div>
                      </div>
                  ))}
              </div>
            ) : (
              <div className="text-center text-gray-500 py-10 border-2 border-dashed rounded-lg">
                <p>{isPreview ? "Add images to the gallery in the editor." : "No images yet."}</p>
              </div>
            )}
            

            {lightboxImage && (
                <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center" onClick={closeLightbox}>
                    <button className="absolute top-4 right-4 text-white text-3xl">&times;</button>
                    <img src={lightboxImage} alt="Lightbox" className="max-w-[90vw] max-h-[90vh]" />
                </div>
            )}
        </SectionWrapper>
    );
};

export default GallerySection;
