import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Compass, BookOpen, GraduationCap } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { LessonSidebar } from '../components/LessonSidebar';
import { usePageMeta } from '../utils/seo';

export function DataCampResourcePage() {
  usePageMeta(
    'DataCamp – External Learning Resources – Learn Python School',
    'Explore external Python and data science learning resources on DataCamp after completing the 27 Learn Python School chapters.'
  );

  return (
    <div className="pb-16">
      <AdPlaceholder />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <main className="lg:col-span-9 space-y-8">
            <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="border-b border-slate-200 pb-6 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                  <span className="font-semibold text-[#0878E8]">Chapter 28</span>
                  <span aria-hidden="true">·</span>
                  <span>External Learning Resource</span>
                  <span aria-hidden="true">·</span>
                  <span>Third-Party Partner Directory</span>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#10243A]">
                  DataCamp – External Learning Resources
                </h1>
              </div>

              <div className="rounded-xl bg-[#F4F6FA] border border-slate-200 p-5 text-sm text-slate-700 leading-relaxed">
                <strong>Editorial Disclosure:</strong> This page is an external learning resource
                guide, not an original Learn Python School lesson. Clicking the external link below
                will take you to DataCamp’s independent website.
              </div>

              <p className="text-base text-slate-700 leading-relaxed">
                Once you complete the 27 core Python chapters here at Learn Python School—covering
                syntax, control flow, OOP, generators, decorators, and CSV parsing—you may want to
                specialize in data analysis, pandas, NumPy, or machine learning workflows. DataCamp
                is an established external platform offering interactive data-focused Python tracks.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-slate-200 rounded-xl p-5 space-y-2">
                  <Compass className="w-5 h-5 text-[#0878E8]" />
                  <h2 className="font-display text-base font-bold text-[#10243A]">
                    Data Science Tracks
                  </h2>
                  <p className="text-sm text-slate-600">
                    Explore external courses on pandas DataFrames, matplotlib visualization, and
                    statistical analysis.
                  </p>
                </div>

                <div className="border border-slate-200 rounded-xl p-5 space-y-2">
                  <BookOpen className="w-5 h-5 text-[#0878E8]" />
                  <h2 className="font-display text-base font-bold text-[#10243A]">
                    Applied Practice
                  </h2>
                  <p className="text-sm text-slate-600">
                    Build on your Learn Python School foundation with guided notebooks and dataset
                    challenges.
                  </p>
                </div>

                <div className="border border-slate-200 rounded-xl p-5 space-y-2">
                  <GraduationCap className="w-5 h-5 text-[#19C37D]" />
                  <h2 className="font-display text-base font-bold text-[#10243A]">
                    Your Next Step Here
                  </h2>
                  <p className="text-sm text-slate-600">
                    Finished all 27 lessons? Visit your Dashboard or Certificates page to claim your
                    Learn Python School certificate.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="https://www.datacamp.com/courses/intro-to-python-for-data-science"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0878E8] text-white text-sm font-semibold hover:bg-[#0663C2] transition-colors whitespace-nowrap"
                >
                  <span>Visit DataCamp Python Courses (External Site)</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <Link
                  to="/certificates"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 text-[#10243A] text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  <span>Go to Certificates</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            <nav
              aria-label="Lesson navigation"
              className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-5"
            >
              <Link
                to="/lessons/parsing-csv-files"
                className="inline-flex items-center gap-3 px-4 py-3 rounded-lg border border-slate-200 hover:border-[#0878E8] transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-[#0878E8]" />
                <div>
                  <div className="text-xs text-slate-500">Previous Tutorial</div>
                  <div className="text-sm font-semibold text-[#10243A]">27. Parsing CSV Files</div>
                </div>
              </Link>

              <Link
                to="/dashboard"
                className="inline-flex items-center gap-3 px-4 py-3 rounded-lg bg-[#10243A] text-white hover:bg-[#1a3758] transition-colors"
              >
                <div>
                  <div className="text-xs text-slate-300">Progress & Summary</div>
                  <div className="text-sm font-semibold">Open Student Dashboard</div>
                </div>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </nav>
          </main>

          <div className="lg:col-span-3">
            <LessonSidebar currentSlug="datacamp" />
          </div>
        </div>
      </div>
    </div>
  );
}
