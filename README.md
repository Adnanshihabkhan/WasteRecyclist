# Waste Recyclist (WR) — Official Multi-Page Portal

A modern, high-performance multi-page web platform for **Waste Recyclist (WR)**, designed in strict adherence to the developer handoff specification and architectural plan.

Built with **Vite + React 19**, **TypeScript**, **Tailwind CSS** (featuring a custom Forest Green & Sun Yellow palette), **shadcn/Radix UI** primitives, and **TanStack Router (`@tanstack/react-router`)** for type-safe nested routing.

---

## 🌿 Core Tech Stack
- **Framework**: Vite 6 + React 19 + TypeScript
- **Routing**: TanStack Router (`@tanstack/react-router`) with hierarchical nested routes
- **Styling**: Tailwind CSS with custom `brand-green` and `brand-yellow` design system
- **UI Primitives**: Radix UI (`@radix-ui/react-tabs`, `@radix-ui/react-dialog`, `@radix-ui/react-slot`), Lucide Icons
- **Interactive Features**: Canvas Confetti, Real-time SWM 2016 Compliance Self-Audit, Scope 3 Carbon Calculator, Society Compost Yield Estimator, and Google Sheets Webhook Bridge.

---

## 🗺️ Website Hierarchy & Route Architecture

### 1. Primary Pages & Nested Sub-Pages
- **Home (`/`)**:
  - Hero Section with dynamic operational telemetry
  - Total Number Projection (waste diverted, communities served, citizens trained, carbon offset)
  - Interactive Enquiry Form with Services Dropdown (tagged directly to selected service)
  - Partner / Client Logo Strip (DLF, Tata, Godrej, Noida Authority, UltraTech, JK Cement)
  - Services Overview & CTA towards Client Portal
- **Who We Are (`/who-we-are`)**:
  - Narrative & Company Story
  - Milestone Timeline (2018 to Present)
  - Mission & Objectives vs. Vision
  - Executive Leadership: Managing Director Shahnawaz, Head of Communications, and Head of MRF Operations
- **Services (`/services`)**:
  - **Solid Waste Management (`/services/solid-waste-management`)**:
    - 4 Segments: Communities/RWAs, Commercial Spaces/IT Parks, Industrial Facilities, Dry Waste B2B Recyclers
    - Dual-Stream Flow: Non-Biodegradable (MRF Sorting &rarr; Recyclers/Cement Kilns) & Biodegradable (Decentralized Composting &rarr; Organic Manure)
    - Interactive Society Tonnage & Compost Yield Calculator
  - **Awareness & Training (`/services/awareness-training`)**:
    - Sub-page: **Awareness Programme (`/services/awareness-training/awareness`)** with audited impact numbers (120,000+ residents reached, 94% source purity)
    - Sub-page: **Training Programme (`/services/awareness-training/training`)** with worker formalization impact (3,200+ certified, 100% PPE compliant)
  - **Environmental Solutions (`/services/environmental-solutions`)**:
    - Sub-page: **Plantation Drives (`/services/environmental-solutions/plantation-drives`)** (Miyawaki native forests, 89% survival)
    - Sub-page: **Academic Sessions (`/services/environmental-solutions/academic-sessions`)** (Campus waste audits & lectures)
    - Sub-page: **Carbon Footprint Neutralization (`/services/environmental-solutions/carbon-footprint`)** with interactive Scope 1-3 Methane Abatement Calculator
  - **MRF Plant (`/services/mrf-plant`)**:
    - What an MRF is, WR's 200 MT/day Asgerpur facility
    - 4-Step Process: Conveyor Belt Sorting &rarr; Hydraulic Baling &rarr; Weighing &rarr; Forklift Dispatch
    - Live plant telemetry feed
- **Innovation (`/innovation`)**:
  - The **Litpik™ Ergonomic Litter Grabber**
  - Engineering specifications, materials (aircraft-grade 6061-T6 aluminum), and puncture safety
  - Distribution impact (14,500+ units distributed, 78% fatigue reduction, 0 puncture injuries)
- **Programmes / Events (`/programmes-events`)**:
  - Chronological activity archive (distinct from service catalog)
  - Filterable by Plantation Drives, Academic Sessions, Awareness Drives, and Worker Wellness Camps
  - Volunteer & RWA Host registration
- **Knowledge Centre (`/knowledge-centre`)**:
  - **Waste Management Guide (`/knowledge-centre/guide`)**: Color-coded bin classification & composting SOPs
  - **Compliance Checklist (`/knowledge-centre/compliance-checklist`)**: Interactive SWM 2016 self-audit tool with live penalty risk score
  - **Sustainability Reports (`/knowledge-centre/reports`)**: Downloadable ESG audits
  - **Monthly Reports (`/knowledge-centre/monthly-reports`)**: Weighbridge diversion logs
  - **Informatics Videos (`/knowledge-centre/videos`)**: Documentary and training explainers
  - **News Articles (`/knowledge-centre/news`)**: Media coverage
- **Client Portal (`/client-portal`)**:
  - Futuristic high-tech enterprise dashboard
  - Auth gate with one-click demo profile toggle (Residential RWA vs. Corporate Tech Park)
  - Live diversion analytics, GPS waste truck tracker, on-demand special pickup booking, and CPCB Form-IV certificates
- **Contact (`/contact`)**:
  - Central Facility Address: Khasra no 349, Asgerpur, Noida-128, Noida-201304
  - Phone Lines: `09650207691`, `07827666860`
  - Email: `shahnawaz@wasterecyclist.com`
  - Interactive Google Maps embed & enquiry routing

---

## 📊 Google Sheets API Webhook Bridge
As noted in the specification, static web forms cannot directly insert rows into Google Sheets without an ingestion bridge. WR incorporates:
1. **Dynamic Service Tagging**: Inquiries are tagged based on the user's dropdown selection (`Solid Waste Management`, `Awareness & Training`, `Environmental Solutions`, etc.).
2. **Local Storage Buffer**: All leads are persistently saved locally and immediately exportable as CSV via the `Export CSV` button.
3. **Configurable Webhook Settings Modal**: Easily connect a Google Apps Script Webhook, SheetDB, Make.com, or Zapier endpoint to forward incoming leads directly into your central Google Sheets workbook.

---

## 🚀 Running the Project Locally

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Build optimized production bundle
npm run build

# Preview production build
npm run preview
```

