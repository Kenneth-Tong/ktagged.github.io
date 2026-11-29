/* K.Tagged Photography Studio: site behavior. Edit your content in data.js, not here. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pkg=id=>PACKAGES.find(p=>p.id===id)||PACKAGES[0];
const money=p=>'$'+p.price+(p.unit?`<small>${p.unit}</small>`:'');
const im=p=>`<img src="${esc(p.src)}" alt="${esc(p.title)}" loading="lazy" onerror="this.remove()">`;
const saved=()=>{try{return JSON.parse(localStorage.getItem('kt_photos')||'[]')}catch{return[]}};
let photos=[...saved(),...PHOTOS];
const qs=new URLSearchParams(location.search);

/* ---------- every page ---------- */
const menu=$('.menu');
menu.onclick=()=>{const o=$('#nav').classList.toggle('open');menu.setAttribute('aria-expanded',o)};
$('#yr').textContent=new Date().getFullYear();
$('#mail').href='mailto:'+EMAIL;
$('#ig').hidden=!INSTAGRAM;if(INSTAGRAM)$('#ig').href=INSTAGRAM;

/* ---------- home page ---------- */
const stage=$('#stage');
if(stage){
 let hi=0,auto=!matchMedia('(prefers-reduced-motion:reduce)').matches;
 const f=photos.filter(p=>p.featured).slice(0,4),L=f.length?f:photos.slice(0,4);
 stage.innerHTML=L.map((p,i)=>`<figure class="slide${i?'':' on'}">${im(p)}<figcaption><b>${esc(p.title)}</b><span>${esc(p.note||pkg(p.album).name)}</span></figcaption></figure>`).join('')+
 `<div class="ctl">${L.map((p,i)=>`<button class="dot" aria-label="Show photo ${i+1}" aria-current="${!i}"></button>`).join('')}<button class="pause">${auto?'Pause':'Play'}</button></div>`;
 const go=i=>{hi=i;$$('.slide').forEach((s,j)=>s.classList.toggle('on',j===i));$$('.dot').forEach((d,j)=>d.setAttribute('aria-current',j===i))};
 stage.onclick=e=>{const d=e.target.closest('.dot');if(d)go($$('.dot').indexOf(d));if(e.target.closest('.pause')){auto=!auto;e.target.textContent=auto?'Pause':'Play'}};
 setInterval(()=>auto&&go((hi+1)%L.length),5500);

 const rail=$('#rail');
 rail.innerHTML=PACKAGES.map(p=>{const ps=photos.filter(x=>x.album===p.id);return `<a class="card" href="collections.html?album=${p.id}"><div class="th">${ps[0]?im(ps[0]):''}<span class="n">${ps.length} photos</span></div><h3>${p.name}</h3><p>${p.blurb}</p></a>`}).join('');
 $('#prev').onclick=()=>rail.scrollBy({left:-rail.clientWidth*.8,behavior:'smooth'});
 $('#next').onclick=()=>rail.scrollBy({left:rail.clientWidth*.8,behavior:'smooth'});
 rail.onscroll=()=>{const m=rail.scrollWidth-rail.clientWidth;$('#prog').style.width=(20+(m?rail.scrollLeft/m*80:80))+'%'};
 $('#pk').innerHTML=PACKAGES.map(p=>`<div class="pc"><h3>${p.name}</h3><div class="pr">${money(p)}</div><p><b>${p.time}</b> &bull; ${p.inc}</p><p>${p.blurb}</p><a class="btn sm" href="bookings.html?type=${p.id}">Book ${p.name.toLowerCase()}</a></div>`).join('');
 if(ABOUT_PHOTO)$('#ap').innerHTML=`<img src="${esc(ABOUT_PHOTO)}" alt="Kenneth Tong">`;
}

/* ---------- collections page ---------- */
const mas=$('#mas');
if(mas){
 let cur=PACKAGES.some(p=>p.id===qs.get('album'))?qs.get('album'):'all',list=[],li=0;
 const work=()=>{
  $('#chips').innerHTML=[{id:'all',name:'All'},...PACKAGES].map(p=>`<button class="chip" data-f="${p.id}" aria-pressed="${p.id===cur}">${p.name} (${p.id==='all'?photos.length:photos.filter(x=>x.album===p.id).length})</button>`).join('');
  list=photos.filter(p=>cur==='all'||p.album===cur);
  mas.innerHTML=list.length?list.map((p,i)=>`<button data-i="${i}" aria-label="Open ${esc(p.title)}">${im(p)}<span>${esc(p.title)}</span></button>`).join(''):'<p class="mut">No photos in this album yet. Use Add photos to preview one.</p>';
 };
 $('#chips').onclick=e=>{const c=e.target.closest('[data-f]');if(c){cur=c.dataset.f;work();history.replaceState(null,'',cur==='all'?'collections.html':'?album='+cur)}};
 mas.onclick=e=>{const b=e.target.closest('[data-i]');if(b)lb(+b.dataset.i)};
 const dlg=$('#lb');
 function lb(i){li=(i+list.length)%list.length;const p=list[li];$('#lbi').src=p.src;$('#lbi').alt=p.title;$('#lbt').textContent=p.title;$('#lbn').textContent=`${pkg(p.album).name} \u2022 ${li+1} of ${list.length}`;if(!dlg.open)dlg.showModal()}
 $('#lp').onclick=()=>lb(li-1);$('#ln').onclick=()=>lb(li+1);$('#lc').onclick=()=>dlg.close();
 $('#lbk').onclick=()=>{location.href='bookings.html?type='+list[li].album};
 dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')lb(li-1);if(e.key==='ArrowRight')lb(li+1)});
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

 /* add photos: saved in this browser only (preview) */
 const up=$('#up');
 $('#ua').innerHTML=PACKAGES.map(p=>`<option value="${p.id}">${p.name}</option>`).join('');
 $('#addbtn').onclick=()=>up.showModal();$('#uc').onclick=()=>up.close();
 $('#ux').onclick=()=>{localStorage.removeItem('kt_photos');photos=[...PHOTOS];up.close();work()};
 const shrink=f=>createImageBitmap(f).then(b=>{const s=Math.min(1,1400/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*s;c.height=b.height*s;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.8)});
 $('#uf').onsubmit=async e=>{e.preventDefault();const a=$('#ua').value,add=[];
  for(const f of $('#uf2').files)add.push({album:a,title:f.name.replace(/\.[^.]+$/,''),note:'Added',src:await shrink(f)});
  try{localStorage.setItem('kt_photos',JSON.stringify([...add,...saved()]))}catch{alert('Browser storage is full. Remove added photos or add fewer.');return}
  photos=[...add,...photos];cur=a;e.target.reset();up.close();work()};
 work();
}

/* ---------- bookings page ---------- */
const bf=$('#bf');
if(bf){
 $('#types').innerHTML=PACKAGES.map((p,i)=>`<label><input type="radio" name="type" value="${p.id}"${i?'':' checked'}>${p.name}<small>$${p.price}${p.unit||''} &bull; ${p.time}</small></label>`).join('');
 const t=qs.get('type');if(PACKAGES.some(p=>p.id===t))bf.querySelector(`input[value="${t}"]`).checked=true;
 const sync=()=>{
  const p=pkg(bf.type.value),hrs=Math.max(1,+(bf.hours&&bf.hours.value)||1),tot=p.unit?p.price*hrs:p.price;
  $$('.x').forEach(x=>x.classList.toggle('on',x.dataset.for.split(' ').includes(p.id)));
  $('#sum').innerHTML=`<h3>${p.name}</h3><big>$${tot}</big><p class="mut">${p.unit?`${hrs} hr${hrs>1?'s':''} at $${p.price}/hr`:p.time}</p><ul><li>${p.inc}</li><li>48-hour gallery delivery</li><li>Private download link</li><li>No payment due today</li></ul>`;
 };
 bf.addEventListener('input',sync);
 bf.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(bf)),st=$('#st');
  if(FORM_ENDPOINT){try{const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{Accept:'application/json'},body:new FormData(bf)});if(!r.ok)throw 0;bf.reset();sync();st.textContent='Thank you! Your request was sent. I will reply within 2 business days.'}catch{st.textContent='Something went wrong. Please email '+EMAIL+' directly.'}}
  else{location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Booking request: '+pkg(d.type).name)}&body=${encodeURIComponent(Object.entries(d).filter(x=>x[1]).map(x=>x.join(': ')).join('\n'))}`;st.textContent='Your email app should open with your request. Press send to finish.'}};
 $('#d').min=new Date().toISOString().slice(0,10);
 sync();
}
