const ROUTES={
'Đà Lạt|Quảng Trị':'tuyen/da-lat-quang-tri.html','Đà Lạt|Sài Gòn':'tuyen/da-lat-sai-gon.html','Đà Lạt|Huế':'tuyen/da-lat-hue.html','Đà Lạt|Đà Nẵng':'tuyen/da-lat-da-nang.html','Đà Lạt|Nha Trang':'tuyen/da-lat-nha-trang.html','Đà Nẵng|Đà Lạt':'tuyen/da-nang-da-lat.html','Đà Nẵng|Măng Đen':'tuyen/da-nang-mang-den.html','Măng Đen|Đà Nẵng':'tuyen/mang-den-da-nang.html','Đà Nẵng|Hà Nội':'tuyen/da-nang-ha-noi.html','Đà Nẵng|Nha Trang':'tuyen/da-nang-nha-trang.html','Đà Nẵng|Quảng Bình':'tuyen/da-nang-quang-binh.html','Đà Nẵng|Quảng Trị':'tuyen/da-nang-quang-tri.html','Đà Nẵng|Sài Gòn':'tuyen/da-nang-sai-gon.html','Đồng Nai|Quảng Trị':'tuyen/dong-nai-quang-tri.html','Đồng Nai|Huế':'tuyen/dong-nai-hue.html','Hà Nội|Đà Nẵng':'tuyen/ha-noi-da-nang.html','Hà Nội|Huế':'tuyen/ha-noi-hue.html','Hà Nội|Quảng Bình':'tuyen/ha-noi-quang-binh.html','Hà Nội|Quảng Trị':'tuyen/ha-noi-quang-tri.html','Huế|Đà Lạt':'tuyen/hue-da-lat.html','Huế|Hà Nội':'tuyen/hue-ha-noi.html','Huế|Nha Trang':'tuyen/hue-nha-trang.html','Huế|Quảng Trị':'tuyen/hue-quang-tri.html','Huế|Quy Nhơn':'tuyen/hue-quy-nhon.html','Huế|Sài Gòn':'tuyen/hue-sai-gon.html','Huế|Đồng Nai':'tuyen/hue-dong-nai.html','Huế|Vũng Tàu':'tuyen/hue-vung-tau.html','Nha Trang|Đà Lạt':'tuyen/nha-trang-da-lat.html','Nha Trang|Quảng Trị':'tuyen/nha-trang-quang-tri.html','Nha Trang|Sài Gòn':'tuyen/nha-trang-sai-gon.html','Nha Trang|Huế':'tuyen/nha-trang-hue.html','Quảng Bình|Đà Lạt':'tuyen/quang-binh-da-lat.html','Quảng Bình|Đồng Nai':'tuyen/quang-binh-dong-nai.html','Quảng Bình|Hà Nội':'tuyen/quang-binh-ha-noi.html','Quảng Bình|Nha Trang':'tuyen/quang-binh-nha-trang.html','Quảng Bình|Quy Nhơn':'tuyen/quang-binh-quy-nhon.html','Quảng Bình|Sài Gòn':'tuyen/quang-binh-sai-gon.html','Quảng Bình|Vũng Tàu':'tuyen/quang-binh-vung-tau.html','Quảng Trị|Đà Lạt':'tuyen/quang-tri-da-lat.html','Quảng Trị|Đà Nẵng':'tuyen/quang-tri-da-nang.html','Quảng Trị|Đồng Nai':'tuyen/quang-tri-dong-nai.html','Quảng Trị|Hà Nội':'tuyen/quang-tri-ha-noi.html','Quảng Trị|Nha Trang':'tuyen/quang-tri-nha-trang.html','Quảng Trị|Quy Nhơn':'tuyen/quang-tri-quy-nhon.html','Quảng Trị|Sài Gòn':'tuyen/quang-tri-sai-gon.html','Quảng Trị|Vũng Tàu':'tuyen/quang-tri-vung-tau.html','Quy Nhơn|Nha Trang':'tuyen/quy-nhon-nha-trang.html','Quy Nhơn|Quảng Trị':'tuyen/quy-nhon-quang-tri.html','Quy Nhơn|Huế':'tuyen/quy-nhon-hue.html','Sài Gòn|Đà Lạt':'tuyen/sai-gon-da-lat.html','Sài Gòn|Nha Trang':'tuyen/sai-gon-nha-trang.html','Sài Gòn|Quảng Trị':'tuyen/sai-gon-quang-tri.html','Sài Gòn|Huế':'tuyen/sai-gon-hue.html',
'Nha Trang|Đà Nẵng':'tuyen/nha-trang-da-nang.html','Quảng Bình|Đà Nẵng':'bai-viet/xe-quang-binh-di-da-nang.html','Sài Gòn|Đà Nẵng':'tuyen/sai-gon-da-nang.html','Quảng Trị|Huế':'bai-viet/xe-hue-di-quang-tri.html','Vũng Tàu|Huế':'tuyen/vung-tau-hue.html','Đà Lạt|Quảng Bình':'tuyen/da-lat-quang-binh.html','Đồng Nai|Quảng Bình':'tuyen/dong-nai-quang-binh.html','Nha Trang|Quảng Bình':'tuyen/nha-trang-quang-binh.html','Quy Nhơn|Quảng Bình':'tuyen/quy-nhon-quang-binh.html','Sài Gòn|Quảng Bình':'tuyen/sai-gon-quang-binh.html','Vũng Tàu|Quảng Bình':'tuyen/vung-tau-quang-binh.html','Vũng Tàu|Quảng Trị':'tuyen/vung-tau-quang-tri.html','Nha Trang|Quy Nhơn':'tuyen/nha-trang-quy-nhon.html','Huế|Đà Nẵng':'bai-viet/xe-hue-di-da-nang.html','Đà Nẵng|Huế':'bai-viet/xe-hue-di-da-nang.html','Đà Nẵng|Quy Nhơn':'tuyen/da-nang-quy-nhon.html','Quy Nhơn|Đà Nẵng':'tuyen/quy-nhon-da-nang.html','Đà Nẵng|Đồng Nai':'tuyen/da-nang-dong-nai.html','Đồng Nai|Đà Nẵng':'tuyen/dong-nai-da-nang.html','Đà Nẵng|Vũng Tàu':'bai-viet/xe-da-nang-di-vung-tau.html','Vũng Tàu|Đà Nẵng':'bai-viet/xe-vung-tau-di-da-nang.html','Đà Lạt|Quy Nhơn':'tuyen/da-lat-quy-nhon.html','Quy Nhơn|Đà Lạt':'tuyen/quy-nhon-da-lat.html','Quảng Bình|Huế':'bai-viet/xe-quang-binh-di-hue.html','Huế|Quảng Bình':'bai-viet/xe-quang-binh-di-hue.html','Huế|Quảng Ngãi':'bai-viet/xe-hue-di-quang-ngai.html','Quảng Ngãi|Huế':'bai-viet/xe-hue-di-quang-ngai.html','Đà Nẵng|Quảng Ngãi':'bai-viet/xe-da-nang-di-quang-ngai.html','Quảng Ngãi|Đà Nẵng':'bai-viet/xe-da-nang-di-quang-ngai.html','Quảng Trị|Quảng Ngãi':'bai-viet/xe-quang-tri-di-quang-ngai.html','Quảng Ngãi|Quảng Trị':'bai-viet/xe-quang-tri-di-quang-ngai.html','Đà Lạt|Quảng Nam':'tuyen/da-lat-quang-nam.html','Quảng Nam|Đà Lạt':'tuyen/quang-nam-da-lat.html','Đà Lạt|Quảng Ngãi':'tuyen/da-lat-quang-ngai.html','Quảng Ngãi|Đà Lạt':'tuyen/quang-ngai-da-lat.html'
};
const ZALO='https://zalo.me/0386003098';
const norm=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[→–—-]/g,' ').replace(/\s+/g,' ').trim();
const SITE_BASE=(document.currentScript&&document.currentScript.src)?new URL('./',document.currentScript.src).href:new URL('./',window.location.href).href;
function routeUrl(page){return new URL(page.replace(/^\//,''),SITE_BASE).href;}
function updateDestinations(){
 const f=document.getElementById('from'),t=document.getElementById('to');
 if(!f||!t)return;
 const from=f.value,current=t.value;
 const opts=Object.keys(ROUTES).filter(k=>!from||k.startsWith(from+'|')).map(k=>k.split('|')[1]);
 const uniq=[...new Set(opts)];
 t.innerHTML='<option value="">Chọn điểm đến</option>'+uniq.map(v=>'<option value="'+v.replace(/"/g,'&quot;')+'">'+v+'</option>').join('');
 if(uniq.includes(current))t.value=current;
}
function findRoute(from,to){
 const exact=ROUTES[(from||'').trim()+'|'+(to||'').trim()];
 if(exact)return exact;
 const key=norm(from)+'|'+norm(to);
 for(const k in ROUTES){const parts=k.split('|');if(norm(parts[0])+'|'+norm(parts[1])===key)return ROUTES[k];}
 return '';
}
function goRoute(){
 const from=document.getElementById('from')?.value||'';
 const to=document.getElementById('to')?.value||'';
 if(!from||!to){alert('Vui lòng chọn điểm đi và điểm đến.');return false;}
 const page=findRoute(from,to);
 if(page){sessionStorage.setItem('vuvexe_last_route',from+' → '+to);window.location.assign(routeUrl(page));return true;}
 alert('Tuyến này chưa có trang trên hệ thống. Vui lòng chọn lại điểm đi và điểm đến.');return false;
}
function searchRoute(){return goRoute();}
function copyText(t){try{if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).catch(()=>{});}catch(e){}}
function zalo(route,company=''){const msg='Xin chào Vũ Vé Xe, tôi muốn đặt vé tuyến '+route+(company?' - Nhà xe '+company:'')+'. Vui lòng tư vấn giúp tôi.';copyText(msg);window.location.href=ZALO;}
function booking(route){const n=document.getElementById('name')?.value.trim(),p=document.getElementById('phone')?.value.trim(),d=document.getElementById('date')?.value;if(!n||!p||!d){alert('Vui lòng nhập họ tên, số điện thoại và ngày đi.');return false;}const t='Đặt vé tuyến: '+route+'\nHọ tên: '+n+'\nSĐT: '+p+'\nNgày đi: '+d+'\nGiờ: '+(document.getElementById('time')?.value||'Chưa chọn')+'\nSố khách: '+(document.getElementById('guests')?.value||'1');copyText(t);window.location.href=ZALO;return false;}
function filterRoutes(){const q=norm(document.getElementById('q')?.value);document.querySelectorAll('[data-route]').forEach(x=>{x.style.display=(!q||norm(x.dataset.route).includes(q))?'':'none';});}
function filterRating(v){document.querySelectorAll('.op[data-rating]').forEach(a=>{const r=parseFloat(a.dataset.rating||'0');let show=v==='all'||(v==='4.5'&&r>=4.5)||(v==='4.0'&&r>=4&&r<4.5)||(v==='3.1'&&r>=3.1&&r<4);a.style.display=show?'':'none';});document.querySelectorAll('.filter-btn').forEach(b=>b.classList.toggle('active',b.dataset.filter===v));}
function routeDirectSearch(from,to){const page=findRoute(from,to);if(page){window.location.assign(routeUrl(page));return true;}return false;}
document.addEventListener('DOMContentLoaded',()=>{
 const f=document.getElementById('from'),t=document.getElementById('to');
 if(f&&t){f.addEventListener('change',updateDestinations);updateDestinations();}
 document.querySelectorAll('.filter-btn').forEach(b=>b.addEventListener('click',()=>filterRating(b.dataset.filter)));
 const params=new URLSearchParams(window.location.search),fromParam=params.get('from'),toParam=params.get('to');
 if(fromParam&&toParam){routeDirectSearch(fromParam,toParam);}
});
