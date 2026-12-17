(function(){
  const grid=document.querySelector('#source-grid');
  if(!grid)return;
  const products=window.KINGSMAN_PRODUCTS||[];
  const filters=document.querySelector('#source-filters');
  const search=document.querySelector('#source-search');
  const empty=document.querySelector('#source-empty');
  const fallback={smartphones:'https://www.samsung.com/us/smartphones/',computers:'https://www.apple.com/mac/',audio:'https://www.sony.com/headphones',wearables:'https://www.apple.com/watch/',charging:'https://www.apple.com/shop/accessories/all',stylus:'https://www.apple.com/apple-pencil/',accessories:'https://www.apple.com/shop/accessories/all'};
  const byName={samsung:'https://www.samsung.com/us/smartphones/galaxy-s23-ultra/',galaxy:'https://www.samsung.com/us/smartphones/galaxy-s25-ultra/',iphone:'https://www.apple.com/iphone/',apple:'https://www.apple.com/',pixel:'https://store.google.com/category/phones',google:'https://store.google.com/category/phones',imac:'https://www.apple.com/imac/',macbook:'https://www.apple.com/macbook-air/',oneplus:'https://www.oneplus.com/',tecno:'https://www.tecno-mobile.com/'};
  const sourceFor=p=>p.sourceUrl||byName[Object.keys(byName).find(k=>p.name.toLowerCase().includes(k))]||fallback[p.category]||'https://www.apple.com/shop/accessories/all';
  const money=v=>new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(v);
  let category='all';
  const categories=['all',...new Set(products.map(p=>p.category))];
  filters.innerHTML=categories.map(c=>`<button class="category-chip ${c==='all'?'active':''}" data-source-category="${c}">${c==='all'?'All':c}</button>`).join('');
  function render(){
    const q=(search.value||'').toLowerCase();
    const list=products.filter(p=>(category==='all'||p.category===category)&&`${p.name} ${p.category}`.toLowerCase().includes(q));
    empty.hidden=list.length>0;
    grid.innerHTML=list.map(p=>`<article class="source-card"><img src="${p.liveImage||p.image}" data-fallback="${p.image}" onerror="this.onerror=null;if(this.dataset.fallback)this.src=this.dataset.fallback" alt="${p.name}" loading="lazy"><div class="source-card-copy"><span class="product-category">${p.category}</span><h2>${p.name}</h2><p>${p.description}</p><div class="source-card-meta"><strong>${money(p.price)}</strong><a class="button button-ghost" href="product.html?id=${p.id}">View details</a></div><a class="source-card-link" href="${sourceFor(p)}" target="_blank" rel="noopener">Open official product source ↗</a></div></article>`).join('');
  }
  filters.addEventListener('click',e=>{const button=e.target.closest('[data-source-category]');if(!button)return;category=button.dataset.sourceCategory;filters.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===button));render()});
  search.addEventListener('input',render);
  render();
})();
