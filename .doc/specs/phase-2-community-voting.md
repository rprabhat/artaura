# Artaura - Phase 2: Community Voting Specification

## Overview
Phase 2 adds community voting to the Artaura platform, enabling residents to endorse artist submissions before council approval.

## Priority
**First** - Creates engagement loop, justifies "community-driven" platform claim.

---

## Features

### 1. Community Voting Page (`/vote`)
- Public page showing pending submissions
- Each submission displays: artwork image, artist name, artist statement, location
- Binary voting: Endorse / Pass buttons
- Vote count displayed per submission

### 2. Authentication
- Email registration (MVP level)
- One vote per email per submission
- Location-based: verify resident within radius of proposed barrier

### 3. Threshold System
- **Dynamic threshold**: 1% of area population (minimum 10 votes)
- Threshold must be met before council review
- Advisory model: votes influence but don't determine council decision

### 4. Council Dashboard Update
- Show endorsement count alongside each submission
- Show community feedback notes
- Filter by threshold met/not met

---

## User Flows

### Community Member
1. Visit `/vote` page
2. View pending submissions (filtered by location if logged in)
3. Click on submission to see details
4. Vote: Endorse or Pass
5. See confirmation

### Council Reviewer
1. Visit `/dashboard/council`
2. See submissions sorted by endorsement count
3. Filter: "Threshold Met" / "All Pending"
4. View endorsement count per submission
5. Make approval decision

---

## Technical Requirements

### New Routes
- `/vote` - Community voting page
- `/api/vote` - Vote submission endpoint

### Updated Routes
- `/dashboard/council` - Add endorsement columns, filters

### Data Models

```typescript
interface Vote {
  id: string
  submissionId: string
  voterEmail: string
  vote: 'endorse' | 'pass'
  timestamp: Date
}

interface Submission {
  // ... existing fields
  endorsementCount: number
  passCount: number
  communityThreshold: number
  thresholdMet: boolean
}
```

---

## Constraints

- Vote manipulation prevention: one vote per email per submission
- "Community" defined as: residents within X km radius (configurable)
- Radius parameter: tune per area based on population density
- Integration: Must work with existing MVP components

---

## Success Criteria

- Minimum 10 endorsements triggers council review
- Vote count visible in real-time
- Council sees endorsement count in dashboard
- One vote per email verification
- Location-based filtering (future enhancement)

---

## Timeline Estimate
- Development: 2-3 days
- Testing: 1 day
- Deployment: 1 day

---

## Open Questions (Next Phase)

1. Real AI integration - computer vision + NLP
2. ABS & Scanlon data integration
3. Area population data source

---

*Created: 2026-04-21*
*Phase: 2*
*Status: Spec crystallized*