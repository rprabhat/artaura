export interface Vote {
  id: string
  submissionId: string
  voterEmail: string
  vote: 'endorse' | 'pass'
  timestamp: Date
}

export interface Artist {
  id: string
  name: string
  email: string
  bio?: string
  location?: string
  createdAt: Date
}

export interface Artwork {
  id: string
  title: string
  imageUrl: string
  description?: string
  medium?: string
  dimensions?: string
  year?: number
}

export interface Submission {
  id: string
  artistId: string
  artist?: Artist
  artwork: Artwork
  statement: string
  status: 'pending' | 'approved' | 'rejected'
  submittedAt: Date
  endorsementCount: number
  passCount: number
  communityThreshold: number
  thresholdMet: boolean
}

export interface VoteRequest {
  submissionId: string
  voterEmail: string
  vote: 'endorse' | 'pass'
}

export interface VoteResponse {
  success: boolean
  endorsementCount: number
  passCount: number
  error?: string
}

export interface AppState {
  submissions: Submission[]
  votes: Vote[]
  currentUser?: Artist
}

export type AppAction =
  | { type: 'SET_SUBMISSIONS'; payload: Submission[] }
  | { type: 'ADD_SUBMISSION'; payload: Submission }
  | { type: 'UPDATE_SUBMISSION'; payload: Submission }
  | { type: 'ADD_VOTE'; payload: Vote }
  | { type: 'SET_CURRENT_USER'; payload: Artist | undefined }
