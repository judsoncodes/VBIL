import React from 'react';
import Layout from '../components/layout/Layout';
import B2BHeroSection from '../components/home/B2BHeroSection';
import TopSellingTicker from '../components/home/TopSellingTicker';
import ScrollableFoodShowcase from '../components/home/ScrollableFoodShowcase';
import CategoryGrid from '../components/home/CategoryGrid';
import HeritageTimeline from '../components/home/HeritageTimeline';
import ExportMapSection from '../components/home/ExportMapSection';
import BiscuitScrollRail from '../components/common/BiscuitScrollRail';
import TiltCard from '../components/common/TiltCard';
import FactoryShowcase from '../components/home/FactoryShowcase';
import HowBulkOrderingWorks from '../components/home/HowBulkOrderingWorks';
import LeadCTA from '../components/home/LeadCTA';
import B2BQuoteDrawer from '../components/home/B2BQuoteDrawer';
import ProductCard from '../components/common/ProductCard';
import SectionHeader from '../components/common/SectionHeader';
import VbilDivider from '../components/common/VbilDivider';
import { PRODUCTS_CATALOG } from '../data/products';
import { Link } from 'react-router-dom';
import RoseCTAButton from '../components/common/RoseCTAButton';

export default function Home() {
  const featuredProducts = ['marie-delite', 'osmania-cookie', 'wafer-roll-strawberry', 'biryani-papad']
    .map(id => PRODUCTS_CATALOG.find(product => product.id === id));

  return (
    <Layout
      title="ROSE Biscuits | Veeramani Biscuit Industries Pvt. Ltd. (Est. 1987) — B2B Wholesale Portal"
      description="Veeramani Biscuit Industries Pvt. Ltd. (brand: ROSE) - Premier South Indian B2B manufacturer & exporter of premium biscuits, cookies, rusks, wafers, papad, and snacks since 1987."
    >
      {/* 1. B2B High-Converting Hero Section */}
      <B2BHeroSection />

      {/* 2. Continuous Sliding Top-Selling Products Ribbon */}
      <TopSellingTicker />

      {/* 3. Product showcase and wholesale quote builder */}
      <ScrollableFoodShowcase />

      {/* 4. Asymmetrical Category Grid Navigator */}
      <CategoryGrid />

      {/* 5. Featured products */}
      <section className="py-14 bg-gold-100 relative border-y border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Featured ROSE Products"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <TiltCard key={product.id} max={5} className="h-full">
                <ProductCard product={product} />
              </TiltCard>
            ))}
          </div>

          <div className="text-center mt-8">
            <RoseCTAButton
              variant="primary"
              label="Browse the Complete Catalog"
              className="max-w-full !whitespace-normal"
              to="/products"
            />
          </div>
        </div>
      </section>

      {/* 5c. Factory proof */}
      <FactoryShowcase />

      {/* 5d. Ordering process */}
      <HowBulkOrderingWorks />

      {/* Single Signature Heritage Break before Timeline */}
      <div className="bg-rosePink-100 py-2">
        <VbilDivider size="md" className="!my-1 sm:!my-2" />
      </div>

      {/* 6. Heritage Timeline ("Since 1987") */}
      <HeritageTimeline />

      {/* 7. Global & Regional Footprint (Includes Unified Export Flags) */}
      <ExportMapSection />

      {/* 8. Enquiry form with direct contact options */}
      <LeadCTA />

      {/* Sticky B2B Bulk Order Quote Drawer Dock (Includes Folded 3-Step Process Guide) */}
      <B2BQuoteDrawer />

      {/* Slim scroll indicator with a random biscuit marker */}
      <BiscuitScrollRail />
    </Layout>
  );
}
