import React, { useEffect, useState } from "react";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  redirect,
  useLocation,
  useParams,
} from "@tanstack/react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { OpeningSketch } from "@/components/brand/OpeningSketch";

import { HomePage } from "@/pages/HomePage";
import { ServicesOverviewPage } from "@/pages/services/ServicesOverviewPage";
import { ServiceCategoryPage } from "@/pages/services/ServiceCategoryPage";
import { ServiceDetailPage } from "@/pages/services/ServiceDetailPage";
import { CarbonOverviewPage } from "@/pages/carbon/CarbonOverviewPage";
import { CarbonAuditPage } from "@/pages/carbon/CarbonAuditPage";
import { CarbonNeutralisationPage } from "@/pages/carbon/CarbonNeutralisationPage";
import { CarbonFundingPage } from "@/pages/carbon/CarbonFundingPage";
import { ImpactOverviewPage } from "@/pages/impact/ImpactOverviewPage";
import { GoldenPalmsCaseStudyPage } from "@/pages/impact/GoldenPalmsCaseStudyPage";
import { ReportingMethodologyPage } from "@/pages/impact/ReportingMethodologyPage";
import { SDGMappingPage } from "@/pages/impact/SDGMappingPage";
import { AboutPage } from "@/pages/AboutPage";
import { FounderPage } from "@/pages/about/FounderPage";
import { JourneyPage } from "@/pages/about/JourneyPage";
import { DownloadsPage } from "@/pages/DownloadsPage";
import { ContactPage } from "@/pages/ContactPage";

function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
  return null;
}

function RootLayout() {
  const [replayCounter, setReplayCounter] = useState(0);

  return (
    <div className="flex flex-col min-h-screen bg-paper text-charcoal">
      <ScrollManager />
      <OpeningSketch key={replayCounter} forcePlay={replayCounter > 0} />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer onReplayIntro={() => setReplayCounter((c) => c + 1)} />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
});

// Home
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

// Services — overview, 4 category sub-pages, and 15 individual detail pages
const servicesIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: ServicesOverviewPage,
});

const circularWasteRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/circular-waste",
  component: () => <ServiceCategoryPage categoryId="circular-waste" />,
});

const carbonClimateRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/carbon-climate",
  component: () => <ServiceCategoryPage categoryId="carbon-climate" />,
});

const trainingEducationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/training-education",
  component: () => <ServiceCategoryPage categoryId="training-education" />,
});

const advisoryInnovationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/advisory-innovation",
  component: () => <ServiceCategoryPage categoryId="advisory-innovation" />,
});

function ServiceDetailRouteComponent() {
  const { slug } = useParams({ from: "/services/$slug" });
  return <ServiceDetailPage slug={slug} />;
}

const serviceDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/$slug",
  component: ServiceDetailRouteComponent,
});

// Carbon — overview + 3 dedicated sub-pages
const carbonIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/carbon",
  component: CarbonOverviewPage,
});

const carbonAuditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/carbon/audit",
  component: CarbonAuditPage,
});

const carbonNeutralisationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/carbon/neutralisation",
  component: CarbonNeutralisationPage,
});

const carbonFundingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/carbon/funding",
  component: CarbonFundingPage,
});

// Impact — overview + 3 dedicated sub-pages
const impactIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/impact",
  component: ImpactOverviewPage,
});

const impactCaseStudyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/impact/case-study",
  component: GoldenPalmsCaseStudyPage,
});

const impactReportingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/impact/reporting",
  component: ReportingMethodologyPage,
});

const impactSdgRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/impact/sdg-mapping",
  component: SDGMappingPage,
});

// About — overview + 2 dedicated sub-pages
const aboutIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});

const aboutFounderRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about/founder",
  component: FounderPage,
});

const aboutJourneyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about/journey",
  component: JourneyPage,
});

// Downloads & Contact
const downloadsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/downloads",
  component: DownloadsPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  validateSearch: (search: Record<string, unknown>): { service?: string } => ({
    service: typeof search.service === "string" ? search.service : undefined,
  }),
  component: ContactPage,
});

// Clean legacy redirects
const legacyWhoWeAreRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/who-we-are",
  beforeLoad: () => {
    throw redirect({ to: "/about" });
  },
});

const legacyInnovationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/innovation",
  beforeLoad: () => {
    throw redirect({ to: "/services/$slug", params: { slug: "litpik" } });
  },
});

const legacyProgrammesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/programmes-events",
  beforeLoad: () => {
    throw redirect({ to: "/impact/case-study" });
  },
});

const legacyKnowledgeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/knowledge-centre",
  beforeLoad: () => {
    throw redirect({ to: "/impact/reporting" });
  },
});

const legacyKnowledgeSplatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/knowledge-centre/$",
  beforeLoad: () => {
    throw redirect({ to: "/impact/reporting" });
  },
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  servicesIndexRoute,
  circularWasteRoute,
  carbonClimateRoute,
  trainingEducationRoute,
  advisoryInnovationRoute,
  serviceDetailRoute,
  carbonIndexRoute,
  carbonAuditRoute,
  carbonNeutralisationRoute,
  carbonFundingRoute,
  impactIndexRoute,
  impactCaseStudyRoute,
  impactReportingRoute,
  impactSdgRoute,
  aboutIndexRoute,
  aboutFounderRoute,
  aboutJourneyRoute,
  downloadsRoute,
  contactRoute,
  legacyWhoWeAreRoute,
  legacyInnovationRoute,
  legacyProgrammesRoute,
  legacyKnowledgeRoute,
  legacyKnowledgeSplatRoute,
]);

export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
