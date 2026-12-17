/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProgressProvider } from './context/AuthProgressContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { TutorialsPage } from './pages/TutorialsPage';
import { CoursesPage } from './pages/CoursesPage';
import { DashboardPage } from './pages/DashboardPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import {
  AboutPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/StaticPages';

const LessonPage = lazy(() =>
  import('./pages/LessonPage').then((m) => ({ default: m.LessonPage }))
);
const DataCampResourcePage = lazy(() =>
  import('./pages/DataCampResourcePage').then((m) => ({
    default: m.DataCampResourcePage,
  }))
);

function RouteLoadingFallback() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-sm text-slate-600">
        Loading Python curriculum module...
      </div>
    </div>
  );
}

export default function App() {
  const basename = import.meta.env.BASE_URL || '/';

  return (
    <ErrorBoundary>
      <AuthProgressProvider>
        <BrowserRouter basename={basename}>
          <div className="min-h-screen flex flex-col bg-[#F4F6FA] text-[#10243A]">
            <Header />
            <div className="flex-1">
              <Suspense fallback={<RouteLoadingFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/courses" element={<CoursesPage />} />
                  <Route path="/tutorials" element={<TutorialsPage />} />
                  <Route path="/lessons/:slug" element={<LessonPage />} />
                  <Route path="/resources/datacamp" element={<DataCampResourcePage />} />
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/certificates" element={<CertificatesPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="*" element={<HomePage />} />
                </Routes>
              </Suspense>
            </div>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProgressProvider>
    </ErrorBoundary>
  );
}
