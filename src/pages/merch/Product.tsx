import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { GoArrowUpRight, GoChevronLeft } from 'react-icons/go';
import ProductArt from './ProductArt';
import { Variant, designs, formatPrice, rules, sizeChart, stockNote, stockUpdated, store } from './merchData';
import NotFound from '../notfound';
import './index.css';

// CoolSpot shirts are one NUSync row per colour; the size goes in a checkout note like "T-CRB: M (1), T-CRB: XL (2),".
function SizeNoteBuilder({ variant, sizes }: { variant: Variant; sizes: string[] }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);
  const picked = sizes.filter((size) => counts[size] > 0);
  const total = picked.reduce((sum, size) => sum + counts[size], 0);
  const note = picked.length ? `${picked.map((size) => `${variant.code}: ${size} (${counts[size]})`).join(', ')},` : '';

  const change = (size: string, by: number) => {
    setCopied(false);
    setCounts((current) => ({ ...current, [size]: Math.max(0, Math.min(9, (current[size] || 0) + by)) }));
  };

  const copyNote = async () => {
    try {
      await navigator.clipboard.writeText(note);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className='product-note'>
      <h3>Pick your sizes</h3>
      <p>NUSync sells this shirt as one item per colour, so your sizes go in a note at checkout. Build it here.</p>
      <ul className='product-note-sizes'>
        {sizes.map((size) => (
          <li key={size}>
            <span>{size}</span>
            <button type='button' onClick={() => change(size, -1)} aria-label={`One less ${size}`}>−</button>
            <output aria-live='polite'>{counts[size] || 0}</output>
            <button type='button' onClick={() => change(size, 1)} aria-label={`One more ${size}`}>+</button>
          </li>
        ))}
      </ul>
      {note && (
        <div className='product-note-result'>
          <p>
            On NUSync, set the quantity of <b>{variant.code}</b> to <b>{total}</b>, then paste this into the note at
            checkout:
          </p>
          <div className='product-note-copy'>
            <code>{note}</code>
            <button type='button' onClick={copyNote}>{copied ? 'Copied' : 'Copy'}</button>
          </div>
        </div>
      )}
    </div>
  );
}

function SizeChartTable() {
  return (
    <div className='product-chart'>
      {sizeChart.fits.map(({ fit, rows }) => (
        <table key={fit}>
          <caption>{fit} fit ({sizeChart.unit})</caption>
          <thead>
            <tr>
              <th>Size</th>
              {sizeChart.columns.map((column) => <th key={column}>{column}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(([size, ...values]) => (
              <tr key={size}>
                <th scope='row'>{size}</th>
                {values.map((value, index) => <td key={sizeChart.columns[index]}>{value}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
      <p>{sizeChart.note}</p>
    </div>
  );
}

function Product() {
  const { designId } = useParams();
  const design = designs.find((candidate) => candidate.id === designId);
  const [variantIndex, setVariantIndex] = useState(() => {
    const index = design?.variants.findIndex((variant) => !variant.soldOut) ?? 0;
    return Math.max(0, index);
  });
  const [size, setSize] = useState('');

  if (!design) return <NotFound />;

  const variant = design.variants[variantIndex];
  const chosen = variant.sizes.find((entry) => entry.size === size);
  const buyable = store.open && variant.inStore && !variant.soldOut;
  const isTee = design.category === 'tees';

  const pickVariant = (index: number) => {
    setVariantIndex(index);
    setSize('');
  };

  return (
    <div className='shop product'>
      <Link to='/merch' className='product-back'>
        <GoChevronLeft aria-hidden='true' />
        All merch
      </Link>

      <div className='product-layout'>
        <div className='product-art-frame'>
          {design.image
            ? <img src={design.image} alt={`${design.name}, ${variant.label}`} />
            : <ProductArt kind={design.category} colour={variant.swatch} label={`${design.name}, ${variant.label}`} />}
        </div>

        <div className='product-info'>
          <h1>{design.name}</h1>
          <p className='product-price'>{formatPrice(variant.price)}</p>
          {design.description && <p className='product-description'>{design.description}</p>}

          <fieldset className='product-options'>
            <legend>
              {design.variants.some((option) => option.swatch) ? 'Colour' : 'Option'}: <b>{variant.label}</b>
            </legend>
            <div className='product-variants'>
              {design.variants.map((option, index) => (
                <button
                  key={option.label}
                  type='button'
                  aria-pressed={index === variantIndex}
                  className={option.soldOut ? 'is-out' : ''}
                  onClick={() => pickVariant(index)}
                >
                  {option.swatch && <span className='product-swatch' style={{ background: option.swatch }} />}
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          {variant.sizes.length > 0 && (
            <fieldset className='product-options'>
              <legend>Size{size && <>: <b>{size}</b></>}</legend>
              <div className='product-sizes'>
                {variant.sizes.map((entry) => (
                  <button
                    key={entry.size}
                    type='button'
                    aria-pressed={entry.size === size}
                    disabled={entry.soldOut}
                    title={stockNote(entry) || undefined}
                    aria-label={stockNote(entry) ? `${entry.size}, ${stockNote(entry).toLowerCase()}` : entry.size}
                    onClick={() => setSize(entry.size)}
                  >
                    {entry.size}
                  </button>
                ))}
              </div>
              <p className='product-stock'>
                {chosen
                  ? stockNote(chosen)
                  : variant.sizes.some((entry) => entry.soldOut) && 'Crossed-out sizes are sold out.'}
              </p>
            </fieldset>
          )}

          {variant.sizes.length === 0 && <p className='product-stock'>{stockNote(variant)}</p>}

          {design.sizeNote && buyable && (
            <SizeNoteBuilder key={variant.code} variant={variant} sizes={design.sizeNote} />
          )}

          {buyable ? (
            <a className='product-buy' href={variant.orderUrl} target='_blank' rel='noreferrer'>
              Buy on NUSync
              <GoArrowUpRight aria-hidden='true' />
            </a>
          ) : (
            <span className='product-buy product-buy--off'>
              {!store.open ? 'Store closed' : variant.soldOut ? 'Sold out' : 'Not in the store right now'}
            </span>
          )}
          {buyable && (
            <p className='product-hint'>
              Opens our NUSync store showing just this {variant.swatch ? 'colour' : 'item'}.
              {variant.sizes.length > 0 && (size
                ? ` Set the quantity on the ${size} row and check out.`
                : ' Set the quantity for your size and check out.')}
              {' '}Log in with your NUS account to pay.
            </p>
          )}

          <div className='product-details'>
            {isTee && (
              <details>
                <summary>Size chart</summary>
                <SizeChartTable />
              </details>
            )}
            <details>
              <summary>Collection and exchanges</summary>
              <ul>
                {rules.map((rule) => <li key={rule}>{rule}</li>)}
              </ul>
            </details>
            <details>
              <summary>How ordering works</summary>
              <ol>
                <li>Pick a design and colour here and check your size.</li>
                <li>Buy on NUSync opens our store filtered to that product. Set the quantity and check out.</li>
                <li>Pay on NUSync with your NUS account. This site never sees your details.</li>
              </ol>
            </details>
          </div>

          <p className='shop-footnote'>Stock last updated {stockUpdated}.</p>
        </div>
      </div>
    </div>
  );
}

export default Product;
