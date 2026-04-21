import { Artwork, AIAnalysis, CouncilReview, Installation, ImpactStats, Region } from './types';

export const mockArtworks: Artwork[] = [
  {
    id: 'art-001',
    artistId: 'artist-001',
    artistName: 'Maya Chen',
    title: 'Unity in Diversity',
    description: 'A vibrant mural depicting hands of different colors clasping together, symbolizing community unity across cultural backgrounds.',
    imageData: '',
    region: 'metro',
    locationNotes: 'City Central - North Wall',
    culturalTags: ['community', 'diversity', 'unity'],
    medium: 'Acrylic',
    createdAt: new Date('2026-01-15'),
    updatedAt: new Date('2026-01-15'),
  },
  {
    id: 'art-002',
    artistId: 'artist-002',
    artistName: 'Kaito Tanaka',
    title: 'Echoes of the Land',
    description: 'Traditional indigenous patterns woven with contemporary geometric shapes, honouring the land\'s original custodians.',
    imageData: '',
    region: 'regional',
    culturalTags: ['indigenous', 'heritage', 'nature'],
    medium: 'Spray paint',
    createdAt: new Date('2026-02-01'),
    updatedAt: new Date('2026-02-01'),
  },
  {
    id: 'art-003',
    artistId: 'artist-003',
    artistName: 'Zara Okonkwo',
    title: 'Future Forward',
    description: 'Children playing among abstract shapes representing technology and nature in harmony - a vision of sustainable future.',
    imageData: '',
    region: 'cities',
    culturalTags: ['future', 'children', 'sustainability'],
    medium: 'Mixed media',
    createdAt: new Date('2026-02-10'),
    updatedAt: new Date('2026-02-10'),
  },
];

export const mockAnalyses: AIAnalysis[] = [
  {
    id: 'analysis-001',
    artworkId: 'art-001',
    culturalSensitivityScore: 92,
    impactPredictionScore: 88,
    styleCompatibilityScore: 95,
    keywords: ['unity', 'community', 'diversity', 'hands', 'multicultural'],
    passed: true,
    explanation: 'This artwork demonstrates exceptional cultural sensitivity by depicting universal human connection without stereotyping. The imagery is inclusive and celebrates diversity while promoting unity. Strong positive impact predicted for community engagement.',
    analyzedAt: new Date('2026-01-16'),
  },
  {
    id: 'analysis-002',
    artworkId: 'art-002',
    culturalSensitivityScore: 85,
    impactPredictionScore: 91,
    styleCompatibilityScore: 78,
    keywords: ['indigenous', 'heritage', 'traditional', 'geometric', 'custodians'],
    passed: true,
    explanation: 'Thoughtful integration of indigenous motifs with contemporary elements. The design shows respect for cultural heritage while maintaining modern appeal. Some consideration needed for licensing of traditional patterns - recommend consulting with local Indigenous arts peak body.',
    analyzedAt: new Date('2026-02-02'),
  },
  {
    id: 'analysis-003',
    artworkId: 'art-003',
    culturalSensitivityScore: 78,
    impactPredictionScore: 85,
    styleCompatibilityScore: 88,
    keywords: ['children', 'future', 'technology', 'nature', 'harmony'],
    passed: false,
    explanation: 'While the concept is strong, the current composition may not sufficiently address the complexity of sustainable development themes. Suggest refining the visual narrative to more explicitly show the relationship between technology and environmental stewardship. Consider adding more native flora elements to strengthen the Australian context.',
    analyzedAt: new Date('2026-02-11'),
  },
];

export const mockCouncilReviews: CouncilReview[] = [
  {
    id: 'council-001',
    artworkId: 'art-001',
    approved: true,
    notes: 'Wonderful addition to the city centre. Approved for immediate installation.',
    reviewedBy: 'Sarah Mitchell',
    reviewedAt: new Date('2026-01-20'),
  },
  {
    id: 'council-002',
    artworkId: 'art-002',
    approved: true,
    notes: 'Beautiful work. Please ensure Indigenous cultural consultant review before installation.',
    reviewedBy: 'James Wong',
    reviewedAt: new Date('2026-02-05'),
  },
];

export const mockInstallations: Installation[] = [
  {
    id: 'install-001',
    artworkId: 'art-001',
    status: 'installed',
    installationPhoto: '',
    installedAt: new Date('2026-01-25'),
    latitude: -33.8688,
    longitude: 151.2093,
    address: 'City Central, North Wall',
    artistNotified: true,
    notifiedAt: new Date('2026-01-25'),
  },
];

export const mockImpactStats: ImpactStats = {
  barriersTransformed: 47,
  culturalConnections: 234,
  artistsSupported: 89,
  communityEngagement: 78,
};

export const regionLabels: Record<Region, string> = {
  metro: 'Metro Areas',
  regional: 'Regional',
  cities: 'Regional Cities',
};

export const regions: Region[] = ['metro', 'regional', 'cities'];

export const culturalTagOptions = [
  'community',
  'heritage',
  'indigenous',
  'nature',
  'sustainability',
  'future',
  'unity',
  'diversity',
  'culture',
  'history',
];

export const mediumOptions = [
  'Acrylic',
  'Spray paint',
  'Mural',
  'Mixed media',
  'Digital print',
  'Stencil',
  ' Wheatpaste',
];

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}`;
}

export function calculateScoreColor(score: number): 'green' | 'yellow' | 'red' {
  if (score >= 75) return 'green';
  if (score >= 50) return 'yellow';
  return 'red';
}

export function getScoreLabel(score: number): string {
  if (score >= 75) return 'Excellent';
  if (score >= 50) return 'Good';
  return 'Needs Work';
}