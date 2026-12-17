import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Download, Printer, Lock, CheckCircle2 } from 'lucide-react';
import { ALL_LESSONS, LESSONS_BY_SLUG, TOTAL_CORE_LESSONS } from '../data/lessons';
import { useAuthProgress } from '../context/AuthProgressContext';
import { BrandLogo } from '../components/BrandLogo';
import { resolveAssetPath, usePageMeta } from '../utils/seo';
import type { CertificateRecord } from '../types/curriculum';

const SEAL_IMG = resolveAssetPath('/src/assets/images/certificate_seal_emblem_1797507471869.jpg');

export function CertificatesPage() {
  usePageMeta(
    'Course Certificates – Learn Python School',
    'Generate and download your Learn Python School completion certificate after completing all 27 Python chapters.'
  );

  const { user, progress, certificates, issueCertificate } = useAuthProgress();
  const completedCount = progress.completedLessons.filter((slug) =>
    Boolean(LESSONS_BY_SLUG[slug])
  ).length;
  const eligible = completedCount >= TOTAL_CORE_LESSONS;

  const [studentName, setStudentName] = useState(user?.displayName || '');
  const [activeCert, setActiveCert] = useState<CertificateRecord | null>(
    certificates[0] || null
  );
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eligible || !studentName.trim()) return;
    setGenerating(true);
    try {
      const created = await issueCertificate(studentName.trim(), completedCount);
      setActiveCert(created);
    } finally {
      setGenerating(false);
    }
  };

  const handleDownloadPng = (cert: CertificateRecord) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 980;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background & outer frame
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#10243A';
    ctx.lineWidth = 14;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    ctx.strokeStyle = '#0878E8';
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#0878E8';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('LEARN PYTHON SCHOOL', 700, 150);

    ctx.fillStyle = '#10243A';
    ctx.font = 'bold 54px sans-serif';
    ctx.fillText('Certificate of Completion', 700, 235);

    ctx.fillStyle = '#475569';
    ctx.font = '24px sans-serif';
    ctx.fillText('This certifies that', 700, 325);

    ctx.fillStyle = '#10243A';
    ctx.font = 'bold 52px sans-serif';
    ctx.fillText(cert.studentName, 700, 410);

    ctx.strokeStyle = '#19C37D';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(360, 438);
    ctx.lineTo(1040, 438);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.font = '24px sans-serif';
    ctx.fillText('has successfully completed all 27 interactive lessons and assessments in', 700, 510);

    ctx.fillStyle = '#0878E8';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(cert.courseName, 700, 570);

    ctx.fillStyle = '#475569';
    ctx.font = '20px sans-serif';
    ctx.fillText(`Completion Date: ${cert.completionDate}`, 420, 760);
    ctx.fillText(`Certificate ID: ${cert.certificateId}`, 980, 760);

    ctx.fillStyle = '#64748B';
    ctx.font = '16px sans-serif';
    ctx.fillText(
      'Issued by Learn Python School as a curriculum completion record (not an accredited academic qualification).',
      700,
      885
    );

    const link = document.createElement('a');
    link.download = `${cert.certificateId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const remainingLessons = ALL_LESSONS.filter(
    (l) => !progress.completedLessons.includes(l.slug)
  );

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="no-print space-y-3">
        <div className="text-sm font-semibold text-[#0878E8]">Course Completion</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#10243A]">
          Learn Python School Certificates
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl">
          Complete all 27 Python chapters to generate your personalized completion certificate.
          Please note that this certificate recognizes completion of the Learn Python School
          curriculum and is not an officially accredited qualification.
        </p>
      </div>

      {/* Eligibility Status / Generator Form */}
      <section className="no-print bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex items-center gap-3">
            {eligible ? (
              <CheckCircle2 className="w-6 h-6 text-[#19C37D]" />
            ) : (
              <Lock className="w-6 h-6 text-amber-500" />
            )}
            <div>
              <h2 className="font-display text-lg font-bold text-[#10243A]">
                {eligible
                  ? 'All 27 Chapters Completed — Ready to Issue Certificate'
                  : `Progress: ${completedCount} of ${TOTAL_CORE_LESSONS} Chapters Completed`}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                {eligible
                  ? 'Enter the student name you want printed on your certificate.'
                  : `Complete the remaining ${remainingLessons.length} chapters to unlock certificate generation.`}
              </p>
            </div>
          </div>

          {!eligible && remainingLessons[0] && (
            <Link
              to={`/lessons/${remainingLessons[0].slug}`}
              className="px-4 py-2.5 rounded-lg bg-[#0878E8] text-white text-sm font-semibold hover:bg-[#0663C2] whitespace-nowrap"
            >
              Continue Next Lesson ({remainingLessons[0].number}. {remainingLessons[0].title})
            </Link>
          )}
        </div>

        {eligible && (
          <form
            onSubmit={(e) => void handleGenerate(e)}
            className="flex flex-col sm:flex-row items-stretch sm:items-end gap-4"
          >
            <div className="flex-1 space-y-1.5">
              <label
                htmlFor="cert-student-name"
                className="block text-sm font-medium text-[#10243A]"
              >
                Student Full Name
              </label>
              <input
                id="cert-student-name"
                type="text"
                required
                maxLength={100}
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g., Maya Lin"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0878E8]"
              />
            </div>
            <button
              type="submit"
              disabled={generating || !studentName.trim()}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#19C37D] text-[#0A1929] font-semibold text-sm hover:bg-[#16ad6f] disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              <Award className="w-4 h-4" />
              <span>{generating ? 'Issuing...' : 'Generate Certificate'}</span>
            </button>
          </form>
        )}
      </section>

      {/* Rendered Certificate Preview */}
      {activeCert && (
        <div className="space-y-4">
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-[#10243A]">
              Issued Certificate Preview
            </h2>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleDownloadPng(activeCert)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0878E8] text-white text-sm font-semibold hover:bg-[#0663C2] whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Download PNG
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-[#10243A] text-sm font-medium hover:bg-slate-50 whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                Print / Save PDF
              </button>
            </div>
          </div>

          <div className="bg-white border-8 border-[#10243A] rounded-xl p-6 sm:p-12 shadow-sm">
            <div className="border-2 border-[#0878E8]/40 rounded-lg p-6 sm:p-12 text-center space-y-6">
              <div className="flex flex-col items-center gap-4">
                <BrandLogo />
                <img
                  src={SEAL_IMG}
                  alt="Learn Python School academic seal"
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 object-contain rounded-full"
                />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold tracking-widest text-[#0878E8] uppercase">
                  Certificate of Completion
                </div>
                <p className="text-sm text-slate-600">This certifies that</p>
                <div className="font-display text-3xl sm:text-5xl font-bold text-[#10243A] pt-1 pb-2 border-b-2 border-[#19C37D] inline-block px-8">
                  {activeCert.studentName}
                </div>
              </div>

              <div className="space-y-2 max-w-xl mx-auto">
                <p className="text-sm sm:text-base text-slate-700">
                  has successfully completed all 27 interactive lessons, coding exercises, and
                  assessments in
                </p>
                <div className="font-display text-lg sm:text-xl font-bold text-[#0878E8]">
                  {activeCert.courseName}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-200 max-w-lg mx-auto text-sm text-slate-600">
                <div>
                  <div className="text-xs text-slate-400">Completion Date</div>
                  <div className="font-semibold text-[#10243A]">{activeCert.completionDate}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Certificate ID</div>
                  <div className="font-mono font-semibold text-[#10243A]">
                    {activeCert.certificateId}
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-400 pt-2">
                Issued by Learn Python School as a self-paced curriculum completion certificate. Not
                an officially accredited academic qualification.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Previously Issued List */}
      {certificates.length > 1 && (
        <div className="no-print bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h3 className="font-display text-base font-bold text-[#10243A]">
            Previously Issued Certificates
          </h3>
          <div className="divide-y divide-slate-100">
            {certificates.map((c) => (
              <div key={c.certificateId} className="py-2.5 flex items-center justify-between gap-4">
                <div className="text-sm">
                  <span className="font-semibold text-[#10243A]">{c.studentName}</span>
                  <span className="text-slate-400 mx-2">·</span>
                  <span className="font-mono text-xs text-slate-600">{c.certificateId}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(c)}
                  className="text-xs font-semibold text-[#0878E8] hover:underline"
                >
                  Preview
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
