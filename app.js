/* Panopie prototype: shared data, header/footer, bag and favourites. */
const PRODUCTS = [
  {id:"night-shift-hoodie",name:"Night Shift Hoodie",store:"Demo Label North",price:72,ship:9,cond:"New",cat:"Hoodies",style:"street",img:"p-hoodie.jpg",sizes:["S","M","L","XL"],desc:"A heavyweight black hoodie with a roomy cut and a deep front pocket."},
  {id:"washed-straight-jean",name:"Washed Straight Jean",store:"Demo Label Corner",price:96,ship:9,cond:"Pre-owned · Good",cat:"Jeans",style:"vintage",img:"p-jeans.jpg",sizes:["28","30","32","34"],desc:"Mid-wash denim with soft fading at the thigh and a clean straight leg."},
  {id:"court-sneaker",name:"Court Sneaker",store:"Demo Label Harbor",price:88,ship:12,cond:"Pre-owned · Very good",cat:"Shoes",style:"minimal",img:"p-sneaker.jpg",sizes:["8","9","10","11"],desc:"A plain white leather sneaker with a low profile and a thick rubber sole."},
  {id:"varsity-jacket",name:"Varsity Jacket",store:"Demo Label North",price:184,ship:12,cond:"New",cat:"Jackets",style:"statement",img:"p-varsity.jpg",sizes:["S","M","L"],desc:"Navy wool-blend body with cream striped trim and snap buttons."},
  {id:"field-cargo-pant",name:"Field Cargo Pant",store:"Demo Label Harbor",price:110,ship:9,cond:"Pre-owned · Good",cat:"Pants",style:"workwear",img:"p-cargo.jpg",sizes:["28","30","32","34"],desc:"Olive cotton twill with big thigh pockets and a relaxed straight leg."},
  {id:"silver-trail-trainer",name:"Silver Trail Trainer",store:"Demo Label Corner",price:132,ship:12,cond:"New",cat:"Shoes",style:"statement",img:"p-trainer.jpg",sizes:["8","9","10","11"],desc:"A chunky metallic running shoe with a grippy lugged outsole."},
  {id:"leather-shoulder-bag",name:"Leather Shoulder Bag",store:"Demo Label Corner",price:142,ship:9,cond:"Pre-owned · Very good",cat:"Bags",style:"vintage",img:"cat-bags.jpg",sizes:["One size"],desc:"Brown leather with a curved shape, gold hardware and a short strap."},
  {id:"camel-wool-coat",name:"Camel Wool Coat",store:"Demo Label North",price:210,ship:15,cond:"Pre-owned · Good",cat:"Jackets",style:"minimal",img:"cat-jackets.jpg",sizes:["S","M","L"],desc:"A long, single-breasted coat in warm camel wool with a sharp collar."},
  {id:"cable-knit-sweater",name:"Cable Knit Sweater",store:"Demo Label Harbor",price:84,ship:9,cond:"New",cat:"Knitwear",style:"minimal",img:"cat-knitwear.jpg",sizes:["S","M","L"],desc:"A thick cream sweater with a bold cable pattern and a round neck."},
  {id:"satin-slip-dress",name:"Satin Slip Dress",store:"Demo Label Corner",price:120,ship:9,cond:"Pre-owned · Very good",cat:"Dresses",style:"evening",img:"cat-dresses.jpg",sizes:["XS","S","M","L"],desc:"A bias-cut slip dress in deep green satin with thin straps."}
];
const STYLES = {minimal:"Minimal & essentials",vintage:"Vintage",workwear:"Workwear",street:"Street",statement:"Statement pieces",evening:"Evening & formal"};
const NAV = [["index.html","Home"],["browse.html","Shop"],["styles.html","Styles"]];
const SECTION = {"product.html":"browse.html"};
const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const money = n=>"US$"+n.toFixed(0);
const byId = id=>PRODUCTS.find(p=>p.id===id);
const store = {
  get(k){
    try{
      const v=JSON.parse(localStorage.getItem("panopie-"+k));
      if(!Array.isArray(v))return[];
      if(k==="favs")return v.filter(id=>typeof id==="string"&&byId(id));
      return v.filter(i=>i&&typeof i.id==="string"&&byId(i.id)&&byId(i.id).sizes.includes(i.size)&&Number.isInteger(i.qty)&&i.qty>0);
    }catch(e){return[]}
  },
  set(k,v){try{localStorage.setItem("panopie-"+k,JSON.stringify(v));return true}catch(e){return false}}
};
const bag = {
  items:()=>store.get("bag"),
  add(id,size){
    const b=this.items(),l=b.find(i=>i.id===id&&i.size===size),p=byId(id);
    if(l&&p.cond!=="New")return "duplicate";
    l?l.qty++:b.push({id,size,qty:1});
    if(!store.set("bag",b))return "failed";
    renderBagCount();return "ok";
  },
  setQty(id,size,q){let b=this.items();b.forEach(i=>{if(i.id===id&&i.size===size)i.qty=q});store.set("bag",b.filter(i=>i.qty>0));renderBagCount()},
  clear(){store.set("bag",[]);renderBagCount()},
  count(){return this.items().reduce((n,i)=>n+i.qty,0)}
};
const favs = {
  has:id=>store.get("favs").includes(id),
  count:()=>store.get("favs").length,
  toggle(id){const f=store.get("favs");store.set("favs",f.includes(id)?f.filter(x=>x!==id):[...f,id]);renderBagCount()}
};
function renderBagCount(){const el=$("#bag-count");if(el)el.textContent=bag.count();const f=$("#saved-count");if(f)f.textContent=favs.count()}
function layout(){
  const page=document.body.dataset.page, section=SECTION[page]||page, saved=new URLSearchParams(location.search).has("saved");
  $("#site-header").innerHTML=`<a class="skip" href="#main">Skip to content</a>
  <div class="topbar">Reviewed stores · One bag</div>
  <div class="wrap"><a class="logo" href="index.html" aria-label="Panopie home">Panopie</a>
  <nav class="nav" id="nav" aria-label="Main">${NAV.map(([h,t])=>`<a href="${h}"${section===h&&!saved?' aria-current="page"':""}>${t}</a>`).join("")}</nav>
  <form class="search" role="search" action="browse.html"><input id="q" name="q" aria-label="Search" type="search" placeholder="Search the shop"><button>Search</button></form>
  <div class="hdr-tools"><a class="pill" href="browse.html?saved=1"${saved?' aria-current="page"':""}>Saved <span id="saved-count">0</span></a><a class="pill" href="bag.html"${page==="bag.html"?' aria-current="page"':""}>Bag <span id="bag-count">0</span></a>
  <button class="pill menu-btn" aria-expanded="false" aria-controls="nav">Menu</button></div></div>`;
  $("#site-footer").innerHTML=`<footer class="footer"><div class="wrap"><a class="logo" href="index.html">Panopie</a>
  <nav aria-label="Footer">${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}<a href="bag.html">Bag</a></nav>
  </div></footer>`;
  const mb=$(".menu-btn");const setMenu=o=>{$("#nav").classList.toggle("open",o);mb.setAttribute("aria-expanded",o)};
  mb.onclick=()=>setMenu(!$("#nav").classList.contains("open"));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#nav").classList.contains("open")){setMenu(false);mb.focus()}});
  const q=new URLSearchParams(location.search).get("q");if(q&&$("#q"))$("#q").value=q;
  renderBagCount();
}
const heart=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;
function cardHTML(p){
  const on=favs.has(p.id);
  return `<article class="card"><a class="thumb" href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true"><img src="images/${p.img}" alt="" width="640" height="640" loading="lazy"></a>
  ${p.cond!=="New"?`<span class="badge">${p.cond.split(" · ")[0]}</span>`:""}
  <button class="fav" data-fav="${p.id}" aria-pressed="${on}" aria-label="Save ${p.name}">${heart}</button>
  <p class="store">${p.store}</p><a class="name" href="product.html?id=${p.id}">${p.name}</a>
  <p class="price">${money(p.price)} <span>· ${money(p.ship)} shipping</span></p></article>`;
}
function wireFavs(root=document){
  $$("[data-fav]",root).forEach(b=>b.onclick=()=>{favs.toggle(b.dataset.fav);document.dispatchEvent(new CustomEvent("favschange"));$$(`[data-fav="${b.dataset.fav}"]`).forEach(x=>x.setAttribute("aria-pressed",favs.has(b.dataset.fav)))});
}
function renderCards(el,list){el.innerHTML=list.map(cardHTML).join("");wireFavs(el)}
document.addEventListener("DOMContentLoaded",layout);

/* Shared helpers for the page scripts. */
function crumbsHTML(...parts){return `<nav class="crumbs" aria-label="Breadcrumb">${parts.map((p,i)=>i===parts.length-1?`<span aria-current="page">${p}</span>`:p+" / ").join("")}</nav>`}
function tileHTML(href,img,label,tall){return `<a class="tile${tall?" tall":""}" href="${href}"><div class="pic"><img src="images/${img}" alt="" width="800" height="800" loading="lazy"></div><b>${label}</b></a>`}
function setMeta(title,desc){document.title=title;if(desc)document.querySelector("meta[name=description]").content=desc}
