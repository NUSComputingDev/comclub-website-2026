import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductArt from './ProductArt';
import { categories, designs, formatPrice, store, stockUpdated } from './merchData';
import './index.css';

const FILTERS = [{ id: 'all', label: 'All' }, ...categories];

function Merch() {
  const [filter, setFilter] = useState('all');
  const shown = designs.filter((design) => filter === 'all' || design.category === filter);

  return (
    <div className='shop'>
      <header className='shop-head'>
        <div>
          <h1>Merch</h1>
          <p>{store.tagline}</p>
        </div>
        <p className={`shop-status${store.open ? ' shop-status--open' : ''}`}>
          {store.open ? 'Store open · order through NUSync' : 'Store closed for now'}
        </p>
      </header>

      <div className='shop-filters' role='group' aria-label='Filter products'>
        {FILTERS.map(({ id, label }) => {
          const count = designs.filter((design) => id === 'all' || design.category === id).length;
          return (
            <button key={id} type='button' aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
              <span>{count}</span>
            </button>
          );
        })}
      </div>

      <ul className='shop-grid'>
        {shown.map((design) => {
          const first = design.variants[0];
          const colours = design.variants.filter((variant) => variant.swatch);
          return (
            <li key={design.id}>
              <Link to={`/merch/${design.id}`} className='shop-card'>
                <div className='shop-card-art'>
                  {design.image
                    ? <img src={design.image} alt={design.name} />
                    : <ProductArt kind={design.category} colour={first.swatch} label={design.name} />}
                  {design.soldOut && <span className='shop-badge'>Sold out</span>}
                </div>
                <div className='shop-card-body'>
                  <h2>{design.name}</h2>
                  <p className='shop-card-price'>{formatPrice(design.price)}</p>
                  {colours.length > 0 ? (
                    <ul className='shop-swatches' aria-label={`${design.variants.length} colours`}>
                      {colours.map((variant) => (
                        <li key={variant.label} style={{ background: variant.swatch }} title={variant.label} />
                      ))}
                    </ul>
                  ) : (
                    <p className='shop-card-options'>{design.variants.length} options</p>
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <p className='shop-footnote'>
        Stock as of {stockUpdated}. NUSync has the final say on what&#39;s left.
      </p>
    </div>
  );
}

export default Merch;
