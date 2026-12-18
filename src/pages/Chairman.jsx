import React from 'react';
import Layout from '../components/layout/Layout';
import LeaderProfile from '../components/leadership/LeaderProfile';
import { COMPANY_DETAILS, HERITAGE_MILESTONES } from '../data/company';

export default function Chairman() {
  const { chairman, md } = COMPANY_DETAILS.leadership;
  const milestones = HERITAGE_MILESTONES
    .filter((m) => ['1987', 'Early 1990s', 'Present Era'].includes(m.era))
    .map((m) => ({ era: m.era, title: m.title }));

  return (
    <Layout
      title="Founder & Chairman Sri D.S. Jabamany | ROSE Biscuits (VBIL)"
      description="Profile of Sri D.S. Jabamany (1944–2021), Founder & Chairman of Veeramani Biscuit Industries Pvt. Ltd. (ROSE)."
    >
      <LeaderProfile
        crumb="Founder & Chairman"
        eyebrow="Founder & Chairman"
        name={chairman.name}
        role="Founder & Chairman, Veeramani Biscuit Industries Pvt. Ltd."
        image={chairman.image || '/Chairmain.jpg'}
        facts={[
          { label: 'Founded', value: String(COMPANY_DETAILS.foundedYear) },
          { label: 'Born', value: 'Oyangudi, Tamil Nadu' },
          { label: 'Brand', value: 'ROSE' },
        ]}
        bio={[
          "Starting his journey as a hard-working street vendor and hand-packer, Sri D.S. Jabamany built Veeramani Biscuit Industries Pvt. Ltd. from the ground up into one of South India's most respected FMCG biscuit manufacturers.",
          'In 1987, driven by a vision to provide wholesome, delicious and affordable tea-time biscuits to everyday families, he established our manufacturing facility in Turkayamjal near Hyderabad, growing the ROSE brand across 6 Southern states and 20+ export countries.',
        ]}
        quote={{
          text: 'Quality is not an accident; it is the result of continuous hard work, honesty, and care for the families who eat our biscuits.',
          by: 'Sri D.S. Jabamany, Founder',
        }}
        milestonesTitle="The founder's journey"
        milestones={milestones}
        primaryCta={{ label: 'Company story', to: '/about' }}
        secondaryCta={{ label: 'Contact us', to: '/contact' }}
        next={{
          to: '/leadership',
          label: 'Executive leadership',
          name: md.name,
          role: md.title,
          image: md.image || '/MD.jpg',
        }}
      />
    </Layout>
  );
}
