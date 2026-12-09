import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  companyInfo,
  historyMilestones,
  partners,
  technicalMeans,
  services,
  officialReferences,
  projects,
  chantierGallery,
  teamMembers,
  faqs,
} from '../data/sermaData';

const INITIAL_STATE = {
  source: 'static-initial',
  loading: true,
  companyInfo,
  historyMilestones,
  partners,
  technicalMeans,
  services,
  officialReferences,
  projects,
  chantierGallery,
  teamMembers,
  faqs,
};

const SermaDataContext = createContext({
  ...INITIAL_STATE,
  refreshContent: async () => {},
});

export function SermaDataProvider({ children }) {
  const [data, setData] = useState(INITIAL_STATE);

  const refreshContent = useCallback(async () => {
    try {
      const res = await fetch('/api/content', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json && json.ok) {
        setData({
          source: json.source || 'postgresql-17',
          loading: false,
          companyInfo: json.companyInfo || companyInfo,
          historyMilestones: json.historyMilestones || historyMilestones,
          partners: json.partners || partners,
          technicalMeans: json.technicalMeans || technicalMeans,
          services: json.services || services,
          officialReferences: json.officialReferences || officialReferences,
          projects: json.projects || projects,
          chantierGallery: json.chantierGallery || chantierGallery,
          teamMembers: json.teamMembers || teamMembers,
          faqs: json.faqs || faqs,
        });
        return;
      }
    } catch {
      // Repli silencieux sur les données initiales
    }
    setData((prev) => ({ ...prev, loading: false }));
  }, []);

  useEffect(() => {
    refreshContent();
  }, [refreshContent]);

  return (
    <SermaDataContext.Provider value={{ ...data, refreshContent }}>
      {children}
    </SermaDataContext.Provider>
  );
}

export function useSermaData() {
  return useContext(SermaDataContext);
}
