const root=$("#bag-root"),status=$("#bag-status");
const sizeLabel=s=>s==="One size"?s:"Size "+s;
document.addEventListener("DOMContentLoaded",()=>{$("#crumbs").innerHTML=crumbsHTML('<a href="index.html">Home</a>',"Bag");draw()});
function lineHTML(i){
  const k=`${i.id}|${i.size}`,one=i.p.cond!=="New";
  return `<div class="line"><img src="images/${i.p.img}" alt="" width="84" height="104"><div><a href="product.html?id=${i.id}">${i.p.name}</a><p class="meta">${sizeLabel(i.size)} · ${i.p.cond}</p>
  <div class="qty"><button data-k="m|${k}" data-d="-1" ${i.qty<2?"disabled":""} aria-label="Decrease quantity of ${i.p.name}">−</button><span class="n">${i.qty}</span><button data-k="p|${k}" data-d="1" ${one?"disabled":""} aria-label="Increase quantity of ${i.p.name}">+</button><button class="rm" data-k="r|${k}" data-d="-99" aria-label="Remove ${i.p.name}">Remove</button></div></div><strong>${money(i.p.price*i.qty)}</strong></div>`;
}
function field(id,label,type,auto){return `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" autocomplete="${auto}" aria-describedby="${id}-e"><p class="e" id="${id}-e"></p></div>`}
function draw(focusKey){
  const items=bag.items().map(i=>({...i,p:byId(i.id)}));
  if(!items.length){root.innerHTML=`<div class="empty"><h2>Your bag is empty</h2><p>Pieces you add will appear here, grouped by store.</p><a class="btn" href="browse.html">Start shopping</a></div>`;return}
  const groups={};items.forEach(i=>(groups[i.p.store]??=[]).push(i));
  let sub=0,ship=0;
  const html=Object.entries(groups).map(([s,l])=>{const sh=Math.max(...l.map(i=>i.p.ship));ship+=sh;
    return `<section class="store-group" aria-label="${s}"><h2><span>${s}</span><span>Shipping ${money(sh)}</span></h2>${l.map(i=>{sub+=i.p.price*i.qty;return lineHTML(i)}).join("")}</section>`}).join("");
  root.innerHTML=`<div class="bag-layout"><div>${html}</div><aside class="summary" aria-label="Order summary"><h2>Summary</h2>
  <dl><div><dt>Pieces</dt><dd>${money(sub)}</dd></div><div><dt>Shipping</dt><dd>${money(ship)}</dd></div><div class="total"><dt>Total</dt><dd>${money(sub+ship)}</dd></div></dl>
  <form id="co" novalidate><p class="form-title">Delivery details</p>${field("email","Email","email","email")}${field("name","Full name","text","name")}${field("address","Street address","text","street-address")}${field("city","City","text","address-level2")}${field("zip","Postal code","text","postal-code")}
  <button class="btn" type="submit">Place order · ${money(sub+ship)}</button></form><a class="link" href="browse.html">Continue shopping</a></aside></div>`;
  $$("button[data-d]",root).forEach(b=>b.onclick=()=>{
    const [,id,size]=b.dataset.k.split("|"),it=bag.items().find(i=>i.id===id&&i.size===size);
    const q=Math.max(0,it.qty+ +b.dataset.d);bag.setQty(id,size,q);
    const name=byId(id).name;status.textContent=q?`${name}: quantity ${q}`:`${name} removed from your bag`;
    draw(q?b.dataset.k:null);
  });
  $("#co").onsubmit=submit;
  if(focusKey){const f=$(`[data-k="${focusKey}"]:not(:disabled)`)||$(`[data-k$="${focusKey.slice(1)}"]:not(:disabled)`);if(f){f.focus();return}}
  if(focusKey===null){$("#bag-title").focus()}
}
function submit(e){
  e.preventDefault();
  const v=id=>$("#"+id).value.trim();
  const rules={email:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")),"Enter an email like name@example.com."],name:[v("name").length>1,"Enter your full name."],address:[v("address").length>4,"Enter your street address."],city:[v("city").length>1,"Enter your city."],zip:[v("zip").length>2,"Enter your postal code."]};
  let first=null;
  for(const [id,[ok,msg]] of Object.entries(rules)){
    $("#"+id).setAttribute("aria-invalid",!ok);$("#"+id+"-e").textContent=ok?"":msg;
    if(!ok&&!first)first=$("#"+id);
  }
  if(first){first.focus();return}
  const n=bag.items().reduce((a,i)=>a+i.qty,0),total=$(".summary .total dd").textContent;
  const order="PA-"+String(Math.floor(100000+Math.random()*900000));
  bag.clear();
  $("#bag-title").textContent="Thank you.";
  setMeta("Order placed — Panopie");
  root.innerHTML=`<div class="done"><p>Order ${order} · ${n} ${n===1?"piece":"pieces"} · ${total}</p><p>Each store will ship its own parcel.</p><p style="margin-top:24px"><a class="btn" href="browse.html">Keep shopping</a></p></div>`;
  $("#bag-title").focus();
}
