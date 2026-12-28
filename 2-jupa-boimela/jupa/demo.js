/* Phần thêm cho bản xem thử: yêu thích, mua ngay, hộp thông báo, ảnh dự phòng */
(function(){
const {$,$$,P,get,set,toast,likes,like,clamp}=JUPA,framed=window.top!==window.self;
if(framed)document.documentElement.classList.add('j-framed');
JUPA.done=(title,text)=>{let d=$('.j-done-box');if(!d){d=document.createElement('div');d.className='j-done-box';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  d.innerHTML='<div><b class="j-tick">✓</b><h4></h4><p></p><a href="cua-hang.html">Xem tiếp sản phẩm</a><button type="button">Đóng</button></div>';document.body.appendChild(d);
  d.addEventListener('click',e=>{if(e.target===d||e.target.tagName==='BUTTON')d.classList.remove('open')});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')d.classList.remove('open')})}
 $('h4',d).textContent=title;$('p',d).textContent=text;requestAnimationFrame(()=>d.classList.add('open'));$('button',d).focus()};
const paint=()=>{const l=likes();$$('[data-like]').forEach(e=>{const on=l.includes(e.dataset.like||cur());e.classList.toggle('j-liked',on);const t=$('.tooltip',e);if(t)t.textContent=on?'Bỏ thích':'Yêu thích'});
 $$('[data-likes]').forEach(e=>{const n=$('.number',e);if(n)n.textContent=l.length;if(e.classList.contains('cart-icon'))e.dataset.n=l.length;else if(!n)e.dataset.like_n=l.length||''})};
const cur=()=>(P(new URLSearchParams(location.search).get('id'))||PRODUCTS[0]).id;
document.addEventListener('click',e=>{
 const h=e.target.closest('[data-like]');if(h){e.preventDefault();e.stopImmediatePropagation();const i=h.dataset.like||cur(),on=like(i);paint();toast((on?'Đã thêm vào yêu thích: ':'Đã bỏ yêu thích: ')+P(i).name);return}
 const b=e.target.closest('[data-buy],[data-add]');
 if(b&&b.textContent.trim()==='Mua ngay'){e.preventDefault();e.stopImmediatePropagation();const m=b.closest('#quickView,.tf-product-info-list')||document,i=b.dataset.add||(m.querySelector('[data-add]')||{dataset:{}}).dataset.add||cur(),q=m.querySelector('input.quantity-product'),c=get();c[i]=Math.min(99999,(c[i]||0)+clamp(q?q.value:1));set(c);location.href='thanh-toan.html'}
},true);
const mail=m=>{if(!/.+@.+\..+/.test(m.value)){m.focus();toast('Vui lòng nhập email.');return}m.value='';toast('Đăng ký thử xong, email chưa được gửi đi.')};
document.addEventListener('click',e=>{const b=e.target.closest('.newsletter-btn,.subscribe-button');if(!b)return;const m=b.closest('.footer-input,form').querySelector('input');e.preventDefault();e.stopImmediatePropagation();mail(m)},true);
document.addEventListener('submit',e=>{const f=e.target;if(f.id==='j-lead'||f.id==='j-review')return;e.preventDefault();e.stopImmediatePropagation();
 const s=f.matches('.form-search,.search-toggle-box')||f.closest('.search-wrap,.search-popup,#search')||$('input[placeholder^="Tìm"]',f);
 if(s){const i=$('input',f);location.href='cua-hang.html?q='+encodeURIComponent(i?i.value.trim():'');return}
 if($('input[type=password]',f)){toast('Tài khoản khách hàng sẽ có ở bản chính thức.');return}
 if(f.closest('#ask_question')||f.matches('.form-write-review')){JUPA.done('Đã nhận nội dung','Ở bản chính thức, cửa hàng sẽ nhận được nội dung này. Đây là trang xem thử nên chưa gửi đi.');f.reset();return}
 const m=$('input[type=email],input[name*=mail i],input[placeholder*=mail i]',f);
 if(m)mail(m);else toast('Phần này sẽ có ở bản chính thức.')},true);
document.addEventListener('click',e=>{if(e.target.closest('#reset-filter')){location.href='cua-hang.html';return}
 const c=e.target.closest('.form-share button');if(c){const i=$('.form-share input');i.select();const ok=()=>toast('Đã sao chép đường dẫn.');navigator.clipboard?navigator.clipboard.writeText(i.value).then(ok,()=>{document.execCommand('copy');ok()}):(document.execCommand('copy'),ok())}},true);
$$('.form-share input').forEach(i=>i.value=location.href);
/* bảng xin email chỉ hiện một lần mỗi lượt xem, không hiện trong khung xem trước */
document.addEventListener('show.bs.modal',e=>{if(e.target.id!=='exampleModal')return;let seen=framed;try{seen=seen||sessionStorage.jupa_pop;sessionStorage.jupa_pop=1}catch(x){}if(seen)e.preventDefault()},true);
/* ảnh trên mạng không tải được thì hiện khung nhạt có chữ thay vì biểu tượng vỡ */
const NO='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="52%" text-anchor="middle" font-family="sans-serif" font-size="44" font-weight="700" fill="#aaa">JUPA</text></svg>');
const bad=i=>{if(/^https?:/.test(i.src)&&!i.src.startsWith(location.origin)&&!i.dataset.bad){i.dataset.bad=1;i.src=NO}};
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')bad(e.target)},true);
$$('img').forEach(i=>{if(i.complete&&!i.naturalWidth&&i.src&&i.loading!=='lazy')bad(i)});
let py=0;addEventListener('scroll',()=>{const y=scrollY,bk=$('.j-back');if(bk)bk.classList.toggle('j-away',y>py&&y>120);py=y},{passive:true});
document.addEventListener('jupa:paint',paint);document.addEventListener('DOMContentLoaded',()=>{paint();
 if(JUPA.liked){const t=$('.page-heading h1,.page-title h3');if(t)t.textContent='Yêu thích';if(!likes().length)toast('Chưa có sản phẩm yêu thích nào.')}});
})();
