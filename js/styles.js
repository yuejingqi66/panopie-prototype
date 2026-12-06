$("#head").innerHTML=crumbsHTML('<a href="index.html">Home</a>',"Styles")+"<h1>Styles</h1>";
const IMG={minimal:"style-minimal.jpg",vintage:"style-vintage.jpg",workwear:"style-workwear.jpg",street:"family-street.jpg",statement:"family-statement.jpg",evening:"style-evening.jpg"};
$("#tiles").innerHTML=Object.keys(IMG).map(k=>tileHTML("browse.html?style="+k,IMG[k],STYLES[k].replace("&","&amp;"),true)).join("");
