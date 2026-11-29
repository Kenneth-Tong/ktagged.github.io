const S = window.SITE, $ = (s, r = document) => r.querySelector(s);
const hue = i => 205 + (i * 14) % 40;
const cover = c => c.photos[0] ? `images/${c.id}/${c.photos[0]}` : null;
document.querySelectorAll('[data-name]').forEach(e => e.textContent = S.name);
document.querySelectorAll('.yr').forEach(e => e.textContent = new Date().getFullYear());
const mb = $('.menu-btn'), nav = $('nav');
mb?.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
const cardHTML = (c, i, tag = 'a') => `<${tag} class="card" ${tag === 'a' ? 'href="collections.html#' + c.id + '"' : 'type="button" data-id="' + c.id + '"'} style="--h:${hue(i)}">
 <div class="thumb">${cover(c) ? `<img src="${cover(c)}" alt="${c.title} cover photo" loading="lazy">` : `<div class="ph">Photos coming soon</div>`}</div>
 <div class="meta">${c.title}<small>${c.date} · ${S.packages.find(p => p.id === c.category)?.label || ''}</small></div></${tag}>`;

// HOME
const rail = $('#rail');
if (rail) {
  rail.innerHTML = S.collections.map((c, i) => cardHTML(c, i)).join('');
  const step = () => rail.clientWidth * .8;
  $('#prev').onclick = () => rail.scrollBy({ left: -step(), behavior: 'smooth' });
  $('#next').onclick = () => rail.scrollBy({ left: step(), behavior: 'smooth' });
  $('#prices').innerHTML = S.packages.map(p => `<a class="price" href="bookings.html?type=${p.id}"><h3>${p.label}</h3><b>${p.price}</b><small>${p.time}</small><p>${p.blurb}</p><span class="go">Book ${p.label.toLowerCase()}</span></a>`).join('');
}

// COLLECTIONS
const cg = $('#cgrid');
if (cg) {
  const chips = $('#chips'), dlg = $('#album'), lb = $('#lb');
  let cur = 'all', set = [], idx = 0;
  chips.innerHTML = [{ id: 'all', label: 'All' }, ...S.packages].map(p => `<button class="chip" data-f="${p.id}" aria-pressed="${p.id === 'all'}">${p.label}</button>`).join('');
  const draw = () => { cg.innerHTML = S.collections.filter(c => cur === 'all' || c.category === cur).map((c, i) => cardHTML(c, i, 'button')).join('') || '<p>No collections here yet.</p>'; };
  chips.onclick = e => { const b = e.target.closest('.chip'); if (!b) return; cur = b.dataset.f; chips.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); };
  const open = id => {
    const c = S.collections.find(x => x.id === id); if (!c) return;
    $('#at').textContent = c.title; set = c.photos.map(p => `images/${c.id}/${p}`);
    $('#ab').innerHTML = `<p>${c.blurb}</p>` + (set.length ? `<div class="photos">${set.map((s, i) => `<button data-i="${i}" aria-label="View photo ${i + 1} of ${set.length}"><img src="${s}" alt="${c.title}, photo ${i + 1}" loading="lazy"></button>`).join('')}</div>` : `<div class="empty"><b>No photos yet.</b> Add image files to <code>images/${c.id}/</code> and list their names in <code>data.js</code>.</div>`);
    dlg.showModal(); history.replaceState(null, '', '#' + id);
  };
  cg.onclick = e => { const b = e.target.closest('.card'); if (b) open(b.dataset.id); };
  $('#close').onclick = () => dlg.close();
  const show = n => { idx = (n + set.length) % set.length; $('#lbimg').src = set[idx]; $('#lbn').textContent = `${idx + 1} / ${set.length}`; };
  $('#ab').onclick = e => { const b = e.target.closest('button[data-i]'); if (b) { show(+b.dataset.i); lb.showModal(); } };
  $('#lprev').onclick = () => show(idx - 1); $('#lnext').onclick = () => show(idx + 1); $('#lclose').onclick = () => lb.close();
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
  draw(); if (location.hash) open(location.hash.slice(1));
}

// BOOKINGS
const form = $('#book');
if (form) {
  const T = $('#types');
  T.innerHTML = S.packages.map((p, i) => `<label><input type="radio" name="type" value="${p.id}" ${i ? '' : 'required'}><b>${p.label}</b><small>${p.price} · ${p.time}</small></label>`).join('');
  const q = new URLSearchParams(location.search).get('type');
  const sync = () => { const v = form.type.value; document.querySelectorAll('.extra').forEach(x => x.classList.toggle('show', x.dataset.for.split(' ').includes(v))); };
  if (q) { const r = T.querySelector(`input[value="${q}"]`); if (r) r.checked = true; }
  T.addEventListener('change', sync); sync();
  form.addEventListener('submit', async e => {
    e.preventDefault(); const st = $('#status'), d = Object.fromEntries(new FormData(form));
    if (S.formEndpoint) {
      try { const r = await fetch(S.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        if (!r.ok) throw 0; form.reset(); sync(); st.textContent = 'Thank you! Your request was sent. You will hear back within 2 business days.';
      } catch { st.textContent = `Something went wrong. Please email ${S.email} directly.`; }
    } else {
      const body = Object.entries(d).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
      location.href = `mailto:${S.email}?subject=${encodeURIComponent('Booking request: ' + d.type)}&body=${encodeURIComponent(body)}`;
      st.textContent = 'Your email app should open with your request. Press send to finish.';
    }
  });
}
