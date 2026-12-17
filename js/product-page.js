(function(){
  const root=document.querySelector('#product-detail');
  if(!root)return;
  const id=new URLSearchParams(location.search).get('id')||'s25-ultra';
  const products=window.KINGSMAN_PRODUCTS||[];
  const p=products.find(x=>x.id===id)||products[0];
  const sourceFor=p=>p.sourceUrl||'https://www.apple.com/shop/accessories/all';
  const money=v=>new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(v);
  const specs=(p.specs||[]).map(x=>`<li>${x}</li>`).join('');
  const reviews=(p.reviews||[]).map(r=>`<article class="review-card"><strong>${r.name}</strong><span aria-label="${r.rating} out of 5 stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span><p>${r.text}</p></article>`).join('');
  root.innerHTML=`<a class="text-link back-link" href="index.html#shop">← Back to catalogue</a><section class="product-view"><div class="product-view-image"><img src="${p.liveImage||p.image}" data-fallback="${p.image}" onerror="this.onerror=null;if(this.dataset.fallback)this.src=this.dataset.fallback" alt="${p.name}"><a class="source-link" href="${sourceFor(p)}" target="_blank" rel="noopener">View product source ↗</a></div><div class="product-view-copy"><p class="eyebrow">${p.category}</p><h1>${p.name}</h1><p class="product-price">${money(p.price)}</p><p class="product-description">${p.description}</p><ul>${specs}</ul><button class="button button-red" data-add="${p.id}">Add to cart</button><a class="button button-ghost" href="login.html">Create account to order</a></div></section><section class="product-reviews"><p class="eyebrow">Verified customer notes</p><h2>What customers are saying</h2><div class="reviews-grid">${reviews}</div></section>`;
})();
