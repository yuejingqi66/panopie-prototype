const p=byId(new URLSearchParams(location.search).get("id"));
const root=$("#pdp-root");
document.addEventListener("DOMContentLoaded",()=>{
if(!p){
  setMeta("Piece not found — Panopie","This piece could not be found. Browse the shop for new and pre-owned clothing on Panopie.");
  root.innerHTML=`<div class="empty"><h1>We couldn't find that piece</h1><p>It may have sold or the link is wrong.</p><a class="btn" href="browse.html">Back to shop</a></div>`;return}
setMeta(p.name+" — Panopie",p.name+" from "+p.store+". "+p.desc);
const more=PRODUCTS.filter(x=>x.id!==p.id&&(x.style===p.style||x.store===p.store)).slice(0,4);
root.innerHTML=`<div class="page-head">${crumbsHTML('<a href="index.html">Home</a>',`<a href="browse.html?cat=${p.cat}">${p.cat}</a>`,p.name)}</div>
<div class="pdp"><div class="pic"><img src="images/${p.img}" alt="${p.name}" width="640" height="640"></div>
<div><p class="store">Sold by <a href="browse.html?q=${encodeURIComponent(p.store)}">${p.store}</a></p><h1>${p.name}</h1>
<p class="price">${money(p.price)} <span>· ${money(p.ship)} shipping</span></p>
<p class="desc">${p.desc}</p>
<fieldset class="sizes" aria-describedby="msg"><legend>Size</legend>${p.sizes.map((s,i)=>`<input type="radio" name="size" id="s${i}" value="${s}"${p.sizes.length===1?" checked":""}><label for="s${i}">${s}</label>`).join("")}</fieldset>
<div class="actions"><button class="btn" id="add">Add to bag</button><button class="fav" data-fav="${p.id}" aria-pressed="${favs.has(p.id)}" aria-label="Save ${p.name}">${heart}</button></div>
<p class="msg" id="msg" role="status"></p>
<dl class="facts"><div><dt>Condition</dt><dd>${p.cond}</dd></div><div><dt>Category</dt><dd>${p.cat}</dd></div><div><dt>Style</dt><dd><a href="browse.html?style=${p.style}">${STYLES[p.style]}</a></dd></div><div><dt>Shipping</dt><dd>${money(p.ship)} from ${p.store}</dd></div></dl></div></div>
<section class="section" aria-labelledby="more-h"><div class="section-head"><h2 id="more-h">You may also like</h2></div><div class="grid" id="more"></div></section>`;
wireFavs(root);renderCards($("#more"),more);
$("#add").onclick=()=>{
  const s=$("input[name=size]:checked"),m=$("#msg");
  m.classList.remove("err");
  if(!s){m.classList.add("err");m.textContent="Choose a size first.";$("input[name=size]").focus();return}
  const r=bag.add(p.id,s.value);
  if(r==="ok")m.innerHTML=`Added to your bag. <a href="bag.html">View bag (${bag.count()})</a>`;
  else if(r==="duplicate")m.innerHTML=`Already in your bag. <a href="bag.html">View bag</a>`;
  else{m.classList.add("err");m.textContent="We couldn't save your bag. Check that your browser allows site storage."}
};
});
