// Listing records are independent of canonical product identity.
export const MARKET='Cindrix Market';
export function buildListings(products, extra=[]){
 const direct=products.map(p=>({id:'direct:'+p.id,sku:p.id,store:p.retailer,seller:p.retailer,fulfillment:p.retailer,price_cents:p.price_cents,stock:p.stock_default??null}));
 const bySku=new Map(products.map(p=>[p.id,p]));const ids=new Set();const keys=new Set();
 return Object.freeze([...direct,...extra].map(l=>{const key=JSON.stringify([l.sku,l.store,l.seller]);if(!bySku.has(l.sku)||!l.id||!l.store||!l.seller||!l.fulfillment||!Number.isSafeInteger(l.price_cents)||l.price_cents<0||ids.has(l.id)||keys.has(key))throw Error('Invalid listing '+l.id);ids.add(l.id);keys.add(key);return Object.freeze({...l})}));
}
export function listingView(products,listings){const bySku=new Map(products.map(p=>[p.id,p]));return listings.map(l=>Object.freeze({...bySku.get(l.sku),listing_id:l.id,retailer:l.store,seller:l.seller,fulfillment:l.fulfillment,price_cents:l.price_cents,stock_default:l.stock}));}
export const marketplaceOffers=Object.freeze([]); // Populate only from approved cross-listing inventory.
