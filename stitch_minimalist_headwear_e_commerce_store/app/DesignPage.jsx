'use client';

import { useEffect, useState } from 'react';

const designs = {
  home: 'seninum_home',
  product: 'seninum_product_details',
  cart: 'seninum_cart',
  profile: 'seninum_profile_settings',
  wishlist: 'seninum_wishlist',
  'about-us': 'seninum_about',
  collections: 'seninum_collections',
  'all-type': 'seninum_all_type',
  faq: 'seninum_faq',
  contact: 'seninum_contact',
};

export default function DesignPage({ page }) {
  const [height, setHeight] = useState('100vh');
  const folder = designs[page] || designs.home;

  useEffect(() => {
    const receiveHeight = (event) => {
      if (event.data?.type === 'seninum-height' && Number.isFinite(event.data.height)) {
        setHeight(`${Math.max(720, event.data.height)}px`);
      }
    };
    window.addEventListener('message', receiveHeight);
    return () => window.removeEventListener('message', receiveHeight);
  }, []);

  return <iframe className="design-frame" title={`Seninum ${page} page`} src={`/designs/${folder}/code.html?active=${encodeURIComponent(page)}`} style={{ width: '100%', height, display: 'block', border: 0 }} />;
}
