import { format, parseISO } from 'date-fns';
import merch from './merch.json';
import stock from './stock.json';
import { asset } from '../../lib/asset';

/*
 * How merch works with NUSync
 * ---------------------------
 * Ordering and payment happen in the club's NUSync store. This site is the shop window: it shows each design
 * properly (photos, colours, sizes in order, what's sold out) and its "Buy on NUSync" button opens the store
 * already filtered to that exact product, using NUSync's search_word link parameter.
 *
 * Two files feed the shop:
 *   merch.json  written by hand: which NUSync products make up each design and colour, photos, descriptions,
 *               the size chart and store rules. A variant's `product` must match the NUSync product name
 *               exactly (without the size in brackets).
 *   stock.json  a snapshot of the NUSync store taken with scripts/merch-snapshot.js: every product row with
 *               its price, whether it's sold out and, from the seller view, how many are left.
 */

export const LOW_STOCK = 3;

// NUSync uses both XXL and 2XL; they sort together.
const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', 'XXL|2XL', '3XL', '4XL', '5XL', '6XL', '7XL'];
const sizeRank = (size: string) => SIZE_ORDER.findIndex((entry) => entry.split('|').includes(size));
const isSize = (label: string) => sizeRank(label) !== -1;

interface StockRow {
  /** NUSync's product id (the store row's cart_item_<id>). */
  id: string;
  name: string;
  price: number;
  soldOut: boolean;
  available?: number;
}

export interface SizeStock {
  id: string;
  size: string;
  soldOut: boolean;
  available?: number;
}

export interface Variant {
  label: string;
  swatch?: string;
  code?: string;
  product: string;
  price: number | null;
  /** Empty for products without sizes (socks, CoolSpot shirts). */
  sizes: SizeStock[];
  /** For products without sizes. */
  available?: number;
  /** NUSync product id, for products without sizes. */
  id?: string;
  soldOut: boolean;
  /** False when the product isn't in the latest snapshot, e.g. it was renamed on NUSync. */
  inStore: boolean;
  orderUrl: string;
}

export interface Design {
  id: string;
  name: string;
  category: string;
  /** Which size-chart fit applies ('Regular' / 'Oversized'), when known. */
  fit?: string;
  description: string;
  image: string;
  sizeNote?: string[];
  variants: Variant[];
  price: number | null;
  soldOut: boolean;
}

export interface SizeChart {
  unit: string;
  note: string;
  columns: string[];
  fits: { fit: string; rows: (string | number)[][] }[];
}

const rows: StockRow[] = stock.products;

const orderUrl = (search: string) => `${merch.store.url}&search_word=${encodeURIComponent(search)}`;

/*
 * NUSync's store page is a GET form that submits to /store_cart_entry with one ticket_<id>=<quantity> per row.
 * Building that link ourselves opens NUSync's checkout with the items and quantities already filled in.
 * student_id is left empty, the same as the real form; NUSync uses the login instead.
 */
export function checkoutUrl(lines: { id: string; quantity: number }[]): string {
  const storeId = new URL(merch.store.url).searchParams.get('store_id') ?? '';
  const params = new URLSearchParams({ store_id: storeId, student_id: '' });
  lines
    .filter(({ quantity }) => quantity > 0)
    .forEach(({ id, quantity }) => params.append(`ticket_${id}`, String(quantity)));
  params.append('form_select_all', '0');
  return `${new URL(merch.store.url).origin}/store_cart_entry?${params}`;
}

function buildVariant(variant: (typeof merch.designs)[number]['variants'][number]): Variant {
  const exact = rows.find((row) => row.name === variant.product);
  const prefix = `${variant.product} (`;
  const sized = rows
    .map((row) => ({ row, size: row.name.startsWith(prefix) ? row.name.slice(prefix.length, -1) : '' }))
    .filter(({ size }) => isSize(size))
    .sort((a, b) => sizeRank(a.size) - sizeRank(b.size));

  const matched = exact ? [exact] : sized.map(({ row }) => row);
  const sizes = sized.map(({ row, size }) => ({ id: row.id, size, soldOut: row.soldOut, available: row.available }));
  const prices = matched.map((row) => row.price);

  return {
    label: variant.label,
    swatch: 'swatch' in variant ? variant.swatch : undefined,
    code: 'code' in variant ? variant.code : undefined,
    product: variant.product,
    price: prices.length ? Math.min(...prices) : null,
    sizes: exact ? [] : sizes,
    available: exact?.available,
    id: exact?.id,
    soldOut: matched.length > 0 && matched.every((row) => row.soldOut),
    inStore: matched.length > 0,
    orderUrl: orderUrl(('code' in variant && variant.code) || variant.product),
  };
}

export const designs: Design[] = merch.designs.map((design) => {
  const variants = design.variants.map(buildVariant);
  const prices = variants.map((variant) => variant.price).filter((price): price is number => price !== null);
  return {
    id: design.id,
    name: design.name,
    category: design.category,
    fit: 'fit' in design ? design.fit : undefined,
    description: design.description,
    image: design.image ? asset(design.image) : '',
    sizeNote: 'sizeNote' in design ? design.sizeNote : undefined,
    variants,
    price: prices.length ? Math.min(...prices) : null,
    soldOut: variants.every((variant) => variant.soldOut || !variant.inStore),
  };
});

export const store = merch.store;
export const categories = merch.categories;
export const rules = merch.rules;
export const sizeChart: SizeChart = merch.sizeChart;

export const stockUpdated = format(parseISO(stock.updatedAt), 'd MMM yyyy, h:mm a');

export const formatPrice = (price: number | null) => {
  if (price === null) return 'Price TBC';
  return `$${price % 1 ? price.toFixed(2) : price}`;
};

/** One line about the store, for the homepage teaser. */
export function storeSummary(): string {
  if (!store.open) return 'The store is closed right now. Check back for the next drop.';
  const prices = designs.map((design) => design.price).filter((price): price is number => price !== null);
  return `${designs.length} designs, from ${formatPrice(Math.min(...prices))}. Order through NUSync.`;
}

/** Chest width for a size in the design's fit, e.g. '38.5"', or '' when the chart doesn't cover it. */
export function chestFor(design: Design, size: string): string {
  const fit = sizeChart.fits.find((entry) => entry.fit === design.fit);
  const chest = sizeChart.columns.indexOf('Chest') + 1;
  const row = fit?.rows.find(([label]) => label === (size === 'XXL' ? '2XL' : size));
  return row && chest ? `${row[chest]}"` : '';
}

/** A pale background in the product's colour, so a product reads as its colour before photos arrive. */
export function tint(hex = '#dfe4ec'): string {
  const value = parseInt(hex.slice(1), 16);
  const channels = [value >> 16, (value >> 8) & 255, value & 255];
  // Black, white and greys would tint to a dull grey, so they get the site's soft blue instead.
  if (Math.max(...channels) - Math.min(...channels) < 24) return '#e7edf6';
  const mixed = channels.map((channel) => Math.round(channel + (255 - channel) * 0.82));
  return `rgb(${mixed.join(', ')})`;
}

/** Up to `count` other designs, same category first. */
export function relatedTo(design: Design, count = 3): Design[] {
  const others = designs.filter((other) => other.id !== design.id);
  const same = others.filter((other) => other.category === design.category);
  return [...same, ...others.filter((other) => other.category !== design.category)].slice(0, count);
}

/** "Only 2 left", "Sold out", or nothing when there's plenty. */
export function stockNote(item: { soldOut: boolean; available?: number }): string {
  if (item.soldOut || item.available === 0) return 'Sold out';
  if (item.available !== undefined && item.available <= LOW_STOCK) return `Only ${item.available} left`;
  return '';
}
