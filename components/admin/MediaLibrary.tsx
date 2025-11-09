
import React, { useRef } from 'react';
import useSite from '../../hooks/useSite';

const MediaLibrary: React.FC = () => {
    const { siteData, dispatch, uploadFile } = useSite();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            for (const file of Array.from(e.target.files)) {
                try {
                    await uploadFile(file);
                } catch (error) {
                    console.error("File upload failed", error);
                    alert("File upload failed.");
                }
            }
        }
    };
    
    const handleDelete = (id: string) => {
        if(window.confirm('Are you sure you want to delete this media item? It might be in use.')) {
            dispatch({ type: 'DELETE_MEDIA', payload: id });
        }
    };

    return (
        <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-700">Media Library</h3>
            <input type="file" multiple onChange={handleFileChange} className="hidden" ref={fileInputRef} />
            <button onClick={() => fileInputRef.current?.click()} className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 mb-4">
                Upload Media
            </button>
            <div className="grid grid-cols-3 gap-2">
                {siteData.media.map(item => (
                    <div key={item.id} className="relative group">
                        {item.type.startsWith('image/') ? (
                            <img src={item.dataUrl} alt={item.name} className="w-full h-24 object-cover rounded-md" />
                        ) : (
                            <div className="w-full h-24 bg-gray-200 flex items-center justify-center text-xs text-center p-1 rounded-md">{item.name}</div>
                        )}
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all flex items-center justify-center">
                            <button onClick={() => handleDelete(item.id)} className="text-white text-xl opacity-0 group-hover:opacity-100">🗑️</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MediaLibrary;
