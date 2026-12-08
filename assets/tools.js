/* Simulator interaktif RPL. Dipasang ke <div class="tool" data-tool="nama"> */
(function () {
  'use strict';
  const A = window.RPLAlgos;
  if (!A) return;
  const $ = (r, s) => r.querySelector(s.replace(/#(\w+)/g, '[data-i="$1"]'));
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const fld = (id, label, val, type) => '<div><label for="' + id + '">' + label + '</label><input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(val) + '"></div>';

  const T = {};

  /* ---------- 1. Cyclomatic Complexity ---------- */
  T.cyclomatic = {
    title: 'Kalkulator Cyclomatic Complexity V(G) — White-Box Basis Path',
    html: () => '<div class="row">' +
      fld('e', 'Jumlah Edge (E)', 11, 'number') +
      fld('n', 'Jumlah Node (N)', 9, 'number') +
      fld('p', 'Jumlah Predicate Node (P)', 3, 'number') +
      '</div><button class="btn">Hitung V(G)</button><div class="out"></div>',
    run(root) {
      const e = +$(root, '#e').value, n = +$(root, '#n').value, p = $(root, '#p').value;
      const r = A.cyclomaticComplexity(e, n, p);
      let h = '<div class="formula">V(G) = E − N + 2 = ' + r.edges + ' − ' + r.nodes + ' + 2 = ' + r.vGraph +
        (r.vPred !== null ? '\nV(G) = P + 1     = ' + r.predicates + ' + 1 = ' + r.vPred : '') + '</div>';
      h += '<p><span class="pill ' + r.riskClass + '">V(G) = ' + r.value + '</span> ' +
        '<span class="pill">Minimal ' + r.minTestPaths + ' jalur uji independen</span> ' +
        '<span class="pill ' + r.riskClass + '">' + esc(r.risk) + '</span></p>';
      if (!r.consistent) {
        h += '<div class="box bad"><span class="t">Periksa graf aliran kontrol</span>Hasil E−N+2 (' + r.vGraph + ') berbeda dengan P+1 (' + r.vPred + '). Pastikan setiap predicate node tepat bercabang 2 (pecah kondisi majemuk <code>AND/OR</code> menjadi dua node).</div>';
      }
      h += '<p style="color:var(--muted);font-size:.9rem">' + esc(r.advice) + '</p>';
      $(root, '.out').innerHTML = h;
    }
  };

  /* ---------- 2. Equivalence Partitioning & BVA ---------- */
  T.bva = {
    title: 'Generator Equivalence Partitioning & Boundary Value Analysis (BVA)',
    html: () => '<div class="row">' +
      fld('fn', 'Nama field / input', 'Jumlah SKS') +
      fld('mn', 'Batas minimum (valid)', 1, 'number') +
      fld('mx', 'Batas maksimum (valid)', 24, 'number') +
      fld('st', 'Step (kenaikan)', 1, 'number') +
      '</div><button class="btn">Buat Kasus Uji</button><div class="out"></div>',
    run(root) {
      const r = A.generateBVA($(root, '#mn').value, $(root, '#mx').value, $(root, '#st').value, $(root, '#fn').value);
      if (r.error) { $(root, '.out').innerHTML = '<div class="box bad">' + esc(r.error) + '</div>'; return; }
      let h = '<p><b>Titik uji BVA (7 nilai):</b> <span class="mem">' +
        r.points.map(p => '<span class="' + (p.valid ? 'used' : '') + '">' + esc(p.label) + ': <b>' + p.val + '</b></span>').join('') +
        '</span></p>';
      h += '<h4>1) Kelas Partisi Ekuivalensi (EP)</h4><table><tr><th>Partisi</th><th>Rentang</th><th>Contoh</th><th>Hasil Diharapkan</th></tr>' +
        r.partitions.map(p => '<tr><td><b>' + esc(p.name) + '</b></td><td>' + esc(p.range) + '</td><td>' + p.sample + '</td><td>' + esc(p.expected) + '</td></tr>').join('') + '</table>';
      h += '<h4>2) Tabel Kasus Uji Siap Tulis (UAS)</h4><table><tr><th>ID</th><th>Teknik</th><th>Masukan</th><th>Status</th><th>Keluaran yang Diharapkan</th></tr>' +
        r.testCases.map(tc => '<tr><td><b>' + tc.id + '</b></td><td>' + esc(tc.technique) + '</td><td>' + esc(tc.input) + '</td><td class="' + (tc.valid ? 'h' : 'f') + '">' + (tc.valid ? 'Valid' : 'Invalid') + '</td><td>' + esc(tc.expected) + '</td></tr>').join('') + '</table>';
      $(root, '.out').innerHTML = h;
    }
  };

  /* ---------- 3. Git Workflow Simulator ---------- */
  T.gitsim = {
    title: 'Simulator Git Workflow (Clone · Edit · Add · Commit · Branch · Merge · Push · Pull)',
    html: () => '<div class="row">' +
      fld('arg', 'Argumen opsional (nama berkas / pesan commit / nama cabang)', 'fitur-forum') +
      '</div><div class="btnrow">' +
      '<button class="btn" data-cmd="clone">git clone</button>' +
      '<button class="btn ghost" data-cmd="edit">edit file</button>' +
      '<button class="btn ghost" data-cmd="add">git add</button>' +
      '<button class="btn ghost" data-cmd="commit">git commit</button>' +
      '<button class="btn ghost" data-cmd="branch">git branch</button>' +
      '<button class="btn ghost" data-cmd="checkout">git checkout</button>' +
      '<button class="btn ghost" data-cmd="merge">git merge</button>' +
      '<button class="btn ghost" data-cmd="push">git push</button>' +
      '<button class="btn ghost" data-cmd="pull">git pull</button>' +
      '<button class="btn ghost" data-cmd="reset">Reset</button>' +
      '</div><div class="out"></div>',
    after(root) {
      root._gitState = A.createGitState();
      root.querySelectorAll('[data-cmd]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cmd = btn.dataset.cmd;
          const arg = $(root, '#arg').value;
          const useArg = (cmd === 'branch' || cmd === 'checkout' || cmd === 'merge') ? arg : (cmd === 'edit' ? '' : (cmd === 'commit' ? '' : arg));
          root._gitState = A.gitSimStep(root._gitState, cmd, useArg);
          T.gitsim.render(root);
        });
      });
    },
    render(root) {
      const s = root._gitState || A.createGitState();
      const headCommits = s.cloned ? (s.branches[s.branch] || []) : [];
      const remCommits = s.remote[s.branch] || s.remote.main || [];
      let h = '<p><span class="pill ' + (s.cloned ? 'good' : 'warn') + '">' + (s.cloned ? 'Repo Lokal Aktif' : 'Belum di-clone') + '</span> ' +
        '<span class="pill">HEAD → ' + esc(s.branch) + '</span> ' +
        '<span class="pill">Cabang lokal: ' + esc(Object.keys(s.branches).join(', ')) + '</span></p>';
      h += '<div class="git-grid">' +
        '<div class="git-col"><h5>Working Directory</h5>' + (s.working.length ? s.working.map(x => '<code>' + esc(x) + '</code>').join('<br>') : '<small style="color:var(--muted)">bersih</small>') + '</div>' +
        '<div class="git-col"><h5>Staging Area (Index)</h5>' + (s.staged.length ? s.staged.map(x => '<code>' + esc(x) + '</code>').join('<br>') : '<small style="color:var(--muted)">kosong</small>') + '</div>' +
        '<div class="git-col"><h5>Local Repo (' + esc(s.branch) + ')</h5>' + (headCommits.length ? headCommits.map(x => '<div>• ' + esc(x) + '</div>').join('') : '<small style="color:var(--muted)">belum clone</small>') + '</div>' +
        '<div class="git-col"><h5>Remote (origin/' + esc(s.branch) + ')</h5>' + (remCommits.length ? remCommits.map(x => '<div>• ' + esc(x) + '</div>').join('') : '<small style="color:var(--muted)">belum ada di remote</small>') + '</div>' +
        '</div>';
      h += '<div class="formula">' + s.log.slice(-5).map(esc).join('\n') + '</div>';
      $(root, '.out').innerHTML = h;
    },
    run(root) {
      if (!root._gitState) root._gitState = A.createGitState();
      T.gitsim.render(root);
    }
  };

  /* ---------- 4. BCE Classifier & Design Checker ---------- */
  T.designcheck = {
    title: 'Klasifikasi Stereotipe (BCE & Wirfs-Brock) + Cek Mutu Desain',
    html: () => '<b>1) Klasifikasi Kelas Analisis</b><div class="row">' +
      fld('cn', 'Nama kelas', 'LayananSirkulasi') +
      fld('cr', 'Tanggung jawab utama', 'Mengatur alur peminjaman buku dan mengoordinasikan validasi') +
      '</div><b style="display:block;margin-top:12px">2) Checklist Kohesi, Coupling &amp; Penyembunyian Informasi</b><div class="row">' +
      fld('rc', 'Jumlah tanggung jawab terpisah', 1, 'number') +
      fld('fo', 'Fan-out (modul yang dipakai)', 3, 'number') +
      fld('fi', 'Fan-in (pemakai modul ini)', 2, 'number') +
      fld('pa', 'Atribut publik (+)', 0, 'number') +
      '</div><div class="row" style="margin-top:8px">' +
      '<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="lt" style="width:auto"> Antarmuka bocorkan teknologi (mis. kirimSurel)</label>' +
      '<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="sl" style="width:auto"> Melompati lapisan / panah ke atas</label>' +
      '<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="cy" style="width:auto"> Ada kebergantungan melingkar (cycle)</label>' +
      '</div><button class="btn">Evaluasi</button><div class="out"></div>',
    run(root) {
      const c = A.classifyBCE($(root, '#cn').value, $(root, '#cr').value);
      const d = A.evaluateDesign({
        responsibilities: $(root, '#rc').value,
        fanOut: $(root, '#fo').value,
        fanIn: $(root, '#fi').value,
        publicAttrs: $(root, '#pa').value,
        leaksTech: $(root, '#lt').checked,
        skipsLayer: $(root, '#sl').checked,
        hasCycle: $(root, '#cy').checked
      });
      let h = '<div class="box key"><span class="t">Hasil Klasifikasi: ' + esc(c.className) + '</span>' +
        '<p><span class="pill">BCE: ' + esc(c.bce) + '</span> <span class="pill">Wirfs-Brock: ' + esc(c.wirfs) + '</span> <span class="pill">Lapisan: ' + esc(c.layer) + '</span></p>' +
        '<p>' + esc(c.reason) + '</p></div>';
      h += '<div class="box ' + (d.gradeClass === 'good' ? 'ok' : d.gradeClass === 'warn' ? 'exam' : 'bad') + '">' +
        '<span class="t">Skor Mutu Desain: ' + d.score + '/100 — ' + esc(d.grade) + '</span><ul>' +
        d.reasons.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>';
      $(root, '.out').innerHTML = h;
    }
  };

  /* ---------- 5. Studi Kasus Blueprint Builder ---------- */
  T.casestudy = {
    title: 'Blueprint Studi Kasus Bundel Soal UAS (2006–2026)',
    html: () => '<div class="row"><div><label for="cs">Pilih studi kasus Bundel Soal UAS</label><select id="cs">' +
      '<option value="forum">Forum Diskusi Olahraga (UAS 2025/2026)</option>' +
      '<option value="frs">FRS Online / Pendaftaran Ulang (UAS 2007/2009/2011)</option>' +
      '<option value="atm">Mesin ATM (UAS 2006/2007)</option>' +
      '<option value="komiku">KOMIKU Peminjaman Komik (UAS 2012/2013)</option>' +
      '<option value="sitoko">SITOKO Belanja Online (UAS 2007/2008)</option>' +
      '</select></div></div><button class="btn">Tampilkan Blueprint</button><div class="out"></div>',
    run(root) {
      const c = A.buildCaseStudyScaffold($(root, '#cs').value);
      let h = '<h4>' + esc(c.title) + '</h4>';
      h += '<p><b>Aktor:</b> ' + c.actors.map(a => '<span class="pill">' + esc(a) + '</span>').join(' ') + '</p>';
      h += '<p><b>Daftar Use Case Utama:</b></p><ul>' + c.useCases.map(u => '<li>' + esc(u) + '</li>').join('') + '</ul>';
      h += '<h4>Kelas Analisis (BCE) + Atribut &amp; Operasi</h4><table><tr><th>Kelas</th><th>BCE</th><th>Atribut</th><th>Operasi Utama</th></tr>' +
        c.bce.map(b => '<tr><td><b>' + esc(b.name) + '</b></td><td>' + esc(b.role) + '</td><td>' + b.attrs.map(esc).join('<br>') + '</td><td>' + b.ops.map(esc).join('<br>') + '</td></tr>').join('') + '</table>';
      h += '<h4>Alur Sequence / Kolaborasi Inti</h4><div class="formula">' + c.sequence.map(esc).join('\n') + '</div>';
      h += '<h4>Rancangan Kasus Uji Black-Box</h4><table><tr><th>ID</th><th>UC</th><th>Skenario</th><th>Masukan</th><th>Hasil Diharapkan</th></tr>' +
        c.testCases.map(t => '<tr><td><b>' + esc(t.id) + '</b></td><td>' + esc(t.uc) + '</td><td>' + esc(t.skenario) + '</td><td>' + esc(t.input) + '</td><td>' + esc(t.expected) + '</td></tr>').join('') + '</table>';
      $(root, '.out').innerHTML = h;
    }
  };

  /* ---------- Pemasangan ---------- */
  document.querySelectorAll('.tool[data-tool]').forEach(root => {
    const t = T[root.dataset.tool];
    if (!t) return;
    root.innerHTML = '<div class="tt">' + t.title + '</div>' + t.html();
    root.querySelectorAll('[id]').forEach(e => { e.dataset.i = e.id; e.removeAttribute('id'); });
    root.querySelectorAll('label[for]').forEach(l => l.removeAttribute('for'));
    if (root.dataset.tool !== 'gitsim') {
      root.querySelectorAll('.btn').forEach(b => b.addEventListener('click', () => t.run(root)));
      root.querySelectorAll('input,select,textarea').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter' && i.tagName !== 'TEXTAREA') t.run(root); }));
    }
    if (t.after) t.after(root);
    t.run(root);
  });
})();
