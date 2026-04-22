# Artaura - Phase 3: Real AI Integration

## Overview
Replace mock AI scoring with real computer vision and NLP services for cultural sensitivity analysis.

## Status
**🔮 Planned**

---

## Current State (Mock AI)
- Hardcoded random scores for: culturalSensitivity, impactPrediction
- Keyword extraction from predefined list

## Target State (Real AI)

### AI Services Needed

#### 1. Computer Vision (Artwork Analysis)
- **Purpose**: Analyze submitted artwork images
- **Capabilities**:
  - Object detection (people, symbols, objects)
  - Color palette analysis
  - Style classification (abstract, realistic, mural, graffiti)
  - Cultural symbol detection
  - Safety/inappropriate content detection
- **Providers**: 
  - Google Cloud Vision API
  - AWS Rekognition
  - OpenAI Vision API
  - Azure Computer Vision

#### 2. NLP (Text Analysis)
- **Purpose**: Analyze artist statements
- **Capabilities**:
  - Sentiment analysis
  - Cultural reference extraction
  - Language detection
  - Topic modeling
  - Story coherence scoring
- **Providers**:
  - OpenAI GPT API
  - Google Cloud NLP
  - AWS Comprehend

#### 3. Cultural Sensitivity
- **Purpose**: Flag potentially inappropriate content
- **Capabilities**:
  - Cross-reference cultural symbols
  - Check for offensive imagery
  - Validate indigenous art protocols
- **Providers**:
  - Custom model trained on cultural data
  - Consultation API (human review for flagged items)

---

## Implementation Approach

### Option A: Full Service Integration
- Use multiple AI APIs (Vision + NLP)
- Higher cost, more accurate
- Production-ready

### Option B: OpenAI GPT-4o / Claude Vision
- Single API for image + text
- Lower cost, simpler architecture
- Use structured prompts for scoring

**Recommended**: Option B for MVP of Phase 3

---

## API Design

### New Endpoint: POST /api/ai/analyze

```typescript
// Request
{
  submissionId: string
  imageUrl: string
  artistStatement: string
}

// Response
{
  submissionId: string
  analysis: {
    culturalSensitivity: {
      score: number (0-100)
      flags: string[]
      explanation: string
    }
    impactPrediction: {
      score: number (0-100)
      factors: string[]
      communityResonance: string
    }
    styleCompatibility: {
      style: string
      confidence: number
    }
    keywords: string[]
    safetyCheck: {
      passed: boolean
      concerns: string[]
    }
  }
  processedAt: Date
}
```

---

## Integration Steps

### Step 1: AI Service Setup
- [ ] Choose AI provider (recommend OpenAI for simplicity)
- [ ] Get API keys
- [ ] Add to Vercel environment variables

### Step 2: API Route
- [ ] Create `/api/ai/analyze` endpoint
- [ ] Implement image upload handling
- [ ] Call AI service with structured prompt
- [ ] Parse and normalize response

### Step 3: Update Submission Flow
- [ ] Trigger AI analysis on submission
- [ ] Show "Analyzing..." state
- [ ] Display real scores in dashboard

### Step 4: Fallback Handling
- [ ] Retry logic for API failures
- [ ] Timeout handling
- [ ] Quota management

---

## Cost Estimation

| Service | Requests/Month | Cost |
|---------|---------------|------|
| OpenAI (Vision) | 1000 | ~$50/month |
| Fallback: Mock | - | Free |

---

## Testing

### Unit Tests
- API route parsing
- Response normalization
- Error handling

### Integration Tests
- AI service mocking
- End-to-end submission flow

### Acceptance Criteria
- Real scores displayed in dashboard
- API responds within 10 seconds
- Graceful fallback on API failure

---

## Timeline
- Week 1: AI service setup, API route
- Week 2: Frontend integration, testing
- Week 3: Fallback logic, optimization

---

## Open Questions
1. Which AI provider to use?
2. Budget for API costs?
3. Human review process for flagged content?

---

*Created: 2026-04-21*
*Phase: 3*
*Status: Planned*