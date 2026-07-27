import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';

export default function NotFound() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center"
    >
      <p className="font-display text-7xl text-ink-faint">404</p>
      <h1 className="text-2xl font-medium text-ink">This page doesn&apos;t exist</h1>
      <p className="max-w-sm text-ink-muted">
        The page you&apos;re looking for may have been moved or never existed.
      </p>
      <Link to="/" className="btn-primary mt-2">
        <FiArrowLeft size={16} /> Back to home
      </Link>
    </motion.main>
  );
}
