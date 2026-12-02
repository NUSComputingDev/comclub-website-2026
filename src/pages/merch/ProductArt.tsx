import React from 'react';

/**
 * Stand-in product picture until real photos arrive: a flat tee or sock silhouette in the variant's colour.
 * Swap for the photo by setting `image` on the design in merch.json.
 */
function ProductArt({ kind, colour = '#d7dde6', label }: { kind: string; colour?: string; label: string }) {
  const light = /^#f|^#e|^#d/i.test(colour);
  const stroke = light ? '#9aa3b0' : 'rgba(255,255,255,0.18)';

  return (
    <svg className='product-art' viewBox='0 0 200 200' role='img' aria-label={`${label} (photo coming soon)`}>
      {kind === 'socks' ? (
        <path
          d='M78 30h44v78l22 22c14 14 14 36 0 48s-34 10-46-2l-30-30c-6-6-10-14-10-23V30z'
          fill={colour}
          stroke={stroke}
          strokeWidth='2'
          strokeLinejoin='round'
        />
      ) : (
        <path
          d='M72 32l-34 18-20 34 26 14 12-18v88h88V80l12 18 26-14-20-34-34-18c-4 12-16 20-28 20s-24-8-28-20z'
          fill={colour}
          stroke={stroke}
          strokeWidth='2'
          strokeLinejoin='round'
        />
      )}
    </svg>
  );
}

export default ProductArt;
