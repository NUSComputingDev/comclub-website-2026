import React, { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { GoArrowUpRight } from 'react-icons/go';
import ProductArt from './ProductArt';
import ShopCard from './ShopCard';
import {
  Variant, chestFor, designs, formatPrice, relatedTo, rules, sizeChart, stockNote, stockUpdated, store, tint,
} from './merchData';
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
      <p className='product-label'>Sizes</p>
      <p className='product-note-help'>
        NUSync sells this shirt as one item per colour, so sizes go in a note at checkout.
      </p>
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
          <p>On NUSync, set <b>{variant.code}</b> to <b>{total}</b> and paste this note at checkout:</p>
          <div className='product-note-copy'>
            <code>{note}</code>
            <button type='button' onClick={copyNote}>{copied ? 'Copied' : 'Copy'}</button>
          </div>
        </div>
      )}
    </div>
  );
}

function SizeGuide({ onClose, dialogRef }: { onClose: () => void; dialogRef: React.RefObject<HTMLDialogElement> }) {
  return (
    <dialog ref={dialogRef} className='size-guide' onClose={onClose} aria-labelledby='size-guide-title'>
      <div className='size-guide-bar'>
        <span className='shop-dots' aria-hidden='true'><i /><i /><i /></span>
        <span id='size-guide-title'>size-guide.txt</span>
        <button type='button' onClick={() => dialogRef.current?.close()} aria-label='Close size guide'>×</button>
      </div>
      <div className='size-guide-body'>
        {sizeChart.fits.map(({ fit, rows }) => (
          <table key={fit}>
            <caption>{fit} fit, in {sizeChart.unit}</caption>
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
    </dialog>
  );
}

// Keyed by product so moving to a related product starts with fresh colour, size and quantity.
function Product() {
  const { designId } = useParams();
  return <ProductPage key={designId} designId={designId} />;
}

function ProductPage({ designId }: { designId?: string }) {
  const design = designs.find((candidate) => candidate.id === designId);
  const [variantIndex, setVariantIndex] = useState(() => {
    const index = design?.variants.findIndex((variant) => !variant.soldOut) ?? 0;
    return Math.max(0, index);
  });
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const guide = useRef<HTMLDialogElement>(null);

  if (!design) return <NotFound />;

  const variant = design.variants[variantIndex];
  const chosen = variant.sizes.find((entry) => entry.size === size);
  const buyable = store.open && variant.inStore && !variant.soldOut;
  const hasSwatches = design.variants.some((option) => option.swatch);
  const usesNote = Boolean(design.sizeNote);
  const total = variant.price === null ? null : variant.price * quantity;
  const category = design.category;

  const pickVariant = (index: number) => {
    setVariantIndex(index);
    setSize('');
  };

  const art = (option: Variant, label: string) => (design.image
    ? <img src={design.image} alt={label} />
    : <ProductArt kind={category} colours={option.swatch ? [option.swatch] : undefined} label={label} />);

  return (
    <div className='shop product'>
      <nav className='product-path' aria-label='Breadcrumb'>
        <Link to='/merch'>./merch</Link>
        <span aria-hidden='true'>/</span>
        <span>{category}</span>
        <span aria-hidden='true'>/</span>
        <span aria-current='page'>{design.id}</span>
      </nav>

      <div className='product-layout'>
        <div className='product-gallery'>
          <div className='product-frame'>
            <div className='product-frame-bar' aria-hidden='true'>
              <span className='shop-dots'><i /><i /><i /></span>
              <span>{design.id}-{variant.label.toLowerCase().replace(/\s+/g, '-')}.png</span>
            </div>
            <div className='product-frame-art' style={{ background: tint(variant.swatch) }}>
              {art(variant, `${design.name}, ${variant.label}`)}
            </div>
          </div>
          {design.variants.length > 1 && (
            <div className='product-thumbs' role='group' aria-label='Colours'>
              {design.variants.map((option, index) => (
                <button
                  key={option.label}
                  type='button'
                  aria-pressed={index === variantIndex}
                  aria-label={option.label}
                  style={{ background: tint(option.swatch) }}
                  onClick={() => pickVariant(index)}
                >
                  {art(option, option.label)}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className='product-info'>
          <h1>{design.name}</h1>
          <p className='product-price'>{formatPrice(variant.price)}</p>
          {design.description && <p className='product-description'>{design.description}</p>}

          <div className='product-block'>
            <p className='product-label'>
              {hasSwatches ? 'Colour' : 'Option'} <b>{variant.label}</b>
            </p>
            {hasSwatches ? (
              <div className='product-swatches' role='group' aria-label='Colour'>
                {design.variants.map((option, index) => (
                  <button
                    key={option.label}
                    type='button'
                    aria-pressed={index === variantIndex}
                    aria-label={option.soldOut ? `${option.label}, sold out` : option.label}
                    title={option.label}
                    className={option.soldOut ? 'is-out' : ''}
                    style={{ background: option.swatch }}
                    onClick={() => pickVariant(index)}
                  />
                ))}
              </div>
            ) : (
              <div className='product-options' role='group' aria-label='Option'>
                {design.variants.map((option, index) => (
                  <button
                    key={option.label}
                    type='button'
                    aria-pressed={index === variantIndex}
                    className={option.soldOut ? 'is-out' : ''}
                    onClick={() => pickVariant(index)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {variant.sizes.length > 0 && (
            <div className='product-block'>
              <div className='product-label-row'>
                <p className='product-label'>Size {size && <b>{size}</b>}</p>
                <button type='button' className='product-guide' onClick={() => guide.current?.showModal()}>
                  Size guide
                </button>
              </div>
              <div className='product-sizes' role='group' aria-label='Size'>
                {variant.sizes.map((entry) => {
                  const note = stockNote(entry);
                  const chest = chestFor(design, entry.size);
                  return (
                    <button
                      key={entry.size}
                      type='button'
                      aria-pressed={entry.size === size}
                      disabled={entry.soldOut}
                      aria-label={note ? `${entry.size}, ${note.toLowerCase()}` : entry.size}
                      onClick={() => setSize(entry.size)}
                    >
                      <span>{entry.size}</span>
                      {chest && <small>{chest}</small>}
                    </button>
                  );
                })}
              </div>
              <p className='product-stock'>
                {chosen
                  ? stockNote(chosen)
                  : design.fit && `Chest width shown under each size (${design.fit.toLowerCase()} fit).`}
              </p>
            </div>
          )}

          {variant.sizes.length === 0 && stockNote(variant) && <p className='product-stock'>{stockNote(variant)}</p>}

          {usesNote && buyable && <SizeNoteBuilder key={variant.code} variant={variant} sizes={design.sizeNote!} />}

          <div className='product-buy-row'>
            {!usesNote && buyable && (
              <div className='product-qty' role='group' aria-label='Quantity'>
                <button type='button' onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label='One less'>
                  −
                </button>
                <output aria-live='polite'>{quantity}</output>
                <button type='button' onClick={() => setQuantity((q) => Math.min(9, q + 1))} aria-label='One more'>
                  +
                </button>
              </div>
            )}
            {buyable ? (
              <a className='product-buy' href={variant.orderUrl} target='_blank' rel='noreferrer'>
                Buy on NUSync{!usesNote && total !== null && ` · ${formatPrice(total)}`}
                <GoArrowUpRight aria-hidden='true' />
              </a>
            ) : (
              <span className='product-buy product-buy--off'>
                {!store.open ? 'Store closed' : variant.soldOut ? 'Sold out' : 'Not in the store right now'}
              </span>
            )}
          </div>
          {buyable && (
            <p className='product-hint'>
              Opens our NUSync store showing just this {variant.swatch ? 'colour' : 'item'}.
              {variant.sizes.length > 0 && (size
                ? ` Set ${quantity} on the ${size} row and check out.`
                : ' Set the quantity for your size and check out.')}
              {' '}You pay there with your NUS login.
            </p>
          )}

          <div className='product-details'>
            <details>
              <summary>Collection and exchanges</summary>
              <ul>{rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
            </details>
            <details>
              <summary>How ordering works</summary>
              <ol>
                <li>Pick a colour and size here.</li>
                <li>Buy on NUSync opens our store filtered to this product. Set the quantity and check out.</li>
                <li>Pay on NUSync with your NUS login. This site never sees your details.</li>
              </ol>
            </details>
          </div>
          <p className='shop-footnote'>Stock last updated {stockUpdated}.</p>
        </div>
      </div>

      <div className='product-related'>
        <h2>You might also like</h2>
        <ul className='shop-grid'>
          {relatedTo(design).map((other) => <li key={other.id}><ShopCard design={other} /></li>)}
        </ul>
      </div>

      <SizeGuide dialogRef={guide} onClose={() => undefined} />
    </div>
  );
}

export default Product;
