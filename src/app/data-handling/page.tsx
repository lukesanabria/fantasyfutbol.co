import type { Metadata } from 'next';
import LegalDocument from '@/components/legal/LegalDocument';

export const metadata: Metadata = {
  title: 'Data Handling — Fantasy Fútbol',
  description: 'Fantasy Fútbol does not track you across other apps or websites. What we collect and why, at a glance.',
};

export default function DataHandlingPage() {
  return <LegalDocument slug="data-handling" />;
}
