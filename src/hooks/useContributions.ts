import { useState, useEffect, useCallback } from 'react';
import type { HeritageCategory } from '@/data/mockData';

export interface HeritageProposal {
  id: string;
  name: string;
  category: HeritageCategory;
  wilaya: string;
  commune: string;
  historicalPeriod: string;
  description: string;
  keywords: string[];
  sources: string;
  photoUrl: string;
  contributorName: string;
  contributorEmail: string;
  contributorRole: string;
  submittedAt: string;
  status: 'pending' | 'under_review' | 'verified';
}

const CONTRIBUTIONS_KEY = 'algerian_heritage_contributions';

export const useContributions = () => {
  const [contributions, setContributions] = useState<HeritageProposal[]>(() => {
    try {
      const stored = localStorage.getItem(CONTRIBUTIONS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === CONTRIBUTIONS_KEY) {
        try {
          setContributions(e.newValue ? JSON.parse(e.newValue) : []);
        } catch {
          setContributions([]);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const addContribution = useCallback(
    (proposal: Omit<HeritageProposal, 'id' | 'submittedAt' | 'status'>) => {
      const newEntry: HeritageProposal = {
        ...proposal,
        id: `contrib-${Date.now()}`,
        submittedAt: new Date().toISOString().split('T')[0],
        status: 'pending',
      };

      setContributions((prev) => {
        const updated = [newEntry, ...prev];
        try {
          localStorage.setItem(CONTRIBUTIONS_KEY, JSON.stringify(updated));
        } catch (e) {
          console.error('Failed to save contributions', e);
        }
        return updated;
      });

      return newEntry;
    },
    []
  );

  return {
    contributions,
    addContribution,
  };
};

export default useContributions;
