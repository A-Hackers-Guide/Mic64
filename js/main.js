(function () {
  const A = window.Mic64Audio;
  const HW = window.Mic64HW;
  const Catalog = window.Mic64Catalog;

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  let selected = 0;

  // --- particle field ---
  const canvas = $('#field');
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, parts = [];
  function sizeCanvas() {
    W = canvas.width = window.innerWidth * devicePixelRatio;
    H = canvas.height = window.innerHeight * devicePixelRatio;
  }
  function seedParts(n = 80) {
    parts = Array.from({ length: n }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      z: Math.random() * 1 + 0.2,
      v: Math.random() * 0.4 + 0.08,
      s: Math.random() * 1.6 + 0.4,
    }));
  }
  function tickField() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(158,255,0,0.6)';
    for (const p of parts) {
      p.y += p.v * p.z;
      if (p.y > H) { p.y = -4; p.x = Math.random() * W; }
      ctx.globalAlpha = 0.18 + 0.4 * p.z;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.s * devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tickField);
  }
  window.addEventListener('resize', () => { sizeCanvas(); seedParts(); });
  sizeCanvas(); seedParts(); tickField();

  // --- pre-boot flow ---
  setTimeout(() => {
    $('#pre-boot').classList.add('hidden');
    document.body.classList.remove('booting');
    const picker = $('#picker');
    picker.classList.remove('hidden');
    picker.setAttribute('aria-hidden', 'false');
    A && A.sfxConfirm && A.sfxConfirm();
    runDetect();
  }, 2800);

  async function runDetect() {
    const r = await HW.detect();
    $('#spec-cores').textContent = r.cores + ' cores';
    $('#spec-mem').textContent = r.mem ? r.mem + ' GB' : 'n/a';
    $('#spec-webgl').textContent = r.webgl ? 'OK' : 'NO';
    $('#spec-gpu').textContent = (r.webglRenderer || 'unknown').slice(0, 24) + (r.webglRenderer && r.webglRenderer.length > 24 ? '…' : '');
    $('#spec-bench').textContent = r.bench + ' u';
    renderTiles();
  }

  function renderTiles() {
    const rail = $('#rail');
    rail.innerHTML = '';
    Catalog.forEach((c, i) => {
      const v = HW.verdict(c.id);
      const canRunUI = v.ui === 'good';
      const badgeClass = canRunUI && v.apps === 'good' ? '' : (canRunUI ? 'mid' : 'weak');
      const badgeText = v.emu === 'good' ? 'FULL' : v.apps === 'good' ? 'APPS' : v.ui === 'good' ? 'UI ONLY' : 'LOW-SPEC';
      const el = document.createElement('div');
      el.className = 'tile' + (i === 0 ? ' active' : '');
      el.style.setProperty('--tint', c.tint);
      el.tabIndex = 0;
      el.dataset.id = c.id;
      el.innerHTML = `
        <div class="hd">
          <div class="year">${c.year}</div>
          <div class="name">${c.name}</div>
        </div>
        <div class="vis">${c.svg}</div>
        <div class="meta">
          <span>${c.full}</span>
          <span class="badge ${badgeClass}">${badgeText}</span>
        </div>
      `;
      el.addEventListener('mouseenter', () => { A && A.sfxHover(); select(i, false); });
      el.addEventListener('focus', () => select(i, false));
      el.addEventListener('click', () => { select(i, true); power(); });
      rail.appendChild(el);
    });
    select(0, false);
  }

  function select(i, playSelect) {
    selected = (i + Catalog.length) % Catalog.length;
    const c = Catalog[selected];
    $$('.tile').forEach((t, idx) => t.classList.toggle('active', idx === selected));
    const t = $$('.tile')[selected];
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    // description
    $('#desc-name').textContent = c.full.toUpperCase();
    $('#desc-copy').innerHTML = `${c.tagline} <small style="opacity:.7">— ${c.highlights.join(' · ')}</small>`;
    const v = HW.verdict(c.id);
    tagVerdict('ui', v.ui);
    tagVerdict('apps', v.apps);
    tagVerdict('emu', v.emu);
    $('#power').disabled = v.ui !== 'good';
    if (playSelect) A && A.sfxSelect();
  }
  function tagVerdict(key, val) {
    const el = $('#ver-' + key);
    el.classList.remove('good','ok','bad');
    el.classList.add(val);
    el.querySelector('b').textContent =
      val === 'good' ? 'OK' : val === 'ok' ? 'LOW' : 'NO';
  }

  // --- nav ---
  document.addEventListener('keydown', e => {
    if (!$('#picker').classList.contains('hidden') && $('#settings').classList.contains('hidden')) {
      if (e.key === 'ArrowRight') { select(selected + 1, true); }
      else if (e.key === 'ArrowLeft') { select(selected - 1, true); }
      else if (e.key === 'Enter') { power(); }
    } else if (!$('#settings').classList.contains('hidden')) {
      if (e.key === 'Escape') closeSettings();
    }
  });
  document.querySelector('.rail-nav.prev').addEventListener('click', () => select(selected - 1, true));
  document.querySelector('.rail-nav.next').addEventListener('click', () => select(selected + 1, true));

  // --- power on → launching → navigate ---
  function power() {
    const c = Catalog[selected];
    const v = HW.verdict(c.id);
    if (v.ui !== 'good') { A && A.sfxError(); return; }
    A && A.sfxPowerOn();
    const lp = $('#launching');
    lp.classList.remove('hidden');
    $('.launch-msg', lp).textContent = 'LOADING ' + c.full.toUpperCase();
    setTimeout(() => {
      const target = `consoles/${c.id}.html`;
      window.location.href = target;
    }, 1900);
  }
  $('#power').addEventListener('click', power);
  $('#rescan').addEventListener('click', async () => {
    const chip = $('#rescan');
    chip.innerHTML = '<span class="chip-dot"></span> RESCANNING';
    A && A.sfxBlip();
    await runDetect();
    chip.innerHTML = '<span class="chip-dot"></span> HARDWARE READY';
  });

  // --- settings modal ---
  const mod = $('#settings');
  function openSettings() {
    mod.classList.remove('hidden');
    renderExportGrid();
  }
  function closeSettings() { mod.classList.add('hidden'); A && A.sfxBack(); }
  $('#open-settings').addEventListener('click', () => { A && A.sfxSelect(); openSettings(); });
  mod.addEventListener('click', e => { if (e.target.dataset.close === '' || e.target === mod) closeSettings(); });
  mod.querySelector('.close').addEventListener('click', closeSettings);

  $('#opt-audio').addEventListener('change', e => A && A.setEnabled(e.target.checked));
  $('#opt-vol').addEventListener('input', e => A && A.setVolume(e.target.value / 100));

  function renderExportGrid() {
    const g = $('#export-grid');
    g.innerHTML = '';
    Catalog.forEach(c => {
      const b = document.createElement('button');
      b.className = 'exp-btn';
      b.innerHTML = `<span>${c.full}</span><small>${c.year} ↓</small>`;
      b.addEventListener('click', async () => {
        A && A.sfxSelect();
        b.innerHTML = `<span>Building…</span><small>…</small>`;
        try {
          await window.Mic64Export.single(c.id);
          b.innerHTML = `<span>${c.full}</span><small>DONE ✓</small>`;
        } catch (err) {
          b.innerHTML = `<span>${c.full}</span><small>ERR</small>`;
          console.error(err);
        }
      });
      g.appendChild(b);
    });
  }
})();
