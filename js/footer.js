// footer: the peak fills the background, links sit on frosted glass below the summit
const FOOTER_COLUMNS={
Perfumes:Object.entries(SCENTS).map(([k,v])=>['#product-'+k,v.name]),
Shop:[['#shop','All perfumes'],['#cart','Cart'],['#checkout','Checkout']],
Company:[['#about','Our story'],['#contact','Contact us']]};
UI.footer=()=>`<div class="frost"><div class="cols"><div><h3>Highland Perfumes</h3><p>Five scents named for Uganda’s high places.</p></div>
${Object.entries(FOOTER_COLUMNS).map(([t,l])=>`<nav aria-label="${t}"><h4>${t}</h4>${l.map(([h,n])=>`<a href="${h}">${n}</a>`).join('')}</nav>`).join('')}</div>
<p class="legal">© ${new Date().getFullYear()} Highland Perfumes</p></div>
<p class="waya">WAYA DIGITAL</p>`;
