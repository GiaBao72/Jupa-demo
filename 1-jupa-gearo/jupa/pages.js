document.addEventListener('DOMContentLoaded',()=>{
const {$,$$,vnd,P,unit,clamp,get,set,toast}=JUPA,page=document.body.dataset.page,q=new URLSearchParams(location.search);
const rows=()=>Object.entries(get()).filter(([id])=>P(id)).map(([id,n])=>{const p=P(id),u=unit(p,n);return{p,q:n,u,sum:u*n,save:(p.price-u)*n}});
const all=(s,t)=>$$(s).forEach(e=>e.textContent=t);
if(page==='cua-hang'){
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
 const cat=q.get('cat')||'',key=norm(q.get('q')||'');
 let n=0;$$('.wrapper-shop .card-product').forEach(c=>{const p=P(c.dataset.id),hide=(JUPA.liked&&!JUPA.likes().includes(p.id))||(cat&&p.cat!==cat)||!norm(p.name).includes(key);c.classList.toggle('j-hide',!!hide);if(!hide&&c.closest('#gridLayout'))n++});
 const count=()=>all('#product-count-grid,#product-count-list',n+' sản phẩm');count();setTimeout(count,500);
 document.addEventListener('click',e=>{const t=e.target.closest('[data-sort-value]');if(!t)return;const v=t.dataset.sortValue;
  setTimeout(()=>{$$('.wrapper-shop').forEach(box=>{const l=$$(':scope>.card-product',box);l.sort((a,b)=>{const x=P(a.dataset.id),y=P(b.dataset.id);
   return v==='price-low-high'?x.price-y.price:v==='price-high-low'?y.price-x.price:v==='a-z'?x.name.localeCompare(y.name,'vi'):v==='z-a'?y.name.localeCompare(x.name,'vi'):0}).forEach(c=>box.appendChild(c))});count()},50)},true);
}
const nav={'index':'index.html','cua-hang':'cua-hang.html','san-pham':'cua-hang.html','mua-si':'mua-si.html','gio-hang':'gio-hang.html','thanh-toan':'gio-hang.html'}[page];
const mark=()=>$$('header .box-nav-ul>li>a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')===nav));mark();addEventListener('load',()=>setTimeout(mark,300));
if(page==='cua-hang'){
 // 12 per page, using the template's own pager markup
 $$('.wg-pagination').forEach(pg=>{const box=pg.closest('.wrapper-shop')||pg.parentElement;let cur=1,sig='';
  const show=()=>{const l=$$('.card-product',box).filter(c=>!c.classList.contains('j-hide')&&c.style.display!=='none');
   const key=l.map(c=>c.dataset.id).join();if(key!==sig){sig=key;cur=1}const n=Math.ceil(l.length/12);if(cur>n)cur=1;
   $$('.card-product',box).forEach(c=>c.classList.remove('j-off'));l.forEach((c,i)=>c.classList.toggle('j-off',i<(cur-1)*12||i>=cur*12));
   const li=(t,k)=>k===cur?'<li class="active"><div class="pagination-item text-button">'+t+'</div></li>':'<li><a href="#" class="pagination-item text-button" data-pg="'+k+'">'+t+'</a></li>';
   pg.style.display=n>1?'':'none';pg.innerHTML=Array.from({length:n},(_,i)=>li(i+1,i+1)).join('')+'<li><a href="#" class="pagination-item text-button" data-pg="'+(cur%n+1)+'"><i class="icon-right"></i></a></li>'};
  pg.addEventListener('click',e=>{const a=e.target.closest('[data-pg]');e.preventDefault();e.stopPropagation();if(!a)return;cur=+a.dataset.pg;show();window.scrollTo({top:0,behavior:'smooth'})});
  const later=()=>setTimeout(show,200);document.addEventListener('click',later);document.addEventListener('change',later);show();setTimeout(show,700)});
}
if(page==='san-pham'){
 const id=(P(q.get('id'))||PRODUCTS[0]).id,alt=(window.ALTS||{})[id]||[],main=(P(id)).img,pic={gray:main,grey:alt[1]||main,beige:alt[2]||main};
 const paint=()=>$$('.tf-product-media-wrap .swiper-slide[data-color]').forEach(s=>{const src=pic[s.dataset.color];$$('img',s).forEach(i=>{i.src=src;i.dataset.src=src;i.dataset.zoom=src});const a=$('a',s);if(a&&a.getAttribute('href'))a.href=src});
 const label=t=>$$('.tf-product-info-list .value-currentColor').forEach(e=>e.textContent=t);
 addEventListener('load',()=>setTimeout(()=>{paint();label('Mẫu 1')},300));setTimeout(paint,50);
 $$('.tf-product-info-list .color-btn').forEach(c=>c.addEventListener('click',()=>{const k=c.dataset.color,sl=$$('.tf-product-media-main .swiper-slide'),n=sl.findIndex(s=>s.dataset.color===k),sw=$('.tf-product-media-main')?.swiper;
  setTimeout(()=>label(c.dataset.value),60);if(sw&&n>=0)setTimeout(()=>sw.slideTo(n),30);
  // the template rewrites the price in dollars on a colour click; put ours back
  setTimeout(()=>$('.tf-product-info-list input.quantity-product')?.dispatchEvent(new Event('input')),80)}));
}
if(page==='san-pham'){
 const p=P(q.get('id'))||PRODUCTS[0],info=$('#wrapper .tf-product-info-list');document.title=p.name+' - JUPA';{const w=document.createTreeWalker(info,NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode())if(x.data.includes('4321234'))x.data=x.data.replace('4321234','JP-'+p.id.toUpperCase())}$$('.tf-breadcrumb-list a').filter(x=>/cua-hang/.test(x.getAttribute('href'))||x.textContent.trim()==='Bút').forEach(x=>{x.textContent=CATS[p.cat];x.href='cua-hang.html?cat='+p.cat});
 $$('.tf-product-media-wrap img').forEach(i=>{i.src=p.img;i.dataset.src=p.img;i.dataset.zoom=p.img;i.alt=p.name;const a=i.closest('a');if(a&&a.href)a.href=p.img});
 all('.tf-product-info-name .name',p.name);all('.tf-breadcrumb-list span:last-child,.tf-breadcrumb .text-caption-1:last-child',p.name);
 $$('a[data-add],.btn-add-to-cart,.btn-style-3',info).forEach(a=>a.dataset.add=p.id);
 const inp=$('input.quantity-product',info);
 const up=()=>{const n=clamp(inp.value),u=unit(p,n);$$('.price-on-sale',info).forEach(e=>e.textContent=vnd(u));all('.compare-at-price',u<p.price?vnd(p.price):p.old?vnd(p.old):'');$$('.badges-on-sale').forEach(e=>{e.textContent=u<p.price?'Giá sỉ':'';e.style.display=u<p.price?'':'none'});
  $$('.tf-qty-price,.total-price',info).forEach(e=>e.textContent=vnd(u*n))};
 if(inp){inp.addEventListener('input',up);inp.addEventListener('change',up);info.addEventListener('click',e=>{if(e.target.closest('.btn-quantity')){e.preventDefault();e.stopPropagation();inp.value=clamp(clamp(inp.value)+(e.target.closest('.btn-increase')?1:-1));up()}},true);up();
  const tiers=document.createElement('p');tiers.className='text-caption-1';tiers.textContent='Giá sỉ: '+p.tiers.map(([m,v])=>'từ '+m+' '+p.unit+' còn '+vnd(v)).join(' · ');$('.tf-product-info-price',info).after(tiers)}
}
if(page==='gio-hang'||page==='thanh-toan'){
 const cart=page==='gio-hang',box=$(cart?'.tf-table-page-cart tbody':'.list-product'),tpl=box&&$(cart?'tr':'.item-product',box).cloneNode(true);
 const draw=()=>{const rs=rows(),total=rs.reduce((s,r)=>s+r.sum,0),save=rs.reduce((s,r)=>s+r.save,0);
  box.innerHTML=rs.length?'':(cart?'<tr><td colspan="5">Giỏ hàng đang trống. <a class="link" href="cua-hang.html">Xem sản phẩm</a></td></tr>':'<p>Giỏ hàng đang trống. <a class="link" href="cua-hang.html">Xem sản phẩm</a></p>');
  rs.forEach(r=>{const n=tpl.cloneNode(true),img=$('img',n),url='san-pham.html?id='+r.p.id;img.src=r.p.img;img.removeAttribute('data-src');img.className='';
   $$('a',n).forEach(a=>a.href=url);$$('.variant',n).forEach(e=>e.textContent='Đơn vị: '+r.p.unit+(r.save?' · giá sỉ':''));
   if(cart){$('.cart-title',n).textContent=r.p.name;$('.cart-price',n).textContent=vnd(r.u);$('.cart-total',n).textContent=vnd(r.sum);const i=$('input',n);i.value=r.q;i.dataset.q=r.p.id;
    $('.btn-decrease',n).dataset.step=-1;$('.btn-increase',n).dataset.step=1;$$('.btn-quantity',n).forEach(b=>b.dataset.id=r.p.id);$('.remove',n).dataset.del=r.p.id}
   else{$('.name-product',n).textContent=r.p.name;$('.count',n).textContent=r.q;$('.price',n).textContent=vnd(r.u)}
   box.appendChild(n)});
  if(cart){all('.box-order .subtotal .total',vnd(total+save));all('.box-order .discount .total',save?'-'+vnd(save):'0đ');all('.box-order .total-order .total',vnd(total))}
  else{const items=$$('.sec-total-price .top .item span:last-child');if(items[1])items[1].textContent=save?'-'+vnd(save):'0đ';all('.total-price-checkout',vnd(total))}};
 document.addEventListener('jupa:paint',draw);draw();
 if(!cart){const btn=$$('.tf-page-checkout button,.tf-page-checkout a.tf-btn').filter(b=>b.textContent.includes('Đặt hàng')).pop();
  if(btn)btn.addEventListener('click',e=>{e.preventDefault();if(!rows().length)return toast('Giỏ hàng đang trống.');
   const need=$$('.info-box input').filter(i=>/\*$/.test(i.placeholder)&&!i.value.trim());if(need.length){need[0].focus();return toast('Vui lòng điền: '+need[0].placeholder.replace('*',''))}
   {const n=rows().length,s=rows().reduce((a,r)=>a+r.sum,0);JUPA.done('Đặt hàng xong','Đơn '+n+' mặt hàng, tổng '+vnd(s)+'. Đây là trang xem thử nên đơn chưa được gửi tới cửa hàng.');set({});}})}
}
if(page==='mua-si'){
 const f=$('#j-lead');if(f)f.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();
  const name=$('#lead-name'),phone=$('#lead-phone');
  if(!name.value.trim()){name.focus();return toast('Vui lòng điền họ tên.')}
  if(phone.value.replace(/\D/g,'').length<9){phone.focus();return toast('Vui lòng điền số điện thoại.')}
  JUPA.done('Đã nhận thông tin','Ở bản chính thức, cửa hàng sẽ nhận được thông tin này để gọi lại. Đây là trang xem thử nên chưa gửi đi.');f.reset()},true);
}
});
