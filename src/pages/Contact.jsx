import { motion } from 'framer-motion';
import ContactSection from '../components/Contact';

export default function ContactPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="pt-24"
    >
      <ContactSection />
    </motion.main>
  );
}
