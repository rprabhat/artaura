# Artaura - Phase 5: Scaling & Revenue

## Overview
Scale platform for national adoption and implement revenue streams from the business model.

## Status
**🔮 Planned**

---

## Revenue Streams (from video transcript)

### 1. Council Licensing
- Councils pay for public art program
- Subscription model: annual fee per council
- Includes: submissions, approvals, installation tracking

### 2. NOS Subscriptions
- National Arts or similar organizations
- Platform access for members
- Bulk pricing

### 3. Cultural Archives Licensing
- License indigenous art archives
- Tourism: guides, apps, walking tours
- Education: schools, universities

### 4. Corporate Sponsorships
- Construction companies sponsor murals
- Brand alignment with community art
- Tax-deductible donations

---

## Implementation

### 1. Multi-Council Support

#### Database Schema (PostgreSQL/Neon)
```sql
-- Councils table
CREATE TABLE councils (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  state TEXT,
  subscription_tier TEXT,
  subscription_status TEXT,
  created_at TIMESTAMP
);

-- Extend submissions with council
ALTER TABLE submissions ADD COLUMN council_id UUID REFERENCES councils(id);
```

#### Multi-tenancy
- Subdomain: `{council}.artaura.au`
- Or query param: `?council={id}`
- Council-specific theming

#### Admin Dashboard
- Super admin panel
- Council management
- Subscription tracking

---

### 2. Payment Integration

#### Stripe Setup
- Subscription plans:
  - Basic: $99/month (small councils)
  - Pro: $299/month (large councils)
  - Enterprise: Custom (multiple LGsAs)

#### Webhooks
- Handle subscription changes
- Invoice generation
- Failed payment handling

---

### 3. Cultural Archives

#### Digital Asset Management
- Secure storage for cultural content
- Access control (licensed vs public)
- Usage tracking

#### Licensing Engine
- License types: tourism, education, commercial
- Usage reporting
- Renewal tracking

---

### 4. Corporate Portal

#### Sponsor Features
- Sponsor dashboard
- Mural sponsorship claims
- Impact reports for CSR

#### Transparency
- Public ledger of sponsors
- Fund allocation tracking
- Tax receipts

---

## API Routes

### Council Management
- `POST /api/admin/councils` - Create council
- `GET /api/admin/councils` - List councils
- `PUT /api/councils/:id/subscription` - Update subscription

### Payments
- `POST /api/payments/checkout` - Start subscription
- `POST /api/webhooks/stripe` - Handle Stripe events

### Sponsorships
- `POST /api/sponsorships` - Create sponsorship
- `GET /api/sponsorships` - List available

---

## Components

### Admin Dashboard
- `/admin` - Super admin
- `/admin/councils` - Council management
- `/admin/subscriptions` - Revenue tracking
- `/admin/sponsors` - Sponsor management

### Council Portal
- `/portal/dashboard` - Council overview
- `/portal/submissions` - Their submissions
- `/portal/reports` - Impact reports

### Sponsor Portal
- `/sponsor/dashboard` - Sponsorships
- `/sponsor/impact` - CSR reports

---

## Infrastructure

### Database (Neon PostgreSQL)
- Multi-tenant schema
- Row-level security
- Automated backups

### Authentication
- Clerk or Auth0
- Role-based: user, artist, council_admin, sponsor, super_admin

### File Storage
- Vercel Blob or S3
- Cultural assets in secure bucket

---

## Timeline
- Month 1: Multi-council architecture
- Month 2: Payment integration
- Month 3: Admin dashboards
- Month 4: Sponsor portal

---

## Success Metrics

| Metric | Target |
|--------|--------|
| Active councils | 50 |
| Monthly revenue | $50K |
| Murals installed | 500 |
| Artists on platform | 1000 |

---

## Open Questions
1. Launch council: which Australian city first?
2. Pricing tiers?
3. Priority features for councils?

---

*Created: 2026-04-21*
*Phase: 5*
*Status: Planned*