import React, { useState } from 'react';
import ProductArt from './ProductArt';
import ShopCard from './ShopCard';
import { categories, designs, formatPrice, store, stockUpdated } from './merchData';
import './index.css';

const FILTERS = [{ id: 'all', label: 'all' }, ...categories.map(({ id }) => ({ id, label: id }))];

type DesignItem = (typeof designs)[number];

const SORTS: Record<string, { label: string; compare: (a: DesignItem, b: DesignItem) => number }> = {
  featured: { label: 'Featured', compare: () => 0 },
  low: { label: 'Price: low to high', compare: (a, b) => (a.price ?? 0) - (b.price ?? 0) },
  high: { label: 'Price: high to low', compare: (a, b) => (b.price ?? 0) - (a.price ?? 0) },
};

// Every distinct tee colour in the drop, for the banner.
const DROP_COLOURS = [...new Set(designs
  .filter((design) => design.category === 'tees')
  .flatMap((design) => design.variants.map((variant) => variant.swatch))
  .filter(Boolean) as string[])];

function Merch() {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('featured');
  const shown = designs
    .filter((design) => filter === 'all' || design.category === filter)
    .sort(SORTS[sort].compare);
  const prices = designs.map((design) => design.price).filter((price): price is number => price !== null);

  const scrollToGrid = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById('shop-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className='shop'>
      <div className='shop-drop'>
        <div className='shop-drop-bar' aria-hidden='true'>
          <span className='shop-dots'><i /><i /><i /></span>
          <span>~/merch</span>
        </div>
        <div className='shop-drop-body'>
          <div className='shop-drop-copy'>
            <h1>Computing Club Merch</h1>
            <p>{store.tagline}</p>
            <p className='shop-drop-meta'>
              {designs.length} designs · from {formatPrice(Math.min(...prices))} · buy on NUSync
            </p>
            <a href='#shop-grid' className='shop-drop-cta' onClick={scrollToGrid}>Shop the drop</a>
          </div>
          <div className='shop-drop-art'>
            <ProductArt kind='tees' colours={DROP_COLOURS.slice(0, 4)} label='The tees in this drop' />
          </div>
        </div>
      </div>

      {!store.open && (
        <p className='shop-closed'>The store is closed right now. Check back for the next drop.</p>
      )}

      <div className='shop-toolbar' id='shop-grid'>
        <div className='shop-path' role='group' aria-label='Filter products'>
          <span aria-hidden='true'>./merch/</span>
          {FILTERS.map(({ id, label }) => (
            <button key={id} type='button' aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
        <label className='shop-sort'>
          <span>Sort</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            {Object.entries(SORTS).map(([id, { label }]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
      </div>

      <ul className='shop-grid'>
        {shown.map((design) => (
          <li key={design.id}><ShopCard design={design} /></li>
        ))}
      </ul>

      <p className='shop-footnote'>Stock last updated {stockUpdated}.</p>
    </div>
  );
}

export default Merch;
