import type { Metadata } from 'next';
import LegalDocument from '@/components/legal/LegalDocument';

export const metadata: Metadata = {
  title: 'Privacy Policy — Fantasy Fútbol',
  description: 'What Fantasy Fútbol collects, how we use it, who processes it, and how to delete your account.',
};

export default function PrivacyPage() {
  return <LegalDocument slug="privacy" />;
}
