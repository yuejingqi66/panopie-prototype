renderCards($("#new"),PRODUCTS.slice(0,4));
$("#cat-tiles").innerHTML=[["Dresses","cat-dresses.jpg"],["Knitwear","cat-knitwear.jpg"],["Jackets","cat-jackets.jpg"],["Jeans","cat-jeans.jpg"],["Bags","cat-bags.jpg"]]
  .map(([c,i])=>tileHTML("browse.html?cat="+c,i,c)).join("");
$("#styles").innerHTML=[["minimal","style-minimal.jpg"],["vintage","style-vintage.jpg"],["evening","style-evening.jpg"]]
  .map(([k,i])=>tileHTML("browse.html?style="+k,i,STYLES[k].replace("&","&amp;"),true)).join("");
