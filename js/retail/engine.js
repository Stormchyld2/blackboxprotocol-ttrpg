import p0 from './data/cindrix-market.js';
import p1 from './data/ironfield-supply.js';
import p2 from './data/sentinel-supply-co.js';
import p3 from './data/blackgate-armory.js';
import p4 from './data/circuitpoint.js';
import p5 from './data/harvest-homestead.js';
import p6 from './data/ridgeline-outfitters.js';
import manifest from './data/manifest.js';
import {buildListings,listingView,marketplaceOffers} from './listings.js';
export {manifest};
const products = Object.freeze([...p0,...p1,...p2,...p3,...p4,...p5,...p6].map(Object.freeze));
export const listings=buildListings(products,marketplaceOffers);
const offers=listingView(products,listings);
export const getOffers=sku=>listings.filter(l=>l.sku===sku);
const byId = new Map(products.map(p=>[p.id,p]));
export const retailers = Object.freeze(Object.keys(manifest.counts).sort());
export const getProduct = id => byId.get(id) ?? null;
export const formatPrice = cents => Number.isSafeInteger(cents) ? new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100) : 'Price unavailable';
export const departmentOf = p => p.department || p.category || 'General merchandise';
export function departments(retailer){return [...new Set(offers.filter(p=>!retailer||p.retailer===retailer).map(departmentOf))].sort();}
export function search({retailer='',query='',department='',manufacturer='',seller='',minCents=0,maxCents=Infinity,sort='name',page=1,pageSize=24}={}){
 const terms=String(query).toLowerCase().trim().split(/\s+/).filter(Boolean);
 const matches=offers.filter(p=>(!retailer||p.retailer===retailer)&&(!department||departmentOf(p)===department)&&(!manufacturer||p.manufacturer===manufacturer)&&(!seller||p.seller===seller)&&p.price_cents>=minCents&&p.price_cents<=maxCents&&terms.every(t=>[p.id,p.name,p.manufacturer,p.model,p.description,p.seller,departmentOf(p)].join(' ').toLowerCase().includes(t)));
 const name=(a,b)=>a.name.localeCompare(b.name)||a.id.localeCompare(b.id);
 matches.sort(sort==='price-asc'?(a,b)=>a.price_cents-b.price_cents||name(a,b):sort==='price-desc'?(a,b)=>b.price_cents-a.price_cents||name(a,b):name);
 pageSize=Math.min(100,Math.max(1,Math.trunc(Number(pageSize))||24));const pages=Math.ceil(matches.length/pageSize);page=Math.min(Math.max(1,pages),Math.max(1,Math.trunc(Number(page))||1));
 return {total:matches.length,pages,page,pageSize,items:matches.slice((page-1)*pageSize,page*pageSize)};
}
export function validate(){const errors=[];if(byId.size!==products.length)errors.push('Duplicate IDs');for(const p of products){if(!p.id||!p.name||!retailers.includes(p.retailer)||!Number.isSafeInteger(p.price_cents)||p.price_cents<0)errors.push('Invalid product '+p.id);if(p.price_range_cents&&p.price_cents!==Math.round((p.price_range_cents.low+p.price_range_cents.high)/2))errors.push('Invalid midpoint '+p.id);}for(const r of retailers)if(products.filter(p=>p.retailer===r).length!==manifest.counts[r])errors.push('Count mismatch '+r);return {ok:!errors.length,count:products.length,errors};}
