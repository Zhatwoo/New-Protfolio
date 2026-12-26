'use client';

import { Download, ExternalLink, FileText } from 'lucide-react';
import PageHeader from '../Components/PageHeader';
import Reveal from '../Components/Reveal';

const RESUME_PDF = '/Neo_Dela_Torre_Resume.pdf';
const RESUME_DOWNLOAD_NAME = 'Neo Dela Torre - Software Developer Resume.pdf';

export default function Resume() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = RESUME_PDF;
    link.download = RESUME_DOWNLOAD_NAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen bg-bg text-ink">
      <PageHeader
        index="04"
        label="Résumé"
        title="Curriculum"
        serif="vitae"
        description="The one-page version: experience, education, and the stack I work with day to day. View it below or grab a PDF copy."
        meta={[
          { label: 'Role', value: 'Software Developer' },
          { label: 'Location', value: 'Bulacan, PH · Remote' },
          { label: 'Format', value: 'PDF' },
        ]}
      />

      <section className="py-14 sm:py-20">
        <div className="wrap max-w-5xl">
          <Reveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3 text-soft">
              <FileText className="w-5 h-5 text-accent" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                Neo_Dela_Torre_Resume.pdf
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={handleDownload} className="btn btn-primary">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
              <a
                href={encodeURI(RESUME_PDF)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <ExternalLink className="w-4 h-4" />
                Open in new tab
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border border-line bg-surface overflow-hidden">
              <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                <span className="w-2.5 h-2.5 rounded-full bg-line-strong" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-line-strong" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-accent" aria-hidden="true" />
                <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted truncate">
                  résumé — preview
                </span>
              </div>

              <div className="relative bg-bg">
                <iframe
                  src={`${encodeURI(RESUME_PDF)}#toolbar=1&navpanes=1&scrollbar=1&view=FitH`}
                  className="w-full border-0 h-[78vh] min-h-[620px]"
                  title="Neo Dela Torre Resume PDF"
                />
                <noscript>
                  <div className="p-12 text-center">
                    <div className="max-w-md mx-auto">
                      <FileText className="w-12 h-12 text-muted mx-auto mb-4" />
                      <p className="text-base text-ink mb-2">Unable to display PDF</p>
                      <p className="text-sm text-muted mb-6">
                        Your browser may not support embedded PDFs. Download the file to view it.
                      </p>
                      <button type="button" onClick={handleDownload} className="btn btn-primary">
                        <Download className="w-4 h-4" />
                        Download Resume PDF
                      </button>
                    </div>
                  </div>
                </noscript>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-muted">
            <p>Prefer a copy for your records? Grab the PDF — it prints cleanly too.</p>
            <button type="button" onClick={handleDownload} className="link-quiet text-sm cursor-pointer">
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
