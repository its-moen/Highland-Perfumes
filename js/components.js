const THUMBS={},money=n=>'UGX '+n.toLocaleString('en-UG');
const UI={
header:r=>`<nav class="bar"><a class="brand" href="#home">Highland Perfumes</a>${NAV.map(([id,t])=>`<a href="#${id}"${r===id?' aria-current="page"':''}>${t}${id==='cart'&&Cart.count()?` (${Cart.count()})`:''}</a>`).join('')}</nav>`,
card:k=>`<article class="card"><a href="#product-${k}"><img src="${THUMBS[k]||''}" alt="${SCENTS[k].name} bottle"><h3>${SCENTS[k].name}</h3></a><p>${money(SCENTS[k].price)}</p><button class="btn alt" data-add="${k}">Add to cart</button></article>`,
grid:keys=>`<div class="grid">${keys.map(UI.card).join('')}</div>`};
const Pages={};
