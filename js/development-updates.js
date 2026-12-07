(() => {
"use strict";
const list=document.getElementById("update-list"), filter=document.getElementById("update-category"), status=document.getElementById("update-status");
const labels={game:"Game Development",software:"Software Development",announcement:"Announcement",changelog:"Changelog"};
let updates=[];
function render(){
 const selected=filter.value;
 list.replaceChildren();
 const visible=updates.filter(u=>selected==="all"||u.category===selected);
 status.textContent=visible.length?visible.length+" update(s)":"No published updates in this category.";
 for(const u of visible){
  const article=document.createElement("article");article.className="community-feature";article.id="update-"+u.id;
  const meta=document.createElement("p");meta.className="community-status";meta.textContent=u.date+" · "+labels[u.category];
  const title=document.createElement("h3");title.textContent=u.title;
  const summary=document.createElement("p");summary.textContent=u.summary;
  const details=document.createElement("details");const toggle=document.createElement("summary");toggle.textContent="Read full update";details.append(toggle);
  for(const line of u.content.split(/\n\s*\n/)){const p=document.createElement("p");p.textContent=line;details.append(p);}
  const link=document.createElement("a");link.className="button";link.href="#"+article.id;link.textContent="Permanent link";
  article.append(meta,title,summary,details,link);list.append(article);
 }
}
function followHash(){
 const id=location.hash.slice(1);if(!id.startsWith("update-"))return;
 const match=updates.find(u=>"update-"+u.id===id);if(!match)return;
 if(filter.value!=="all"&&filter.value!==match.category){filter.value="all";render();}
 const article=document.getElementById(id);if(article){article.querySelector("details").open=true;article.scrollIntoView({block:"start"});}
}
filter.addEventListener("change",render);
window.addEventListener("hashchange",followHash);
fetch("data/development-updates.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Unavailable");return r.json();}).then(data=>{
 if(data.schemaVersion!==1||!Array.isArray(data.updates))throw Error("Invalid data");
 const ids=new Set();
 for(const u of data.updates){if(!u||typeof u.id!=="string"||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(u.id)||ids.has(u.id)||!Object.hasOwn(labels,u.category)||typeof u.date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(u.date)||!["title","summary","content"].every(k=>typeof u[k]==="string"&&u[k].trim()))throw Error("Invalid update");ids.add(u.id);}
 updates=data.updates.sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id));render();followHash();
}).catch(()=>{status.textContent="Development updates are temporarily unavailable. Please try again later.";});
})();