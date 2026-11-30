import type { Metadata } from 'next';
import LegalDocument from '@/components/legal/LegalDocument';

export const metadata: Metadata = {
  title: 'Terms & Conditions — Fantasy Fútbol',
  description: 'The terms that govern your use of the Fantasy Fútbol app and website.',
};

export default function TermsPage() {
  return <LegalDocument slug="terms" />;
}
