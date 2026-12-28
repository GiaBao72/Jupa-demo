document.addEventListener('DOMContentLoaded',()=>{
const {$,$$,vnd,P,unit,get,set,toast}=JUPA,page=document.body.dataset.page,q=new URLSearchParams(location.search);
const num=(v,min)=>Math.max(min,Math.min(99999,parseInt(v,10)||min));
const rows=()=>Object.entries(get()).filter(([id])=>P(id)).map(([id,n])=>{const p=P(id),u=unit(p,n);return{p,q:n,u,sum:u*n}});
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const txt=(s,t)=>{const e=$(s);if(e)e.textContent=t};
/* ô tìm kiếm ở đầu trang và thanh bên */
document.addEventListener('keydown',e=>{const i=e.target;if(e.key==='Enter'&&i.matches('input')&&/^Tìm/.test(i.placeholder||'')){e.preventDefault();location.href='cua-hang.html?q='+encodeURIComponent(i.value)}},true);
/* giỏ nhỏ ở đầu trang (mẫu Boimela) */
const mini=()=>$$('.cart-box').forEach(box=>{const tot=$('.shopping-items span:last-child',box),btn=$('.cart-button',box);if(!tot||!btn)return;
 $$(':scope>ul,:scope>.j-empty',box).forEach(u=>u.remove());const rs=rows(),stop=$('.shopping-items',box);
 if(!rs.length){const p=document.createElement('p');p.className='j-empty';p.textContent='Giỏ hàng đang trống.';box.insertBefore(p,stop)}
 rs.slice(0,3).forEach(r=>{const u=document.createElement('ul');u.innerHTML='<li><img width="52" height="68" style="object-fit:cover"><div class="cart-product"><div class="cart-ctx"><a></a><span></span></div><i class="fa-solid fa-xmark" style="cursor:pointer"></i></div></li>';
  $('img',u).src=r.p.img;const a=$('a',u);a.textContent=r.p.name;a.href='san-pham.html?id='+r.p.id;$('span',u).textContent=r.q+' × '+vnd(r.u);$('i',u).dataset.del=r.p.id;box.insertBefore(u,stop)});
 tot.textContent=vnd(rs.reduce((s,r)=>s+r.sum,0))});
document.addEventListener('jupa:paint',mini);mini();
if(page==='cua-hang'){
 const cat=q.get('cat')||'',key=norm(q.get('q')||''),PER=12,grid=$('#j-grid'),list=$('#j-list'),pages=$('#j-pages');let pg=1,view=grid,sale=false;
 $$('.categories-list a').forEach(a=>a.classList.toggle('active',a.dataset.cat===cat));
 const show=()=>{const rates=$$('.j-rate:checked').map(i=>i.value);let n=0;
  [...view.children].forEach(c=>{const p=P(c.dataset.id),ok=(!JUPA.liked||JUPA.likes().includes(p.id))&&(!cat||p.cat===cat)&&norm(p.name).includes(key)&&(!sale||c.dataset.sale)&&(!rates.length||rates.includes(c.dataset.rate));
   const on=ok&&++n>(pg-1)*PER&&n<=pg*PER;c.style.display=on?'':'none';if(on){c.style.visibility='visible'}});
  txt('#j-count',n+' sản phẩm');
  if(pages){const last=Math.max(1,Math.ceil(n/PER)),ul=$('ul',pages);ul.innerHTML='';
   const li=(t,to,cls)=>{const l=document.createElement('li'),a=document.createElement('a');a.href='#';a.className=cls;a.textContent=t;a.addEventListener('click',e=>{e.preventDefault();pg=Math.min(last,Math.max(1,to));show();view.parentNode.scrollIntoView({behavior:'smooth'})});l.appendChild(a);ul.appendChild(l)};
   li('Trước',pg-1,'previous');for(let k=1;k<=last;k++)li(k,k,'page-numbers'+(k===pg?' current':''));li('Sau',pg+1,'next');pages.style.display=last>1?'':'none'}};
 const setView=(v,e)=>{e.preventDefault();view=v;grid.style.display=v===grid?'':'none';list.style.display=v===list?'':'none';
  $('#j-view-list').parentNode.classList.toggle('active',v===list);$('#j-view-grid').parentNode.classList.toggle('active',v===grid);pg=1;show()};
 $('#j-view-list').addEventListener('click',e=>setView(list,e));$('#j-view-grid').addEventListener('click',e=>setView(grid,e));
 $$('.j-rate').forEach(i=>i.addEventListener('change',()=>{pg=1;show()}));
 document.addEventListener('click',e=>{const o=e.target.closest('.nice-select li.option');if(!o)return;const v=o.dataset.value;
  if(v==='sale'||v==='sale-all'){sale=v==='sale'}
  else if(['def','asc','desc','az'].includes(v))[grid,list].forEach(box=>{const l=[...box.children];
   l.sort((a,b)=>{const x=P(a.dataset.id),y=P(b.dataset.id);return v==='asc'?x.price-y.price:v==='desc'?y.price-x.price:v==='az'?x.name.localeCompare(y.name,'vi'):PRODUCTS.indexOf(x)-PRODUCTS.indexOf(y)});l.forEach(c=>box.appendChild(c))});
  pg=1;show()},true);
 show();
}
if(page==='san-pham'){
 const p=P(q.get('id'))||PRODUCTS[0],inp=$('#j-qty');document.title=p.name+' - JUPA';
 $$('.j-main,.j-thumb').forEach(i=>{i.src=p.img;i.alt=p.name});
 (window.ALTS&&ALTS[p.id]||[]).forEach((u,k)=>{const m=$$('.j-main')[k+1],t=$$('.j-thumb')[k+1];if(m)m.src=u;if(t)t.src=u});
 const extra=(window.ALTS&&ALTS[p.id]||[]).length+1;$$('.j-thumb').slice(extra).forEach(t=>t.closest('li').remove());
 txt('#j-name',p.name);const bc=$$('.breadcrumb-wrapper ul li');if(bc.length)bc[bc.length-1].textContent=p.name;
 txt('#j-desc','Đơn vị tính: '+p.unit+'. Mua càng nhiều, đơn giá càng giảm: '+p.tiers.map(([m,v])=>'từ '+m+' '+p.unit+' còn '+vnd(v)).join(', ')+'.');
 txt('#j-long',p.name+' thuộc nhóm '+CATS[p.cat]+'. Dùng hằng ngày cho văn phòng, trường học và gia đình. Bán theo '+p.unit+', mua càng nhiều đơn giá càng giảm.');
 const tb=$('#j-tiers');[[1,p.price],...p.tiers].forEach(([m,v])=>{const tr=tb.insertRow();tr.insertCell().textContent='Từ '+m+' '+p.unit;tr.insertCell().textContent=vnd(v)+' / '+p.unit});
 const up=()=>{const n=num(inp.value,1),u=unit(p,n);txt('#j-price',vnd(u)+(n>1?' × '+n+' = '+vnd(u*n):''));if(n===1&&p.old){const o=document.createElement('del');o.className='j-old';o.textContent=vnd(p.old);$('#j-price').append(' ',o)}};
 inp.addEventListener('input',up);inp.addEventListener('focus',()=>inp.select());
 inp.parentNode.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();inp.value=num(num(inp.value,1)+(b.classList.contains('qtyplus')?1:-1),1);up()});
 $('#j-add').addEventListener('click',e=>{e.preventDefault();const c=get();c[p.id]=Math.min(99999,(c[p.id]||0)+num(inp.value,1));set(c);toast('Đã thêm vào giỏ: '+p.name)});
 up();
 const info={'Mã hàng:':'JP-'+p.id.toUpperCase(),'Danh mục:':CATS[p.cat],'Đơn vị:':p.unit};$$('[data_f],[data-f]').forEach(e=>{const k=e.getAttribute('data_f')||e.dataset.f;if(info[k])e.textContent=info[k]});
 const rv=$('#j-review');if(rv)rv.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();JUPA.done('Cảm ơn bạn','Ở bản chính thức, đánh giá sẽ hiện sau khi cửa hàng duyệt.');rv.reset()},true);
}
if(page==='mua-si'){
 const f=$('#j-lead');if(f)f.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();
  const name=$('#lead-name'),phone=$('#lead-phone');
  if(!name.value.trim()){name.focus();return toast('Vui lòng điền họ tên.')}
  if(phone.value.replace(/\D/g,'').length<9){phone.focus();return toast('Vui lòng điền số điện thoại.')}
  JUPA.done('Đã nhận thông tin','Ở bản chính thức, cửa hàng sẽ nhận được thông tin này để gọi lại. Đây là trang xem thử nên chưa gửi đi.');f.reset()},true);
}
if(page==='gio-hang'){
 const u_=$('#j-update');if(u_)u_.addEventListener('click',e=>{e.preventDefault();toast('Giỏ hàng đã được cập nhật.')});
 const bulk=page==='mua-si',box=$('#j-rows'),tpl=$('#j-row').content.querySelector('tr');
 const make=(p,n)=>{const r=tpl.cloneNode(true),img=$('span.cart img',r);r.dataset.id=p.id;img.src=p.img;img.width=52;img.height=68;img.style.cssText='width:52px;height:68px;object-fit:cover;border-radius:6px';
  const t=$('.cart-title',r);t.textContent='';const a=document.createElement('a');a.href='san-pham.html?id='+p.id;a.textContent=p.name;t.appendChild(a);
  if(bulk){const s=document.createElement('small');s.style.display='block';s.textContent=p.tiers.map(([m,v])=>'từ '+m+': '+vnd(v)).join(' · ');t.appendChild(s);$('.remove-icon',r).remove()}
  else{const x=$('.remove-icon',r);x.href='#';x.setAttribute('aria-label','Bỏ khỏi giỏ')}
  $('input',r).value=n;return r};
 const calc=()=>{let total=0;$$('tr[data-id]',box).forEach(r=>{const p=P(r.dataset.id),n=num($('input',r).value,0),u=unit(p,n||1);$('.cart-price',r).textContent=vnd(u);$('.j-sum',r).textContent=vnd(u*n);total+=u*n});txt('#j-sub',vnd(total));txt('#j-total',vnd(total))};
 const draw=()=>{box.innerHTML='';if(bulk)PRODUCTS.forEach(p=>box.appendChild(make(p,0)));
  else{rows().forEach(r=>box.appendChild(make(r.p,r.q)));if(!box.children.length)box.innerHTML='<tr><td colspan="4">Giỏ hàng đang trống. <a href="cua-hang.html">Xem sản phẩm</a></td></tr>'}calc()};
 const save=r=>{if(bulk)return;const c=get();c[r.dataset.id]=num($('input',r).value,1);set(c)};
 box.addEventListener('input',calc);box.addEventListener('focusin',e=>{if(e.target.matches('input'))e.target.select()});
 box.addEventListener('change',e=>{const r=e.target.closest('tr[data-id]');if(r){if(!bulk)e.target.value=num(e.target.value,1);save(r);calc()}});
 box.addEventListener('click',e=>{const r=e.target.closest('tr[data-id]');if(!r)return;
  if(e.target.closest('.remove-icon')){e.preventDefault();const c=get();delete c[r.dataset.id];set(c);draw();return}
  const b=e.target.closest('button');if(!b)return;e.preventDefault();const i=$('input',r);i.value=num(num(i.value,0)+(b.classList.contains('qtyplus')?1:-1),bulk?0:1);save(r);calc()});
 if(bulk)$('#j-bulk').addEventListener('click',e=>{e.preventDefault();const c=get();let k=0;$$('tr[data-id]',box).forEach(r=>{const n=num($('input',r).value,0);if(n){c[r.dataset.id]=n;k++}});
  if(!k)return toast('Hãy nhập số lượng cần mua.');set(c);location.href='gio-hang.html'});
 document.addEventListener('click',e=>{if(!bulk&&e.target.closest('.cart-box [data-del]'))setTimeout(draw)},true);
 draw();
}
if(page==='thanh-toan'){
 const line=$('#j-line'),head=line.parentNode,next=line.nextSibling,proto=line.cloneNode(true);line.remove();
 const rs=rows();if(!rs.length){const p=document.createElement('p');p.textContent='Giỏ hàng đang trống.';head.insertBefore(p,next)}
 rs.forEach(r=>{const n=proto.cloneNode(true),c=n.querySelectorAll('p');n.removeAttribute('id');c[0].textContent=r.p.name+' × '+r.q;c[1].textContent=vnd(r.sum);head.insertBefore(n,next)});
 txt('#j-total',vnd(rs.reduce((s,r)=>s+r.sum,0)));
 $('#j-order').addEventListener('click',e=>{e.preventDefault();if(!rows().length)return toast('Giỏ hàng đang trống.');
  const miss=$$('[data-need]').find(i=>!i.value.trim());if(miss){miss.focus();return toast('Vui lòng điền: '+miss.dataset.need)}
  {const n=rows().length,s=rows().reduce((a,r)=>a+r.sum,0);JUPA.done('Đặt hàng xong','Đơn '+n+' mặt hàng, tổng '+vnd(s)+'. Đây là trang xem thử nên đơn chưa được gửi tới cửa hàng.');set({});}});
}
});
