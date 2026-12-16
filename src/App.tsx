import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PublicLayout } from './layouts/PublicLayout';
import { AdminPortalShell } from './pages/admin/AdminPortalShell';
import { AboutPage } from './pages/public/AboutPage';
import { AcademicsPage } from './pages/public/AcademicsPage';
import { AdmissionsPage } from './pages/public/AdmissionsPage';
import { CampusPage } from './pages/public/CampusPage';
import { ContactPage } from './pages/public/ContactPage';
import { EventDetailPage } from './pages/public/EventDetailPage';
import { EventsPage } from './pages/public/EventsPage';
import { HomePage } from './pages/public/HomePage';
import { PrivacyPolicyPage, TermsPage } from './pages/public/LegalPages';
import { OurPeoplePage } from './pages/public/OurPeoplePage';
import {
  AchievementsPage,
  ActivitiesPage,
  CareersPage,
  GalleryPage,
  NewsPage,
  ResultsPage,
} from './pages/public/SupportingPages';

function NotFoundPage() {
  return (
    <section className="bg-[#FFF9EF] py-24 text-center">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <p className="text-sm font-semibold text-[#B96B45] tabular-nums">404</p>
        <h1 className="mt-2 text-3xl font-bold text-[#174B78]">Page Not Found</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
          The page you requested could not be found on the DELFORD Public School website.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#174B78] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10375A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Dedicated Isolated Admin Portal Layout */}
        <Route path="/admin/*" element={<AdminPortalShell />} />

        {/* Shared Public Website Layout */}
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/people" element={<OurPeoplePage />} />
          <Route path="/facilities" element={<CampusPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/activities/:slug" element={<ActivitiesPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:slug" element={<EventDetailPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/achievements/:slug" element={<AchievementsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/gallery/:slug" element={<GalleryPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
