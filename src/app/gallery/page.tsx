import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Gallery as GallerySection } from '@/components/Gallery';

export default function Gallery() {
  return (
    <div className="bg-brand-dark min-h-screen">
      <PageHeader title="Gallery" subtitle="Our World" />
      {/* Enable filters for the full gallery page */}
      <GallerySection showTitle={false} enableFilters={true} />
    </div>
  );
}