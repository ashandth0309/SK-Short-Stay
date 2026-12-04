# SK Short Stays

### Premium Hospitality Website · Colombo, Sri Lanka

A modern, responsive hospitality website designed for SK Short Stays, featuring an editorial visual experience, cinematic interactions, property exploration and direct WhatsApp reservation enquiries.

## Project Overview

SK Short Stays provides visitors with a convenient way to explore a furnished short-stay residence in Colombo 06, review its facilities, calculate estimated accommodation costs and contact the property directly.

## Key Features

- Premium responsive hospitality interface
- Cinematic typography and image reveal animations
- Lenis smooth scrolling
- Scroll-driven image parallax on supported browsers
- Interactive property gallery with fullscreen lightbox
- Keyboard-accessible gallery navigation
- Date-based accommodation price estimation
- Booking date and guest-count validation
- Direct WhatsApp reservation enquiries
- Mobile sticky booking interface
- Search engine metadata and structured data
- Environment-based deployment configuration
- Baseline HTTP security headers
- Reduced-motion accessibility support

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16.5.0 | Application framework |
| React | Component architecture |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling |
| CSS animations | Cinematic interactions |
| Lenis | Smooth scrolling |
| Lucide React | Iconography |
| Sharp | Image optimization |
| Playwright | End-to-end automated testing |
| ESLint | Static code quality analysis |
| Git | Version control |

## Website Architecture

The application contains six dedicated pages.

| Route | Purpose |
|---|---|
| `/` | Homepage |
| `/the-stay` | Residence and facilities |
| `/gallery` | Property photographs |
| `/location` | Location information |
| `/contact` | Reservation enquiries |
| `/privacy` | Privacy policy |

The application uses prerendered static pages, reusable components and centralized property configuration.

## Getting Started

### Prerequisites

- Node.js 22 or compatible supported version
- npm
- Git

### Installation

```bash
npm ci
```

Create a `.env.local` file using `.env.example` as a reference.

### Development

```bash
npm run dev
```

Open `http://localhost:3000`.

### Production

```bash
npm run build
npm run start
```

## Environment Configuration

| Variable | Purpose |
|---|---|
| `SITE_URL` | Official HTTPS website origin |
| `SEO_INDEXING` | Enables or disables search engine indexing |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional WhatsApp number override |

Search engine indexing remains disabled during development and client review.

Public environment variables are included in the browser application and must not contain confidential credentials.

Rebuild the application after changing environment variables.

## Quality Assurance

The project includes 33 automated test cases executed across five browser configurations.

| Browser configuration | Result |
|---|---|
| Desktop Chromium | 33/33 passed |
| Mobile Chromium | 33/33 passed |
| Desktop Firefox | 33/33 passed |
| Desktop WebKit | 33/33 passed |
| Mobile WebKit | 33/33 passed |
| **Total** | **165/165 passed** |

### Test Coverage

- Page availability and navigation
- Gallery functionality and keyboard controls
- Booking calculations and validation
- WhatsApp enquiry URL and message generation
- SEO metadata and structured data
- Security response headers
- Homepage runtime stability
- Responsive layouts from 320px to 2560px
- Reduced-motion support

### Running Tests

```bash
npx playwright install chromium firefox webkit
npm run build
npm run test:e2e
```

### Viewing Test Reports

```bash
npm run test:report
```

## Performance Benchmarks

Local production Lighthouse audit recorded on December 5, 2026.

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 95 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO — Demo mode | 66 | 66 |

The SEO score reflects intentionally disabled search engine indexing during pre-launch review.

These are local laboratory measurements, not guaranteed production scores or formal accessibility certification.

## Security

The application implements baseline security response headers, including:

- X-Content-Type-Options
- X-Frame-Options
- Referrer-Policy
- Permissions-Policy

Environment configuration, generated build files, dependencies and automated test reports are excluded from version control.

## Reservation Workflow

Visitors select arrival and departure dates, specify the number of guests and optionally provide special requests.

The application calculates an estimated accommodation cost and prepares a WhatsApp enquiry.

Reservations, availability, final pricing and guest capacity are confirmed directly by the property. The application does not process payments or automatically confirm reservations.

## Production Release Checklist

- Confirm property information and photographic accuracy.
- Obtain client approval for enhanced photographs.
- Configure official contact information.
- Configure the production HTTPS domain.
- Enable indexing after client approval.
- Validate canonical URLs and structured data.
- Submit the production sitemap.
- Complete real-device and live website testing.
- Verify production security configuration.

## Project Status

Core implementation, automated cross-browser testing and local performance optimization are complete.

Client approval and production deployment are pending.

## Ownership

Developed collaboratively for SK Short Stays.

Property photographs, branding and business information remain subject to their respective ownership and usage rights.
