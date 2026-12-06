const P=new URLSearchParams(location.search);
const CATS=[...new Set(PRODUCTS.map(p=>p.cat))];
const state={
  cat:CATS.includes(P.get("cat"))?P.get("cat"):"",
  style:Object.hasOwn(STYLES,P.get("style"))?P.get("style"):"",
  q:(P.get("q")||"").trim(),
  saved:P.has("saved"),
  cond:["New","Pre-owned"].includes(P.get("cond"))?P.get("cond"):"",
  sort:["asc","desc"].includes(P.get("sort"))?P.get("sort"):""
};
$("#cond").value=state.cond;$("#sort").value=state.sort;
const active=()=>state.cat||state.style||state.q||state.cond||state.sort;
function syncURL(){
  const u=new URLSearchParams();
  for(const k of ["cat","style","q","cond","sort"])if(state[k])u.set(k,state[k]);
  if(state.saved)u.set("saved","1");
  history.replaceState(null,"",u.toString()?"?"+u:location.pathname);
}
function matches(p){
  const hay=(p.name+" "+p.store+" "+p.cat+" "+p.desc+" "+STYLES[p.style]).toLowerCase();
  return(!state.saved||favs.has(p.id))&&(!state.cat||p.cat===state.cat)&&(!state.style||p.style===state.style)
   &&(!state.cond||p.cond.startsWith(state.cond))&&state.q.toLowerCase().split(/\s+/).filter(Boolean).every(w=>hay.includes(w));
}
function draw(focusCat){
  $("#cats").innerHTML=["",...CATS].map(c=>`<button class="chip" data-c="${c}" aria-pressed="${state.cat===c}">${c||"All"}</button>`).join("");
  $$("#cats .chip").forEach(b=>b.onclick=()=>{state.cat=b.dataset.c;state.style="";state.q="";$("#q").value="";draw(b.dataset.c)});
  if(focusCat!==undefined)$(`#cats [data-c="${focusCat}"]`).focus();
  const list=PRODUCTS.filter(matches);
  if(state.sort)list.sort((a,b)=>state.sort==="asc"?a.price-b.price:b.price-a.price);
  const t=state.saved?"Saved pieces":state.style?STYLES[state.style]:state.q?`Results for “${state.q}”`:state.cat||"Shop all";
  $("#title").textContent=t;
  setMeta(t+" — Panopie");
  const last=state.saved?"Saved":t;
  $("#crumbs").innerHTML=crumbsHTML('<a href="index.html">Home</a>',...(active()||state.saved?['<a href="browse.html">Shop</a>',t]:["Shop"]));
  $("#count").textContent=list.length+(list.length===1?" piece":" pieces");
  $("#clear").hidden=!active();
  renderCards($("#grid"),list);
  $("#empty").hidden=list.length>0;
  if(!list.length){
    $("#empty-h").textContent=state.saved&&!active()?"Nothing saved yet":"Nothing matches";
    $("#empty-p").textContent=state.saved&&!active()?"Tap the heart on a piece to keep it here.":state.q?`No results for “${state.q}”.`:"Try a different category or clear your filters.";
  }
  syncURL();
}
$("#cond").onchange=e=>{state.cond=e.target.value;draw()};
$("#sort").onchange=e=>{state.sort=e.target.value;draw()};
$("#clear").onclick=()=>{Object.assign(state,{cat:"",style:"",q:"",cond:"",sort:""});$("#cond").value="";$("#sort").value="";$("#q").value="";draw();$("#title").tabIndex=-1;$("#title").focus()};
document.addEventListener("favschange",()=>{if(state.saved)draw()});
document.addEventListener("DOMContentLoaded",()=>draw());
