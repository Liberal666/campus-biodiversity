import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Species, Submission } from '../types';
import { seedSpecies, seedSubmissions } from '../data/seed';

interface DataContextType {
  species: Species[];
  submissions: Submission[];
  addSpecies: (s: Omit<Species, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateSpecies: (id: string, s: Partial<Species>) => void;
  deleteSpecies: (id: string) => void;
  getSpeciesById: (id: string) => Species | undefined;
  addSubmission: (s: Omit<Submission, 'id' | 'status' | 'createdAt'>) => void;
  updateSubmission: (id: string, status: 'approved' | 'rejected', adminNote?: string) => void;
  getSubmissionsByUser: (userId: string) => Submission[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const SPECIES_KEY = 'campus_bio_species';
const SUBMISSIONS_KEY = 'campus_bio_submissions';

function loadSpecies(): Species[] {
  const stored = localStorage.getItem(SPECIES_KEY);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(SPECIES_KEY, JSON.stringify(seedSpecies));
  return [...seedSpecies];
}

function loadSubmissions(): Submission[] {
  const stored = localStorage.getItem(SUBMISSIONS_KEY);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(seedSubmissions));
  return [...seedSubmissions];
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [species, setSpecies] = useState<Species[]>(loadSpecies);
  const [submissions, setSubmissions] = useState<Submission[]>(loadSubmissions);

  useEffect(() => {
    localStorage.setItem(SPECIES_KEY, JSON.stringify(species));
  }, [species]);

  useEffect(() => {
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
  }, [submissions]);

  const addSpecies = (s: Omit<Species, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newSpecies: Species = {
      ...s,
      id: `${s.type}-${Date.now()}`,
      createdAt: now,
      updatedAt: now,
    };
    setSpecies(prev => [...prev, newSpecies]);
  };

  const updateSpecies = (id: string, updates: Partial<Species>) => {
    setSpecies(prev =>
      prev.map(s =>
        s.id === id ? { ...s, ...updates, updatedAt: new Date().toISOString() } : s
      )
    );
  };

  const deleteSpecies = (id: string) => {
    setSpecies(prev => prev.filter(s => s.id !== id));
  };

  const getSpeciesById = (id: string) => species.find(s => s.id === id);

  const addSubmission = (s: Omit<Submission, 'id' | 'status' | 'createdAt'>) => {
    const newSub: Submission = {
      ...s,
      id: `sub-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setSubmissions(prev => [...prev, newSub]);
  };

  const updateSubmission = (id: string, status: 'approved' | 'rejected', adminNote?: string) => {
    setSubmissions(prev =>
      prev.map(s => (s.id === id ? { ...s, status, adminNote } : s))
    );
  };

  const getSubmissionsByUser = (userId: string) =>
    submissions.filter(s => s.userId === userId);

  return (
    <DataContext.Provider
      value={{
        species,
        submissions,
        addSpecies,
        updateSpecies,
        deleteSpecies,
        getSpeciesById,
        addSubmission,
        updateSubmission,
        getSubmissionsByUser,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
}
