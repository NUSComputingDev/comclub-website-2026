import React from 'react';
import { Link } from 'react-router-dom';
import ProductArt from './ProductArt';
import { Design, formatPrice, tint } from './merchData';

// A product as a little window: title bar with the file name, the product on its own colour, then name and price.
function ShopCard({ design }: { design: Design }) {
  const colours = [...new Set(design.variants.map((variant) => variant.swatch).filter(Boolean) as string[])];
  const first = design.variants[0];

  return (
    <Link to={`/merch/${design.id}`} className='shop-card'>
      <span className='shop-card-bar' aria-hidden='true'>
        <span className='shop-dots'><i /><i /><i /></span>
        <span className='shop-card-file'>{design.id}.png</span>
      </span>
      <span className='shop-card-art' style={{ background: tint(first.swatch) }}>
        {design.image
          ? <img src={design.image} alt={design.name} />
          : <ProductArt kind={design.category} colours={colours.length ? colours : undefined} label={design.name} />}
        {design.soldOut && <span className='shop-badge'>Sold out</span>}
      </span>
      <span className='shop-card-body'>
        <span className='shop-card-title'>
          <span className='shop-card-name'>{design.name}</span>
          <span className='shop-card-price'>{formatPrice(design.price)}</span>
        </span>
        {design.description && <span className='shop-card-desc'>{design.description}</span>}
        {colours.length > 0 ? (
          <span className='shop-swatches' aria-label={`${design.variants.length} colours`}>
            {design.variants.filter((variant) => variant.swatch).map((variant) => (
              <i key={variant.label} style={{ background: variant.swatch }} title={variant.label} />
            ))}
          </span>
        ) : (
          <span className='shop-card-options'>{design.variants.length} options</span>
        )}
      </span>
    </Link>
  );
}

export default ShopCard;
