import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { IntroLoader } from './components/layout/IntroLoader';
import { PageLayout } from './components/layout/PageLayout';
import { HomePage } from './pages/Home/HomePage';

// Lazy-load secondary routes for optimal initial bundle performance
const AthletesFamiliesPage = lazy(() =>
  import('./pages/AthletesFamilies/AthletesFamiliesPage').then((m) => ({
    default: m.AthletesFamiliesPage,
  }))
);
const CoachesPage = lazy(() =>
  import('./pages/Coaches/CoachesPage').then((m) => ({ default: m.CoachesPage }))
);
const ClubsOrganizationsPage = lazy(() =>
  import('./pages/Organizations/ClubsOrganizationsPage').then((m) => ({
    default: m.ClubsOrganizationsPage,
  }))
);
const PlatformPage = lazy(() =>
  import('./pages/Platform/PlatformPage').then((m) => ({ default: m.PlatformPage }))
);
const RecruitingPage = lazy(() =>
  import('./pages/Recruiting/RecruitingPage').then((m) => ({ default: m.RecruitingPage }))
);
const TeamManagementPage = lazy(() =>
  import('./pages/TeamManagement/TeamManagementPage').then((m) => ({
    default: m.TeamManagementPage,
  }))
);
const PerformanceTestingPage = lazy(() =>
  import('./pages/PerformanceTesting/PerformanceTestingPage').then((m) => ({
    default: m.PerformanceTestingPage,
  }))
);
const MarketplacePage = lazy(() =>
  import('./pages/Marketplace/MarketplacePage').then((m) => ({ default: m.MarketplacePage }))
);
const FacilitiesPage = lazy(() =>
  import('./pages/Facilities/FacilitiesPage').then((m) => ({ default: m.FacilitiesPage }))
);
const LeaderboardsPage = lazy(() =>
  import('./pages/Leaderboards/LeaderboardsPage').then((m) => ({
    default: m.LeaderboardsPage,
  }))
);
const AboutPage = lazy(() =>
  import('./pages/About/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/Contact/ContactPage').then((m) => ({ default: m.ContactPage }))
);

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#F7F7F3] pt-20">
    <div className="w-40 space-y-2 text-center">
      <div className="h-[2px] w-full bg-[#E9ECE9] overflow-hidden">
        <div className="h-full w-1/2 bg-[#172B3A] animate-pulse" />
      </div>
      <span className="block text-[10px] font-display uppercase tracking-[0.2em] text-[#64717B]">
        Loading View
      </span>
    </div>
  </div>
);

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <IntroLoader />
      <PageLayout>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/athletes-families" element={<AthletesFamiliesPage />} />
            <Route path="/coaches" element={<CoachesPage />} />
            <Route path="/clubs-organizations" element={<ClubsOrganizationsPage />} />
            <Route path="/platform" element={<PlatformPage />} />
            <Route path="/recruiting" element={<RecruitingPage />} />
            <Route path="/team-management" element={<TeamManagementPage />} />
            <Route path="/performance-testing" element={<PerformanceTestingPage />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/leaderboards" element={<LeaderboardsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </PageLayout>
    </BrowserRouter>
  );
};

export default App;
