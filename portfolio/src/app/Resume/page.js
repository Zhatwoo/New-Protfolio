'use client';

import { Download, FileText, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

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
    <main className="bg-[#0a0a0a] text-[#eaeaea] min-h-screen">
      <section className="bg-[#0a0a0a] border-b border-white/10 mb-16 sm:mb-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-24 sm:py-32">
          <div className="flex flex-col items-center gap-12">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-8 sm:gap-12 text-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-block px-5 py-2 border-2 border-white bg-white text-black font-black text-xs uppercase tracking-widest mb-8"
              >
                Professional Resume
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-5xl sm:text-6xl font-black text-white leading-[0.85] tracking-tighter uppercase mb-8"
              >
                Curriculum Vitae
              </motion.h1>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-white text-black font-black text-sm uppercase tracking-widest border-2 border-black hover:bg-[#b0b0b0] transition-colors duration-300"
                >
                  <Download className="w-5 h-5" />
                  Download PDF
                </button>
                <a
                  href={encodeURI(RESUME_PDF)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-10 py-5 border-2 border-white text-white font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-colors duration-300"
                >
                  <ExternalLink className="w-5 h-5" />
                  Open in New Tab
                </a>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-lg text-[#a0a0a0] leading-relaxed max-w-2xl text-center"
            >
              View my complete professional background, experience, and qualifications.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="border-2 border-white/10 bg-white/5 rounded-none overflow-hidden p-6 sm:p-8">
            <div className="relative bg-white/5">
              <div
                className="w-full bg-[#0a0a0a]"
                style={{
                  height: 'calc(100vh - 300px)',
                  minHeight: '900px',
                  maxHeight: '1200px',
                }}
              >
                <iframe
                  src={`${encodeURI(RESUME_PDF)}#toolbar=1&navpanes=1&scrollbar=1`}
                  className="w-full h-full border-0"
                  title="Neo Dela Torre Resume PDF"
                  style={{ minHeight: '900px' }}
                  allow="fullscreen"
                >
                  <div className="p-12 text-center">
                    <div className="max-w-md mx-auto">
                      <FileText className="w-16 h-16 text-white/40 mx-auto mb-4" />
                      <p className="text-lg text-white/60 mb-2 font-bold">
                        Unable to display PDF
                      </p>
                      <p className="text-[#a0a0a0] mb-6">
                        Your browser may not support embedded PDFs. Please download the file to view it.
                      </p>
                      <button
                        onClick={handleDownload}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-black border-2 border-black hover:bg-[#b0b0b0] transition-colors duration-300"
                      >
                        <Download className="w-5 h-5" />
                        Download Resume PDF
                      </button>
                    </div>
                  </div>
                </iframe>
              </div>
            </div>

            <div className="mt-20 pt-20 border-t border-white/10">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
                <div>
                  <p className="text-sm text-[#a0a0a0] mb-1">Need a copy for your records?</p>
                  <p className="text-xs text-white/40">Download the PDF version for offline viewing or printing</p>
                </div>
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-black border-2 border-black hover:bg-[#b0b0b0] transition-colors duration-300 whitespace-nowrap"
                >
                  <Download className="w-5 h-5" />
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @media print {
          body {
            background: white;
          }
          .print\\:hidden {
            display: none;
          }
          iframe {
            height: 100vh !important;
            min-height: 100vh !important;
          }
        }
      `}</style>
    </main>
  );
}
