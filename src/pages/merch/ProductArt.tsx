import React from 'react';

/*
 * Stand-in product pictures until real photos arrive: a tee or a sock drawn in the variant's colour, or several
 * colours fanned out for a card or the drop banner. Swap for a photo by setting `image` on the design in merch.json.
 */

const NEUTRAL = '#dfe4ec';

const isLight = (hex: string) => {
  const value = parseInt(hex.slice(1), 16);
  const [r, g, b] = [value >> 16, (value >> 8) & 255, value & 255];
  return r * 0.299 + g * 0.587 + b * 0.114 > 170;
};

// One tee in a 200 x 200 box.
function Tee({ colour }: { colour: string }) {
  const line = isLight(colour) ? 'rgba(51, 51, 51, 0.55)' : 'rgba(255, 255, 255, 0.22)';
  const shade = isLight(colour) ? 'rgba(54, 84, 134, 0.07)' : 'rgba(0, 0, 0, 0.18)';
  return (
    <g>
      <path
        d='M70 34 L40 47 L15 84 L42 98 L55 79 L55 176 Q100 183 145 176 L145 79 L158 98 L185 84 L160 47 L130 34
           Q124 53 100 53 Q76 53 70 34 Z'
        fill={colour}
        stroke={isLight(colour) ? '#333333' : 'rgba(0, 0, 0, 0.45)'}
        strokeWidth='2.5'
        strokeLinejoin='round'
      />
      <path d='M55 95 Q66 132 58 175 L55 176 Z M145 95 Q134 132 142 175 L145 176 Z' fill={shade} />
      <path d='M70 34 Q76 53 100 53 Q124 53 130 34' fill='none' stroke={line} strokeWidth='5' />
      <path d='M55 79 L47 64 M145 79 L153 64' stroke={line} strokeWidth='1.5' strokeDasharray='3 3' />
      <path d='M58 168 Q100 174 142 168' fill='none' stroke={line} strokeWidth='1.5' strokeDasharray='3 3' />
    </g>
  );
}

// One sock in a 200 x 200 box.
function Sock({ colour }: { colour: string }) {
  const shade = isLight(colour) ? 'rgba(54, 84, 134, 0.12)' : 'rgba(0, 0, 0, 0.22)';
  return (
    <g>
      <path
        d='M78 22 h46 v88 l26 26 c15 15 15 38 0 50 s-36 11 -49 -2 l-31 -31 c-7 -7 -11 -15 -11 -25 V22 z'
        fill={colour}
        stroke={isLight(colour) ? '#333333' : 'rgba(0, 0, 0, 0.45)'}
        strokeWidth='2.5'
        strokeLinejoin='round'
      />
      <rect x='79.5' y='23.5' width='43' height='22' fill={shade} />
      <path d='M101 186 c-10 -10 -12 -24 -4 -34 l22 -8 c10 8 14 24 6 36 z' fill={shade} />
    </g>
  );
}

interface ProductArtProps {
  kind: string;
  /** One colour for a single item, several to fan them out. */
  colours?: string[];
  label: string;
}

function ProductArt({ kind, colours = [NEUTRAL], label }: ProductArtProps) {
  const Shape = kind === 'socks' ? Sock : Tee;
  const shown = (colours.length ? colours : [NEUTRAL]).slice(0, 4);

  if (shown.length === 1) {
    return (
      <svg className='product-art' viewBox='0 0 200 200' role='img' aria-label={`${label} (photo coming soon)`}>
        <Shape colour={shown[0]} />
      </svg>
    );
  }

  // Fan: the first colour in front, the rest stepping back to the sides.
  const spread = 70;
  const placed = shown.map((colour, index) => {
    const side = index % 2 === 1 ? -1 : 1;
    const step = Math.ceil(index / 2);
    const scale = 1 - step * 0.12;
    return { colour, x: 60 + side * step * spread + 100 * (1 - scale), y: step * 10 + 10, scale, step,
      rotate: side * step * 7 };
  });

  // Back ones first, so the front colour is drawn on top.
  return (
    <svg className='product-art' viewBox='0 0 320 220' role='img' aria-label={`${label} (photo coming soon)`}>
      {placed.sort((a, b) => b.step - a.step).map(({ colour, x, y, scale, rotate }) => (
        <g key={`${colour}-${x}`} transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate} 100 100)`}>
          <Shape colour={colour} />
        </g>
      ))}
    </svg>
  );
}

export default ProductArt;
