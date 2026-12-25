const Cart={items:{},
load(){try{this.items=JSON.parse(localStorage.getItem('cart'))||{}}catch(e){this.items={}}},
set(k,q){q>0?this.items[k]=Math.min(q,20):delete this.items[k];try{localStorage.setItem('cart',JSON.stringify(this.items))}catch(e){}},
add(k){this.set(k,(this.items[k]||0)+1)},
count(){return Object.values(this.items).reduce((a,b)=>a+b,0)},
total(){return Object.entries(this.items).reduce((a,[k,q])=>a+SCENTS[k].price*q,0)}};
Cart.load();
