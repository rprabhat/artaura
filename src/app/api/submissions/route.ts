import { NextResponse } from 'next/server'
import type { Submission } from '@/lib/types'

const mockSubmissions: Submission[] = [
  {
    id: 'sub-1',
    artistId: 'artist-1',
    artist: {
      id: 'artist-1',
      name: 'Maria Santos',
      email: 'maria@example.com',
      bio: 'Contemporary abstract artist',
      location: 'Brooklyn, NY',
      createdAt: new Date('2024-01-15')
    },
    artwork: {
      id: 'art-1',
      title: 'Urban Dreams',
      imageUrl: 'https://picsum.photos/seed/art1/800/600',
      description: 'Mixed media on canvas',
      medium: 'Acrylic and charcoal',
      year: 2024
    },
    statement: 'This piece explores the intersection of urban chaos and inner peace.',
    status: 'pending',
    submittedAt: new Date('2024-03-01'),
    endorsementCount: 3,
    passCount: 1,
    communityThreshold: 5,
    thresholdMet: false
  },
  {
    id: 'sub-2',
    artistId: 'artist-2',
    artist: {
      id: 'artist-2',
      name: 'James Chen',
      email: 'james@example.com',
      bio: 'Digital artist and photographer',
      location: 'San Francisco, CA',
      createdAt: new Date('2024-02-01')
    },
    artwork: {
      id: 'art-2',
      title: 'Neon Reflections',
      imageUrl: 'https://picsum.photos/seed/art2/800/600',
      description: 'Digital photography with LED light manipulation',
      medium: 'Digital print on aluminum',
      year: 2024
    },
    statement: 'Capturing the pulse of nightlife through light and shadow.',
    status: 'pending',
    submittedAt: new Date('2024-03-05'),
    endorsementCount: 6,
    passCount: 0,
    communityThreshold: 5,
    thresholdMet: true
  },
  {
    id: 'sub-3',
    artistId: 'artist-3',
    artist: {
      id: 'artist-3',
      name: 'Sofia Rodriguez',
      email: 'sofia@example.com',
      bio: 'Sculptor and installation artist',
      location: 'Austin, TX',
      createdAt: new Date('2024-01-20')
    },
    artwork: {
      id: 'art-3',
      title: 'Fragments of Time',
      imageUrl: 'https://picsum.photos/seed/art3/800/600',
      description: 'Ceramic and found objects',
      medium: 'Ceramic, glass, metal',
      year: 2023
    },
    statement: 'A meditation on memory and the passage of time through materials.',
    status: 'pending',
    submittedAt: new Date('2024-03-10'),
    endorsementCount: 4,
    passCount: 2,
    communityThreshold: 5,
    thresholdMet: false
  },
  {
    id: 'sub-4',
    artistId: 'artist-4',
    artist: {
      id: 'artist-4',
      name: 'David Kim',
      email: 'david@example.com',
      bio: 'Oil painter',
      location: 'Seattle, WA',
      createdAt: new Date('2024-02-10')
    },
    artwork: {
      id: 'art-4',
      title: 'Pacific Twilight',
      imageUrl: 'https://picsum.photos/seed/art4/800/600',
      description: 'Oil on linen',
      medium: 'Oil',
      year: 2024
    },
    statement: 'The quiet beauty of the Pacific Northwest coast at dusk.',
    status: 'pending',
    submittedAt: new Date('2024-03-12'),
    endorsementCount: 2,
    passCount: 0,
    communityThreshold: 5,
    thresholdMet: false
  }
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')
  const thresholdMet = searchParams.get('thresholdMet')
  
  let filtered = mockSubmissions.filter(s => s.status === 'pending')
  
  if (thresholdMet !== null) {
    const showThresholdMet = thresholdMet === 'true'
    filtered = filtered.filter(s => s.thresholdMet === showThresholdMet)
  }
  
  return NextResponse.json(filtered)
}