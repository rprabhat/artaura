# Artaura - Phase 2: Community Voting Seed

## Overview
Phase 2 implementation specification - Community Voting feature with automated testing.

## Status
**READY FOR IMPLEMENTATION** - Seed generated from crystallized requirements.

---

## Implementation Checklist

### 1. Data Model Updates

- [ ] Add `Vote` type: `id`, `submissionId`, `voterEmail`, `vote: 'endorse'|'pass'`, `timestamp`
- [ ] Add to `Submission`: `endorsementCount`, `passCount`, `communityThreshold`, `thresholdMet`
- [ ] Area population config: `location -> population` mapping

### 2. New Routes

- [ ] `GET /vote` - Community voting page
- [ ] `POST /api/vote` - Vote submission handler

### 3. Components

- [ ] `VoteCard` - Displays submission for voting
- [ ] `VoteButton` - Endorse/Pass buttons
- [ ] `VoteConfirmation` - Post-vote success state

### 4. Council Dashboard Updates

- [ ] Add endorsement count column
- [ ] Add "Threshold Met" filter toggle
- [ ] Sort by endorsement count

### 5. State Management

- [ ] In-memory vote store (MVP)
- [ ] Track `voterEmail -> submissionId` for dedup

---

## Implementation Steps

### Step 1: Type Definitions
Define interfaces in `src/types/index.ts` or inline.

### Step 2: API Route - POST /api/vote
```
Input: { submissionId, voterEmail, vote: 'endorse'|'pass' }
Validation: Check voterEmail not already voted on submissionId
Response: { success: boolean, endorsementCount?: number }
```

### Step 3: Page - /vote
```
1. Fetch pending submissions from in-memory store
2. Display grid of VoteCard components
3. Click card -> Show VoteModal with Endorse/Pass buttons
4. Submit vote -> Call /api/vote -> Show confirmation
```

### Step 4: Page - /dashboard/council (update)
```
1. Fetch submissions with vote counts
2. Filter: "All" | "Threshold Met"
3. Sort by endorsementCount descending
```

---

## Testing Requirements

### Playwright Tests

```
/tests/voting-flow.spec.ts:
- User can view pending submissions on /vote
- User can endorse a submission
- User can pass on a submission
- User cannot vote twice on same submission
- Vote count updates after voting
```

```
/tests/smoke.spec.ts:
- Home page loads
- Submit page loads
- Vote page loads
- Gallery page loads
- Impact page loads
- Council dashboard loads
```

### CI/CD Integration

```yaml
# .github/workflows/test.yml
- name: Run tests
  run: npx playwright test
- name: Build
  run: npm run build
- name: Deploy to preview
  uses: vercel/action
```

---

## Acceptance Criteria

| ID | Criteria | Test |
|----|----------|------|
| AC1 | `/vote` displays pending submissions | Visual |
| AC2 | Click Endorse records vote | Playwright |
| AC3 | Click Pass records vote | Playwright |
| AC4 | Same email cannot vote twice | Playwright |
| AC5 | Council dashboard shows counts | Visual |
| AC6 | All routes return 200 | Smoke test |

---

## Configuration

| Parameter | Value | Environment |
|-----------|-------|------------|
| `COMMUNITY_RADIUS_KM` | 5 | `.env.local` |
| `MIN_VOTES_THRESHOLD` | 10 | Hardcoded |
| `VOTE_POPULATION_MULTIPLIER` | 0.01 | Hardcoded |

---

## Dependencies

- `playwright` (for testing)
- No new runtime dependencies

---

## Timeline

- Day 1: Types, API route, store setup
- Day 2: Vote page UI
- Day 3: Council dashboard updates + testing
- Day 4: CI/CD setup

---

## Open Questions

1. Area population data source - use placeholder for MVP
2. Vote time window - not in MVP scope
3. Competing proposals - not in MVP scope

---

*Generated: 2026-04-21*
*Phase: 2*
*Status: Seed ready*