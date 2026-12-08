/* Kerangka halaman RPL UAS Belajar: topbar, sidebar, tema, progres belajar. */
(function () {
  'use strict';
  const NAV = [
    { id: 'dasar',      file: 'materi/01-dasar-proses-kebutuhan.html', title: 'Dasar RPL, Proses & SKPL',   sub: 'Bab 1 · SDLC, model proses, SKPL, EARS' },
    { id: 'analisis',   file: 'materi/02-pemodelan-analisis.html',     title: 'Pemodelan Analisis',         sub: 'Bab 2 · Use Case, Skenario, BCE, DFD/ERD' },
    { id: 'arsitektur', file: 'materi/03-arsitektur-prinsip-desain.html', title: 'Arsitektur, Desain & UI', sub: 'Bab 3 · Mutu, ADR, kohesi/coupling, UI' },
    { id: 'interaksi',  file: 'materi/04-diagram-interaksi-detail.html',  title: 'Interaksi, Detail & Deploy', sub: 'Bab 4 · Sekuens, Kolaborasi, Kelas, Komponen' },
    { id: 'testing',    file: 'materi/05-pengujian-sqa-sple.html',     title: 'Pengujian, SQA & SPLE',      sub: 'Bab 5 · V&V, Black/White-Box, SQA, SPLE' },
    { id: 'scm',        file: 'materi/06-scm-git-manajemen-web.html',  title: 'SCM, Git, Proyek & Web',     sub: 'Bab 6 · SCM, Git, Brooks Law, WebEng, CBSE' },
    { id: 'kasus',      file: 'materi/07-studi-kasus-bundel-uas.html', title: 'Bedah Studi Kasus UAS',      sub: 'Bab 7 · Forum 2026, FRS, ATM, KOMIKU, SITOKO' }
  ];
  const root = document.body.dataset.root || '';
  const page = document.body.dataset.page || 'home';
  const PREFIX = 'rpl:';
  const store = {
    get(k, d) {
      const key = k.startsWith(PREFIX) ? k : PREFIX + k;
      try { return JSON.parse(localStorage.getItem(key)) ?? d; } catch (e) { return d; }
    },
    set(k, v) {
      const key = k.startsWith(PREFIX) ? k : PREFIX + k;
      try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {}
    }
  };
  window.RPLStore = store;
  window.RPLNav = NAV;

  // tema
  const saved = store.get('rpl:theme', null);
  if (saved) document.documentElement.dataset.theme = saved;

  const content = document.createElement('article');
  while (document.body.firstChild && document.body.firstChild.tagName !== 'SCRIPT') content.appendChild(document.body.firstChild);
  const inner = content.querySelector(':scope > article');
  const articleEl = inner || content;

  const done = store.get('rpl:done', {});
  const bar = document.createElement('div'); bar.className = 'progress';
  const top = document.createElement('header'); top.className = 'topbar';
  top.innerHTML = '<button class="iconbtn" id="menuBtn" aria-label="Menu">☰</button>' +
    '<a class="brand" href="' + root + 'index.html">RPL <span>UAS</span> Belajar</a><span class="sp"></span>' +
    '<a class="iconbtn" style="text-decoration:none" href="' + root + 'lab.html">Lab</a>' +
    '<a class="iconbtn" style="text-decoration:none" href="' + root + 'latihan.html">Latihan</a>' +
    '<button class="iconbtn" id="themeBtn" aria-label="Ganti tema">◐</button>';

  const side = document.createElement('nav'); side.className = 'side';
  let s = '<h4>Materi</h4>';
  NAV.forEach((n, i) => {
    s += '<a href="' + root + n.file + '" class="' + (n.id === page ? 'cur ' : '') + (done[n.id] ? 'done' : '') + '"><span>' +
      '<b>' + (i + 1) + '. ' + n.title + '</b><br><small style="color:var(--muted)">' + n.sub + '</small></span><span class="tick">✔</span></a>';
  });
  s += '<h4>Alat bantu</h4><a href="' + root + 'lab.html" class="' + (page === 'lab' ? 'cur' : '') + '">Lab simulator</a>' +
       '<a href="' + root + 'latihan.html" class="' + (page === 'latihan' ? 'cur' : '') + '">Latihan &amp; kuis</a>' +
       '<a href="' + root + 'index.html" class="' + (page === 'home' ? 'cur' : '') + '">Beranda &amp; strategi UAS</a>';
  side.innerHTML = s;

  const shell = document.createElement('div'); shell.className = 'shell';
  const main = document.createElement('main');
  main.appendChild(articleEl);
  shell.append(side, main);
  document.body.prepend(bar, top, shell);

  const idx = NAV.findIndex(n => n.id === page);
  if (idx >= 0) {
    const mk = document.createElement('div');
    mk.className = 'markdone';
    mk.innerHTML = '<input type="checkbox" id="doneChk" style="width:20px;height:20px"> <label for="doneChk"><b>Tandai bab ini selesai dipelajari</b> (tersimpan di browser ini)</label>';
    articleEl.appendChild(mk);
    const chk = mk.querySelector('input'); chk.checked = !!done[page];
    chk.onchange = () => {
      done[page] = chk.checked; store.set('rpl:done', done);
      side.querySelector('a.cur').classList.toggle('done', chk.checked);
    };
    const pg = document.createElement('div'); pg.className = 'pager';
    pg.innerHTML = (idx > 0 ? '<a href="' + root + NAV[idx - 1].file + '">← ' + NAV[idx - 1].title + '</a>' : '<span></span>') +
      (idx < NAV.length - 1 ? '<a href="' + root + NAV[idx + 1].file + '">' + NAV[idx + 1].title + ' →</a>' : '<a href="' + root + 'latihan.html">Latihan soal →</a>');
    articleEl.appendChild(pg);
  }

  document.getElementById('menuBtn').onclick = () => side.classList.toggle('open');
  side.addEventListener('click', e => { if (e.target.closest('a')) side.classList.remove('open'); });
  document.getElementById('themeBtn').onclick = () => {
    const cur = document.documentElement.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const nx = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nx; store.set('rpl:theme', nx);
  };
  addEventListener('scroll', () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%';
  }, { passive: true });
})();
