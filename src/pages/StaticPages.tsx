import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { resolveAssetPath, usePageMeta } from '../utils/seo';

const ABOUT_IMG = resolveAssetPath('/src/assets/images/about_coding_studio_1797507471146.jpg');

export function AboutPage() {
  usePageMeta(
    'About Learn Python School',
    'Learn about Learn Python School’s mission to make interactive Python education accessible directly in every browser.'
  );

  const [imgError, setImgError] = useState(false);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 space-y-5 flex flex-col justify-center">
          <div className="text-sm font-semibold text-[#0878E8]">About Learn Python School</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#10243A]">
            Built for Practical, Step-by-Step Python Mastery
          </h1>
          <p className="text-base text-slate-700 leading-relaxed">
            Learn Python School was designed around one simple principle: you learn programming by
            writing and running real code—not just reading static syntax slides.
          </p>
          <p className="text-base text-slate-700 leading-relaxed">
            Every one of our 27 chapters combines concise conceptual explanations, annotated
            examples, an embedded Python 3 WebAssembly sandbox powered by Pyodide, automated
            unit-test exercises, and quick knowledge checks.
          </p>
          <div>
            <Link
              to="/lessons/hello-world"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0878E8] text-white text-sm font-semibold hover:bg-[#0663C2] transition-colors"
            >
              <span>Start Lesson 1</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          {!imgError ? (
            <img
              src={ABOUT_IMG}
              alt="Learn Python School digital coding studio illustration"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full max-h-[340px] object-cover rounded-xl border border-slate-200"
            />
          ) : (
            <div className="w-full h-64 rounded-xl bg-[#10243A] text-white flex items-center justify-center p-6 text-center font-display font-bold">
              Learn Python School Academy
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <h2 className="font-display text-lg font-bold text-[#10243A]">Zero Setup Barrier</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Students on Chromebooks, tablets, desktops, and phones can execute Python 3 safely in
            the browser without configuring local environments first.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <h2 className="font-display text-lg font-bold text-[#10243A]">Honest Assessments</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Coding exercises run genuine Python assertions against your functions and variables so
            any valid solution passes.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <h2 className="font-display text-lg font-bold text-[#10243A]">Open Guest Access</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            All lessons are accessible without mandatory sign-up, with optional student accounts
            for syncing progress and certificates.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  usePageMeta(
    'Contact Us – Learn Python School',
    'Get in touch with the Learn Python School team for curriculum questions, bug reports, or educational partnerships.'
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Curriculum Question');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0878E8]">
            <Mail className="w-4 h-4" />
            <span>Contact Learn Python School</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-[#10243A]">Get in Touch</h1>
          <p className="text-sm text-slate-600">
            Have feedback on a lesson, spotted a typo in a Python example, or want to share a
            suggestion? Send us a message below.
          </p>
        </div>

        {sent ? (
          <div className="rounded-xl bg-[#19C37D]/10 border border-[#19C37D]/40 p-6 space-y-3 text-[#0F5132]">
            <div className="flex items-center gap-2 font-display font-bold text-lg">
              <CheckCircle2 className="w-5 h-5" />
              <span>Message Received</span>
            </div>
            <p className="text-sm">
              Thank you, {name}. Your {topic.toLowerCase()} note has been recorded for review by the
              Learn Python School curriculum team.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setMessage('');
              }}
              className="px-4 py-2 rounded-lg bg-[#10243A] text-white text-xs font-semibold"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-sm font-medium text-[#10243A]">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0878E8]"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-sm font-medium text-[#10243A]">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0878E8]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-topic" className="block text-sm font-medium text-[#10243A]">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0878E8]"
              >
                <option>Curriculum Question</option>
                <option>Exercise or Bug Report</option>
                <option>Account or Certificate Help</option>
                <option>Educator Partnership</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-sm font-medium text-[#10243A]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your question or feedback..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0878E8]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0878E8] text-white text-sm font-semibold hover:bg-[#0663C2] transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  usePageMeta(
    'Privacy Policy – Learn Python School',
    'Learn how Learn Python School handles local browser progress, optional student accounts, and Pyodide client-side execution.'
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6">
        <h1 className="font-display text-3xl font-bold text-[#10243A]">Privacy Policy</h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#10243A]">
            1. Client-Side Python Execution
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            All Python code you write in Learn Python School lessons and exercises runs locally
            inside your browser using Pyodide WebAssembly. Your code snippets are never sent to a
            remote server for execution.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#10243A]">
            2. Guest Progress vs. Registered Accounts
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            If you browse without signing in, your completed chapters, quiz scores, and issued
            certificates are stored only in your browser’s localStorage. If you choose to register
            or sign in using Firebase Authentication, your profile name, verified email address,
            lesson progress, and certificates are stored securely in Firestore under strict
            owner-only access rules.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#10243A]">
            3. Advertising & Third-Party Scripts
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Learn Python School does not embed third-party ad tracking networks or behavioral
            tracking cookies. External links (such as the DataCamp external resources page) open
            independent websites governed by their own privacy policies.
          </p>
        </section>
      </article>
    </div>
  );
}

export function TermsPage() {
  usePageMeta(
    'Terms and Conditions – Learn Python School',
    'Terms and educational guidelines for using Learn Python School tutorials, interactive code runner, and certificates.'
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6">
        <h1 className="font-display text-3xl font-bold text-[#10243A]">Terms and Conditions</h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#10243A]">1. Educational Use</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Learn Python School provides self-paced Python tutorials, code examples, exercises, and
            quizzes for personal and classroom educational use.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#10243A]">
            2. Certificates Disclaimer
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Completion certificates generated by Learn Python School document completion of our
            27-chapter online curriculum. They are non-accredited completion records and do not
            represent an officially accredited university credit or professional certification.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#10243A]">3. Acceptable Use</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Students agree to use the interactive Python sandbox responsibly and not attempt to
            circumvent authentication or database access rules.
          </p>
        </section>
      </article>
    </div>
  );
}
