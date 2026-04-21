'use client';

import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Artwork, AIAnalysis, CouncilReview, Installation, SubmissionStatus } from '@/lib/types';
import { mockArtworks, mockAnalyses, mockCouncilReviews, mockInstallations, generateId } from '@/lib/mock-data';

interface AppState {
  artworks: Artwork[];
  analyses: AIAnalysis[];
  councilReviews: CouncilReview[];
  installations: Installation[];
}

interface AppContextType extends AppState {
  addArtwork: (artwork: Omit<Artwork, 'id' | 'createdAt' | 'updatedAt'>) => Artwork;
  addAnalysis: (analysis: Omit<AIAnalysis, 'id' | 'analyzedAt'>) => AIAnalysis;
  updateCouncilReview: (review: Omit<CouncilReview, 'id' | 'reviewedAt'>) => CouncilReview;
  updateInstallation: (installation: Partial<Installation> & { id: string }) => Installation;
  getArtworkStatus: (artworkId: string) => SubmissionStatus;
  getSubmissionById: (id: string) => {
    artwork: Artwork;
    analysis?: AIAnalysis;
    councilReview?: CouncilReview;
    installation?: Installation;
  } | null;
  getPendingCouncilSubmissions: () => {
    artwork: Artwork;
    analysis: AIAnalysis;
  }[];
  getApprovedInstallations: () => (Artwork & { installation: Installation })[];
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [artworks, setArtworks] = useState<Artwork[]>(mockArtworks);
  const [analyses, setAnalyses] = useState<AIAnalysis[]>(mockAnalyses);
  const [councilReviews, setCouncilReviews] = useState<CouncilReview[]>(mockCouncilReviews);
  const [installations, setInstallations] = useState<Installation[]>(mockInstallations);

  const addArtwork = useCallback((artwork: Omit<Artwork, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newArtwork: Artwork = {
      ...artwork,
      id: generateId('art'),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setArtworks(prev => [...prev, newArtwork]);
    return newArtwork;
  }, []);

  const addAnalysis = useCallback((analysis: Omit<AIAnalysis, 'id' | 'analyzedAt'>) => {
    const newAnalysis: AIAnalysis = {
      ...analysis,
      id: generateId('analysis'),
      analyzedAt: new Date(),
    };
    setAnalyses(prev => [...prev, newAnalysis]);
    return newAnalysis;
  }, []);

  const updateCouncilReview = useCallback((review: Omit<CouncilReview, 'id' | 'reviewedAt'>) => {
    const newReview: CouncilReview = {
      ...review,
      id: generateId('council'),
      reviewedAt: new Date(),
    };
    setCouncilReviews(prev => [...prev, newReview]);
    return newReview;
  }, []);

  const updateInstallation = useCallback((installation: Partial<Installation> & { id: string }) => {
    const existing = installations.find(i => i.id === installation.id);
    if (existing) {
      setInstallations(prev => prev.map(i => 
        i.id === installation.id ? { ...i, ...installation } : i
      ));
      return { ...existing, ...installation };
    } else {
      const newInstallation: Installation = {
        id: installation.id,
        artworkId: installation.artworkId || '',
        status: 'pending',
        artistNotified: false,
        latitude: installation.latitude,
        longitude: installation.longitude,
        address: installation.address,
        installedAt: installation.installedAt,
        notifiedAt: installation.notifiedAt,
      };
      setInstallations(prev => [...prev, newInstallation]);
      return newInstallation;
    }
  }, [installations]);

  const getArtworkStatus = useCallback((artworkId: string): SubmissionStatus => {
    const analysis = analyses.find(a => a.artworkId === artworkId);
    if (!analysis) return 'pending';
    if (!analysis.passed) return 'rejected';
    
    const review = councilReviews.find(r => r.artworkId === artworkId);
    if (!review) return 'ai_reviewed';
    if (!review.approved) return 'rejected';
    
    const installation = installations.find(i => i.artworkId === artworkId);
    if (installation?.status === 'installed') return 'installed';
    
    return 'approved';
  }, [analyses, councilReviews, installations]);

  const getSubmissionById = useCallback((id: string) => {
    const artwork = artworks.find(a => a.id === id);
    if (!artwork) return null;
    
    return {
      artwork,
      analysis: analyses.find(a => a.artworkId === id),
      councilReview: councilReviews.find(r => r.artworkId === id),
      installation: installations.find(i => i.artworkId === id),
    };
  }, [artworks, analyses, councilReviews, installations]);

  const getPendingCouncilSubmissions = useCallback(() => {
    return artworks
      .filter(artwork => {
        const analysis = analyses.find(a => a.artworkId === artwork.id);
        const review = councilReviews.find(r => r.artworkId === artwork.id);
        return analysis?.passed && !review;
      })
      .map(artwork => ({
        artwork,
        analysis: analyses.find(a => a.artworkId === artwork.id)!,
      }));
  }, [artworks, analyses, councilReviews]);

  const getApprovedInstallations = useCallback(() => {
    return artworks
      .filter(artwork => {
        const review = councilReviews.find(r => r.artworkId === artwork.id);
        const installation = installations.find(i => i.artworkId === artwork.id);
        return review?.approved && installation?.status === 'installed';
      })
      .map(artwork => ({
        ...artwork,
        installation: installations.find(i => i.artworkId === artwork.id)!,
      }));
  }, [artworks, councilReviews, installations]);

  return (
    <AppContext.Provider value={{
      artworks,
      analyses,
      councilReviews,
      installations,
      addArtwork,
      addAnalysis,
      updateCouncilReview,
      updateInstallation,
      getArtworkStatus,
      getSubmissionById,
      getPendingCouncilSubmissions,
      getApprovedInstallations,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}