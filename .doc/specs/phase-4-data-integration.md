# Artaura - Phase 4: ABS & Scanlon Data Integration

## Overview
Integrate Australian Bureau of Statistics (ABS) and Scanlon Index data for real impact measurement and community matching.

## Status
**🔮 Planned**

---

## Data Sources

### 1. ABS (Australian Bureau of Statistics)
- **Website**: abs.gov.au
- **Data Types**:
  - Census data (demographics, cultural background)
  - Population statistics by area
  - Employment and education data
  - Geographic data (suburb boundaries)
- **Access**: ABS API, CSV downloads, DataPacks

### 2. Scanlon Index (Scanlon Foundation)
- **Website**: scanlonfoundation.org.au
- **Data Types**:
  - Social cohesion index
  - Sense of belonging
  - Trust in government
  - Community connection
  - Mapping Social Cohesion reports
- **Access**: Annual reports, research papers

---

## Use Cases

### 1. Community Matching
- Match artists to communities based on demographics
- Analyze cultural composition of area
- Suggest artists whose background resonates

### 2. Impact Measurement
- Track changes in community cohesion (before/after murals)
- Measure cultural engagement
- Report on closing the gap initiatives

### 3. Area Insights
- Show demographic insights on location pages
- Display community characteristics
- Highlight cultural diversity

### 4. Reporting
- Generate impact reports for councils
- Track KPIs for funding bodies
- Demonstrate community benefit

---

## Implementation

### Data Pipeline

```
[ABS API] ─┐
            ├──> [Data Warehouse] ──> [API Endpoints] ──> [Frontend]
[Scanlon] ─┘
```

### MVP Approach (Simpler)

```
[Static JSON Files] ──> [API Endpoints] ──> [Frontend]
```

- Download ABS data annually
- Store as static JSON in project
- Build API routes to serve data

---

## API Design

### GET /api/insights/:location

```typescript
// Response
{
  location: string
  demographics: {
    population: number
    medianAge: number
    topCulturalBackgrounds: string[]
    indigenousPopulation: number
  }
  cohesion: {
    score: number  // From Scanlon
    senseOfBelonging: number
    trustInNeighbors: number
  }
}
```

### GET /api/impact/report

```typescript
// Response
{
  period: { start: Date, end: Date }
  metrics: {
    muralsInstalled: number
    barriersTransformed: number
    artistsEngaged: number
    communityVotes: number
    estimatedReach: number
    cohesionChange: number
  }
}
```

---

## Components

### 1. Data Store
- Store ABS/JSON data in `/data/` folder
- Update annually or quarterly

### 2. API Routes
- `/api/insights/:location` - Area demographics
- `/api/impact/summary` - Platform impact
- `/api/impact/report` - Detailed reports

### 3. Frontend Components
- `CommunityInsights` - Demographics display
- `ImpactMetrics` - Real-time statistics
- `CohesionChart` - Before/after visualization
- `ReportGenerator` - Export to PDF

---

## Data Files (MVP)

Create `/data/` folder:
```
/data/
├── abs/
│   ├── sa4-population.json
│   └── cultural-backgrounds.json
└── scanlon/
    └── index-2024.json
```

---

## Testing

### Unit Tests
- API route responses
- Data parsing
- Error handling

### Acceptance Criteria
- Demographics display for any location
- Impact metrics show real data
- Reports generate correctly

---

## Timeline
- Week 1: Data collection, cleanup
- Week 2: API routes
- Week 3: Frontend components
- Week 4: Testing, reporting

---

## Dependencies
- No new runtime dependencies
- Need ABS API access (free)
- Scanlon reports (public)

---

## Open Questions
1. Frequency of data updates?
2. Which geographic level (SA2, SA3, LGA)?
3. Custom report format for councils?

---

*Created: 2026-04-21*
*Phase: 4*
*Status: Planned*