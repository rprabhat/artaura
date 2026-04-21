// ============================================
// ARTAURA Type Definitions
// ============================================

// Geographic region options
export type Region = 'metro' | 'regional' | 'cities';

// Art submission status
export type SubmissionStatus = 'pending' | 'ai_reviewed' | 'council_pending' | 'approved' | 'rejected' | 'installed';

// Installation status
export type InstallationStatus = 'pending' | 'installed';

// Artist interface
export interface Artist {
  id: string;
  name: string;
  email: string;
  portfolioLink?: string;
  bio?: string;
  createdAt: Date;
}

// Artwork submission
export interface Artwork {
  id: string;
  artistId: string;
  artistName: string;

  // Submission details
  title: string;
  description: string;

  // Image data (base64 for MVP)
  imageData?: string;
  imageName?: string;

  // Location preferences
  region: Region;
  locationNotes?: string;

  // Tags
  culturalTags?: string[];
  medium?: string;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

// AI Analysis Results
export interface AIAnalysis {
  id: string;
  artworkId: string;

  // Scores (1-100)
  culturalSensitivityScore: number;
  impactPredictionScore: number;
  styleCompatibilityScore: number;

  // Extracted data
  keywords: string[];

  // Decision
  passed: boolean;
  explanation: string;

  analyzedAt: Date;
}

// Council Review
export interface CouncilReview {
  id: string;
  artworkId: string;

  // Review decision
  approved: boolean;
  notes?: string;

  reviewedBy?: string;
  reviewedAt: Date;
}

// Installation record
export interface Installation {
  id: string;
  artworkId: string;

  // Status
  status: InstallationStatus;

  // Documentation
  installationPhoto?: string;
  installedAt?: Date;

  // Location (for map)
  latitude?: number;
  longitude?: number;
  address?: string;

  // Notifications
  artistNotified: boolean;
  notifiedAt?: Date;
}

// Full submission with all related data
export interface Submission {
  artwork: Artwork;
  analysis?: AIAnalysis;
  councilReview?: CouncilReview;
  installation?: Installation;
}

// User roles (for MVP - simple role selection)
export type UserRole = 'artist' | 'council' | 'community';

// Impact statistics
export interface ImpactStats {
  barriersTransformed: number;
  culturalConnections: number;
  artistsSupported: number;
  communityEngagement: number;
}

// Form types
export interface ArtistFormData {
  name: string;
  email: string;
  portfolioLink: string;
  bio: string;
  region: Region;
  culturalTags: string[];
  medium: string;
}

// Navigation types
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

// Score display configuration
export interface ScoreConfig {
  label: string;
  score: number;
  color: 'green' | 'yellow' | 'red';
  description: string;
}