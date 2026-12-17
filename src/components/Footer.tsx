import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="no-print bg-[#10243A] text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <BrandLogo inverted />
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-xs">
              Learn Python Step by Step – Practice, Code, and Become a Programmer. Interactive
              tutorials and live browser-based Python execution for everyone.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Curriculum</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/tutorials" className="hover:text-white transition-colors">
                  All Python Tutorials
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">
                  Python Courses
                </Link>
              </li>
              <li>
                <Link to="/lessons/hello-world" className="hover:text-white transition-colors">
                  Beginner Track (1–10)
                </Link>
              </li>
              <li>
                <Link to="/lessons/dictionaries" className="hover:text-white transition-colors">
                  Intermediate Track (11–19)
                </Link>
              </li>
              <li>
                <Link to="/lessons/sets" className="hover:text-white transition-colors">
                  Advanced Track (20–27)
                </Link>
              </li>
              <li>
                <a
                  href="./learn-html-school.html"
                  className="hover:text-white transition-colors"
                >
                  Learn HTML School (48 Chapters)
                </a>
              </li>
              <li>
                <a
                  href="./learn-css-school.html"
                  className="hover:text-white transition-colors"
                >
                  Learn CSS School (55 Chapters)
                </a>
              </li>
              <li>
                <Link
                  to="/resources/datacamp"
                  className="hover:text-white transition-colors"
                >
                  DataCamp External Resources
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Student Portal</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/certificates" className="hover:text-white transition-colors">
                  Course Certificates
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Student Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition-colors">
                  Create Free Account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">School & Legal</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Learn Python School
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Learn Python School. Educational open curriculum.</p>
          <div className="flex items-center gap-6">
            <Link to="/tutorials" className="hover:text-white transition-colors">
              Curriculum Index
            </Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
