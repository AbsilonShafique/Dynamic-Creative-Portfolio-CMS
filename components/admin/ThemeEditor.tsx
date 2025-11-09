
import React from 'react';
import useSite from '../../hooks/useSite';
import { GlobalTheme } from '../../types';
import { FONT_OPTIONS } from '../../constants';

const ThemeEditor: React.FC = () => {
    const { siteData, dispatch } = useSite();
    const { theme } = siteData;

    const handleThemeChange = (key: keyof GlobalTheme, value: string) => {
        dispatch({ type: 'UPDATE_THEME', payload: { [key]: value } });
    };

    return (
        <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-700">Theme Customizer</h3>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Primary Color</label>
                    <input type="color" value={theme.primaryColor} onChange={(e) => handleThemeChange('primaryColor', e.target.value)} className="w-full h-8 p-0 border-none rounded-md" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Secondary Color</label>
                    <input type="color" value={theme.secondaryColor} onChange={(e) => handleThemeChange('secondaryColor', e.target.value)} className="w-full h-8 p-0 border-none rounded-md" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Background Color</label>
                    <input type="color" value={theme.backgroundColor} onChange={(e) => handleThemeChange('backgroundColor', e.target.value)} className="w-full h-8 p-0 border-none rounded-md" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Default Text Color</label>
                    <input type="color" value={theme.textColor} onChange={(e) => handleThemeChange('textColor', e.target.value)} className="w-full h-8 p-0 border-none rounded-md" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Site Font</label>
                    <select value={theme.fontFamily} onChange={(e) => handleThemeChange('fontFamily', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md">
                        {FONT_OPTIONS.map(font => (
                            <option key={font.value} value={font.value}>{font.name}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
};

export default ThemeEditor;
