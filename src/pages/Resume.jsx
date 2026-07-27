import { motion } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';
import { RESUME_FILE_PATH } from '../constants';
import SectionTitle from '../components/SectionTitle';

export default function Resume() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="pt-32"
    >
      <div className="section pt-0">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <SectionTitle eyebrow="Resume" title="My Resume" />
          <a href={RESUME_FILE_PATH} download className="btn-primary">
            <FiDownload size={16} /> Download PDF
          </a>
        </div>

        <div className="card overflow-hidden p-2">
          <object
            data={RESUME_FILE_PATH}
            type="application/pdf"
            width="100%"
            height="900"
            className="rounded-xl"
          >
            <div className="flex h-[500px] flex-col items-center justify-center gap-4 p-8 text-center">
              <p className="text-ink-muted">
                Your browser can&apos;t preview PDFs inline. Drop your resume at{' '}
                <code className="chip">public/resume.pdf</code> and it will appear here — or use
                the download button above.
              </p>
            </div>
          </object>
        </div>
      </div>
    </motion.main>
  );
}
