import React from 'react';
import './index.css';
import EventsPreview from './EventsPreview';
import Gallery from './Gallery';
import HomeFeedback from './HomeFeedback';
import HomeHero from './HomeHero';
import HomeMerch from './HomeMerch';
import NusPosts from './NusPosts';
import { MERCH_ENABLED } from '../../lib/features';

function Home() {
  return (
    <div className='home'>
      <HomeHero />

      <EventsPreview />

      <Gallery />

      <NusPosts
        title='From NUS Computing'
        description='News and research stories from around the School of Computing.'
        tabs={[
          { type: 'news', label: 'News' },
          { type: 'features', label: 'Features' },
        ]}
      />

      {MERCH_ENABLED && <HomeMerch />}

      <HomeFeedback />
    </div>
  );
}

export default Home;
