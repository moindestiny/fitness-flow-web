import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Classes as ClassesSection } from '@/components/Classes';

export default function Classes() {
  return (
    <div className="bg-brand-dark min-h-screen">
      <PageHeader title="Classes" subtitle="Train Hard" />
      <ClassesSection />
    </div>
  );
}