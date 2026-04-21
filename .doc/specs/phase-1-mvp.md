# Artaura - Phase 1: MVP Specification

## Overview
MVP for Artaura platform - transforming construction barriers into community art canvases.

## Status
✅ **IMPLEMENTED & DEPLOYED**

- **Production**: https://artaura.vercel.app
- **Repository**: https://github.com/rprabhat/artaura
- **PR**: https://github.com/rprabhat/artaura/pull/1

---

## Features Implemented

### 1. Home Page (`/`)
- Hero section with Artaura mission
- Impact statistics display
- Call-to-action buttons

### 2. Artist Submission Portal (`/submit`)
- Image upload
- Artist name + portfolio link
- Artist statement/story
- Location preference (Metro/Regional/Cities)
- Cultural tags (optional)
- Medium/technique (optional)

### 3. AI Analysis Dashboard (`/dashboard/artist`)
- Cultural Sensitivity Score (1-100)
- Impact Prediction Score (1-100)
- Style Compatibility rating
- Extracted keywords (3-5)
- Pass/Fail indicator with explanation
- "Revise and resubmit" functionality

### 4. Council Review Dashboard (`/dashboard/council`)
- List of pending submissions
- View AI analysis results
- Approve/Reject with notes
- Status updates

### 5. Installation Tracking
- Status field: Pending → Installed
- Photo documentation upload
- Location recording
- Artist notification on status change

### 6. Public Gallery (`/gallery`)
- Grid of approved/instal led murals
- Artwork image, artist name, location

### 7. Impact Dashboard (`/impact`)
- Barriers transformed count
- Cultural connections
- Artists supported
- Community engagement score

---

## Tech Stack
- Next.js 16 with TypeScript
- Tailwind CSS
- Mock AI scoring (simulated for demo)

---

## Routes
| Path | Description |
|------|-------------|
| `/` | Home page |
| `/submit` | Artist submission |
| `/dashboard/artist` | Artist dashboard |
| `/dashboard/council` | Council review |
| `/gallery` | Public gallery |
| `/impact` | Impact metrics |

---

## Data Models

```typescript
interface Artist {
  id: string
  name: string
  portfolio?: string
  email: string
}

interface Submission {
  id: string
  artistId: string
  imageUrl: string
  statement: string
  location: string
  culturalTags: string[]
  status: 'pending' | 'approved' | 'rejected' | 'installed'
  aiAnalysis: AIAnalysis | null
  createdAt: Date
}

interface AIAnalysis {
  culturalSensitivity: number
  impactPrediction: number
  styleCompatibility: string
  keywords: string[]
  passed: boolean
  feedback: string
}
```

---

## Known Limitations
- Mock AI (no real computer vision/NLP)
- In-memory state (no database)
- No authentication (MVP)
- No ABS/Scanlon data integration

---

## Next Phases
- Phase 2: Community Voting
- Phase 3: Real AI Integration
- Phase 4: ABS & Scanlon Data

---

*Created: 2026-04-21*
*Phase: 1*
*Status: Deployed*