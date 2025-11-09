
import React, { createContext, useState, useEffect, useReducer, useCallback } from 'react';
import { v4 } from 'uuid';
import { SiteData, Section, MediaItem, SectionType } from '../types';
import { DEFAULT_SITE_DATA } from '../constants';

const ADMIN_PASSWORD = 'admin'; // For demonstration purposes

type Action =
  | { type: 'SET_SITE_DATA'; payload: SiteData }
  | { type: 'UPDATE_THEME'; payload: Partial<SiteData['theme']> }
  | { type: 'ADD_SECTION'; payload: Section }
  | { type: 'UPDATE_SECTION'; payload: Section }
  | { type: 'DELETE_SECTION'; payload: string }
  | { type: 'REORDER_SECTIONS'; payload: Section[] }
  | { type: 'ADD_MEDIA'; payload: MediaItem }
  | { type: 'DELETE_MEDIA'; payload: string };

function siteReducer(state: SiteData, action: Action): SiteData {
  switch (action.type) {
    case 'SET_SITE_DATA':
      return action.payload;
    case 'UPDATE_THEME':
      return { ...state, theme: { ...state.theme, ...action.payload } };
    case 'ADD_SECTION':
      return { ...state, sections: [...state.sections, action.payload] };
    case 'UPDATE_SECTION':
      return {
        ...state,
        sections: state.sections.map((s) => (s.id === action.payload.id ? action.payload : s)),
      };
    case 'DELETE_SECTION':
      return { ...state, sections: state.sections.filter((s) => s.id !== action.payload) };
    case 'REORDER_SECTIONS':
      return { ...state, sections: action.payload };
    case 'ADD_MEDIA':
      return { ...state, media: [...state.media, action.payload] };
    case 'DELETE_MEDIA':
      return { ...state, media: state.media.filter((m) => m.id !== action.payload) };
    default:
      return state;
  }
}

interface SiteContextType {
  siteData: SiteData;
  dispatch: React.Dispatch<Action>;
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  view: 'viewer' | 'login';
  setView: (view: 'viewer' | 'login') => void;
  uploadFile: (file: File) => Promise<MediaItem>;
}

export const SiteContext = createContext<SiteContextType | null>(null);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteData, dispatch] = useReducer(siteReducer, DEFAULT_SITE_DATA);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [view, setView] = useState<'viewer' | 'login'>('viewer');

  useEffect(() => {
    try {
      const storedData = localStorage.getItem('siteData');
      if (storedData) {
        dispatch({ type: 'SET_SITE_DATA', payload: JSON.parse(storedData) });
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem('siteData', JSON.stringify(siteData));
      } catch (error) {
        console.error("Failed to save data to localStorage", error);
      }
    }
  }, [siteData, isInitialized]);

  const login = (password: string) => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setView('viewer');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const uploadFile = useCallback((file: File): Promise<MediaItem> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = reader.result as string;
            const newMediaItem: MediaItem = {
                id: v4(),
                name: file.name,
                type: file.type,
                dataUrl,
            };
            dispatch({ type: 'ADD_MEDIA', payload: newMediaItem });
            resolve(newMediaItem);
        };
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(file);
    });
  }, []);

  return (
    <SiteContext.Provider value={{ siteData, dispatch, isAuthenticated, login, logout, view, setView, uploadFile }}>
      {children}
    </SiteContext.Provider>
  );
};
