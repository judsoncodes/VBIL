import React from 'react';
import WorldDistributionMap from './WorldDistributionMap';
import SectionHeader from '../common/SectionHeader';

export default function ExportMapSection() {
  return (
    <section className="py-10 sm:py-12 bg-gradient-to-b from-cream-100 to-rosePink-100 text-espresso-950 relative overflow-hidden tactile-paper-grain border-t border-b border-espresso-950/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        
        {/* Streamlined Section Header */}
        <SectionHeader
          badge="Global Export Corridors"
          title="Indian FMCG Heritage &amp; Worldwide Distribution"
          subtitle="Baking 100+ tons daily in Hyderabad, serving 50,000+ retail stores &amp; exporting across 20+ countries worldwide."
          center={true}
          className="mb-8"
        />

        {/* Real TopoJSON World Distribution Map Component */}
        <WorldDistributionMap />

      </div>
    </section>
  );
}
