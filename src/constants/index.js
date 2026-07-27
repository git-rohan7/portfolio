import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

export const PROFILE = {
  name: 'Rohit Jha',
  initials: 'RJ',
  roles: [
    'Robotics & AI Undergraduate',
    'AI Developer',
    'Machine Learning Enthusiast',
    'Software Developer',
    'IoT & Computer Vision Enthusiast',
  ],
  location: 'Kolkata, India',
  email: 'rachitjha2017@gmail.com',
  tagline:
    'I build intelligent systems that sense, decide, and act in the real world — where machine learning meets embedded hardware.',
};

export const NAV_LINKS = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Education', href: '/#education' },
  { label: 'Certifications', href: '/#certifications' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/#contact' },
];

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/rohitjha2017', icon: FiGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rohit-jha-b49398361/', icon: FiLinkedin },
  { label: 'LeetCode', href: 'https://leetcode.com/rohitjhaa', icon: SiLeetcode },
  { label: 'Email', href: 'mailto:rachitjha2017@gmail.com', icon: FiMail },
];

// EmailJS credentials — replace with your own service, template & public key.
// See https://www.emailjs.com/docs/
export const EMAILJS_CONFIG = {
  serviceId: 'YOUR_EMAILJS_SERVICE_ID',
  templateId: 'YOUR_EMAILJS_TEMPLATE_ID',
  publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
};

export const RESUME_FILE_PATH = '/resume.pdf';
