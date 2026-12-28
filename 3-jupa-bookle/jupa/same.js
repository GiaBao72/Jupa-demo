(function(){
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const vnd=n=>n.toLocaleString('vi-VN')+'đ';
const P=id=>PRODUCTS.find(p=>p.id===id);
const unit=(p,q)=>p.tiers.reduce((v,[m,pr])=>q>=m?pr:v,p.price);
const KEY='jupa_cart_'+window.THEME;let mem={};
const get=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return mem}};
const set=c=>{mem=c;try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}paint()};
const clamp=q=>Math.max(1,Math.min(99999,parseInt(q,10)||1));
let tpl;
function paint(){
 $$('[data-count]').forEach(e=>e.textContent=Object.keys(get()).length);$$('.cart-icon').forEach(e=>e.dataset.n=e.querySelector('.fa-heart')?0:Object.keys(get()).length);
 setTimeout(()=>document.dispatchEvent(new Event('jupa:paint')));
 const rs=Object.entries(get()).filter(([id])=>P(id)).map(([id,q])=>({p:P(id),q,u:unit(P(id),q)}));
 $$('.nav-cart .count-box,.toolbar-count').forEach(e=>{if(e.closest('.nav-cart')||e.closest('a[href="#shoppingCart"]'))e.textContent=rs.length});
 $$('#shoppingCart .tf-totals-total-value').forEach(e=>e.textContent=vnd(rs.reduce((s,r)=>s+r.u*r.q,0)));
 const box=$('#shoppingCart .tf-mini-cart-items');if(!box||!tpl)return;
 document.dispatchEvent(new Event('jupa:cart'));box.innerHTML=rs.length?'':'<p class="text-secondary">Giỏ hàng đang trống.</p>';
 rs.forEach(r=>{const n=tpl.cloneNode(true),img=$('.tf-mini-cart-image img',n),a=$('.left a',n),q=$('input.quantity-product',n),right=$$('.right .text-button',n);
  img.src=r.p.img;img.removeAttribute('data-src');img.className='';
  a.textContent=r.p.name;a.href='san-pham.html?id='+r.p.id;
  const sub=$('.left .text-secondary-2',n);if(sub)sub.textContent='Đơn vị: '+r.p.unit+(r.u<r.p.price?' · giá sỉ':'');
  q.value=r.q;q.dataset.q=r.p.id;
  $('.btn-decrease',n).dataset.step=-1;$('.btn-increase',n).dataset.step=1;$$('.btn-quantity',n).forEach(b=>b.dataset.id=r.p.id);
  right[0].dataset.del=r.p.id;right[1].textContent=r.q+' × '+vnd(r.u);box.appendChild(n)});
}
function toast(t){let d=$('.j-toast');if(!d){d=document.createElement('div');d.className='j-toast';d.setAttribute('role','status');document.body.appendChild(d)}d.textContent=t;d.classList.add('open');clearTimeout(d.t);d.t=setTimeout(()=>d.classList.remove('open'),3000)}
function quick(id){const m=$('#quickView'),p=P(id);if(!m||!p)return;
 $$('img',m).forEach(i=>{i.src=p.img;i.setAttribute('data-src',p.img)});
 const set1=(s,t)=>{const e=$(s,m);if(e)e.textContent=t};
 set1('.tf-product-info-name h3, .tf-product-info-name .title, .tf-product-info-heading h3, h3',p.name);
 $$('.price-on-sale, .tf-product-info-price .price',m).forEach(e=>e.textContent=vnd(p.price));
 $$('.compare-at-price',m).forEach(e=>e.textContent=p.old?vnd(p.old):'');
 $$('.tf-product-info-buy-button a, .btn-add-to-cart',m).forEach(b=>b.dataset.add=p.id)}
const LK='jupa_like_'+KEY;let ml=[];const likes=()=>{try{return JSON.parse(localStorage.getItem(LK))||[]}catch(e){return ml}};const like=i=>{let l=likes();const on=!l.includes(i);l=on?[...l,i]:l.filter(x=>x!==i);ml=l;try{localStorage.setItem(LK,JSON.stringify(l))}catch(e){}return on};
window.JUPA={likes,like,liked:/[?&]like=1/.test(location.search),$,$$,vnd,P,unit,clamp,get,set,toast};
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-add],[data-quick],[data-step],[data-del],[data-soon]');if(!t)return;const d=t.dataset;
 if(d.quick){quick(d.quick);return}
 if(d.add){e.preventDefault();setTimeout(()=>toast('Đã thêm vào giỏ: '+P(d.add).name));const c=get();const qi=t.closest('#quickView')&&$('#quickView input.quantity-product');c[d.add]=Math.min(99999,(c[d.add]||0)+(qi?clamp(qi.value):1));set(c);return}
 if(t.hasAttribute('data-soon')){e.preventDefault();toast((d.soon||'Phần này')+' sẽ có ở bản chính thức.');return}
 e.preventDefault();e.stopPropagation();const c=get();
 if(d.del)delete c[d.del];else c[d.id]=clamp((c[d.id]||1)+ +d.step);set(c)},true);
document.addEventListener('change',e=>{const id=e.target.dataset&&e.target.dataset.q;if(id){const c=get();c[id]=clamp(e.target.value);set(c)}},true);
document.addEventListener('focusin',e=>{if(e.target.matches('input.quantity-product'))e.target.select()});
document.addEventListener('DOMContentLoaded',()=>{const i=$('#shoppingCart .tf-mini-cart-item');if(i)tpl=i.cloneNode(true);paint()});
})();
