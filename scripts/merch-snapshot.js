/* global copy */
/*
 * Merch stock snapshot: copies the NUSync store's products into the shape of src/pages/merch/stock.json.
 *
 * Our site can't read NUSync by itself (it needs an NUS login and has no public data feed), so a committee
 * member takes a snapshot whenever stock changes:
 *
 *   1. Open the store on NUSync: https://nusync.nus.edu.sg/store?store_id=217
 *      Use "View as Seller" if you can; the snapshot then also records how many of each size are left.
 *   2. Scroll to the bottom of the product list so all products have loaded.
 *   3. Open the browser console (Cmd+Option+J in Chrome), paste this whole file, press Enter.
 *   4. The snapshot is now on your clipboard. Replace the contents of src/pages/merch/stock.json with it and
 *      commit (or send it to whoever maintains the site).
 *
 * It only reads the page. It doesn't change quantities, stock or anything else on NUSync.
 */
(() => {
  const rows = [...document.querySelectorAll('li.list-group-item')].filter((li) => /SGD/.test(li.innerText));
  const products = rows.map((li) => {
    // Each row is <li id="cart_item_<id>">; the id is what the checkout link uses (ticket_<id>=quantity).
    const id = li.id.replace(/\D/g, '');
    const name = (li.querySelector('h2')?.innerText || '').trim().replace(/\s+/g, ' ');
    const price = Number((li.innerText.match(/SGD\s*([\d.]+)/) || [])[1]);
    const soldOut = /sold out/i.test(li.innerText);
    // Only the seller view shows stock counts ("103 Available").
    const available = li.innerText.match(/(\d+)\s*\n?\s*Available/);
    return available ? { id, name, price, soldOut, available: Number(available[1]) } : { id, name, price, soldOut };
  });

  const params = new URLSearchParams(location.search);
  const snapshot = {
    store: `${location.origin}/store?store_id=${params.get('store_id')}`,
    updatedAt: new Date().toISOString(),
    products,
  };
  const json = `${JSON.stringify(snapshot, null, 2)}\n`;

  // copy() exists in the Chrome/Edge/Firefox console; fall back to printing it.
  if (typeof copy === 'function') {
    copy(json);
    console.log(`Copied a snapshot of ${products.length} products to the clipboard.`);
  } else {
    console.log(json);
  }
  return `${products.length} products`;
})();
