import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Pricing as PricingSection } from '@/components/Pricing';

export default function Pricing() {
  return (
    <div className="bg-brand-dark min-h-screen">
      <PageHeader title="Membership" subtitle="Join The Club" />
      <PricingSection />
    </div>
  );
}