import React from 'react';
import Layout from '../components/layout/Layout';
import LeaderProfile from '../components/leadership/LeaderProfile';
import { COMPANY_DETAILS, HERITAGE_MILESTONES } from '../data/company';

export default function Leadership() {
  const { chairman, md } = COMPANY_DETAILS.leadership;
  const milestones = HERITAGE_MILESTONES
    .filter((m) => ['2009', 'Present Era'].includes(m.era))
    .map((m) => ({ era: m.era, title: m.title }));

  return (
    <Layout
      title="Leadership | Managing Director P.J.E. Rajiah | ROSE Biscuits (VBIL)"
      description="Managing Director P.J.E. Rajiah leads Veeramani Biscuit Industries Pvt. Ltd. (brand: ROSE), driving quality baking, facility automation, and international exports."
    >
      <LeaderProfile
        crumb="Executive Leadership"
        eyebrow="Executive Leadership"
        name={md.name}
        role="Managing Director, Veeramani Biscuit Industries Pvt. Ltd."
        image={md.image || '/MD.jpg'}
        facts={[
          { label: 'Managing Director since', value: md.mdSince },
          { label: 'With the company', value: md.experience.replace(' with Company', '').replace(' Years', ' years') },
          { label: 'Joined as', value: 'Production Manager' },
        ]}
        bio={[
          "P.J.E. Rajiah joined Veeramani Biscuit Industries as Production Manager, working closely alongside founder Sri D.S. Jabamany to build the company's manufacturing capability from the ground up.",
          'Serving as Managing Director since 2009, he has guided the expansion of our Turkayamjal plant near Hyderabad, overseeing modern continuous band ovens and strict food safety controls, and bringing the ROSE brand to households across South India and over 20 export nations.',
        ]}
        milestonesTitle="Leadership milestones"
        milestones={milestones}
        primaryCta={{ label: 'Contact management', to: '/contact' }}
        secondaryCta={{ label: 'Bulk B2B quote', to: '/order-request' }}
        next={{
          to: '/chairman',
          label: 'Founder & Chairman',
          name: chairman.name,
          role: chairman.title,
          image: chairman.image || '/Chairmain.jpg',
        }}
      />
    </Layout>
  );
}
