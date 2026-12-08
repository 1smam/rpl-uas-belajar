/* Algoritma & logika deterministik untuk Lab RPL UAS Belajar (UMD: browser + Node). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.RPLAlgos = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* 1. Cyclomatic Complexity McCabe */
  function cyclomaticComplexity(edges, nodes, predicates) {
    const e = Number(edges);
    const n = Number(nodes);
    const hasGraph = Number.isFinite(e) && Number.isFinite(n) && n > 0;
    const hasPred = predicates !== undefined && predicates !== null && predicates !== '' && Number.isFinite(Number(predicates));
    const vGraph = hasGraph ? e - n + 2 : null;
    const vPred = hasPred ? Number(predicates) + 1 : null;
    const value = vGraph !== null ? vGraph : (vPred !== null ? vPred : 1);
    const consistent = (vGraph !== null && vPred !== null) ? (vGraph === vPred) : true;
    let risk, riskClass, advice;
    if (value <= 10) {
      risk = 'Rendah (sederhana, mudah diuji)';
      riskClass = 'good';
      advice = 'Modul mudah dipelihara; siapkan minimal ' + value + ' jalur uji independen.';
    } else if (value <= 20) {
      risk = 'Sedang (kompleks, mulai berisiko)';
      riskClass = 'warn';
      advice = 'Pertimbangkan memecah cabang logika atau mengekstrak helper method.';
    } else {
      risk = 'Tinggi (sangat kompleks, rawan cacat)';
      riskClass = 'bad';
      advice = 'Wajib refactor (mis. ganti percabangan panjang dengan polimorfisme/Strategy).';
    }
    return {
      edges: hasGraph ? e : null,
      nodes: hasGraph ? n : null,
      predicates: hasPred ? Number(predicates) : null,
      vGraph,
      vPred,
      value,
      minTestPaths: Math.max(1, value),
      consistent,
      risk,
      riskClass,
      advice
    };
  }

  /* 2. Equivalence Partitioning & Boundary Value Analysis (BVA) */
  function generateBVA(min, max, step, fieldName) {
    const lo = Number(min);
    const hi = Number(max);
    const st = Number(step) > 0 ? Number(step) : 1;
    const name = (fieldName && String(fieldName).trim()) || 'Input';
    if (!Number.isFinite(lo) || !Number.isFinite(hi) || lo > hi) {
      return { error: 'Nilai minimum harus lebih kecil atau sama dengan maksimum.' };
    }
    const fmt = v => Number.isInteger(st) ? Math.round(v) : Number(v.toFixed(4));
    const nom = fmt(Math.floor((lo + hi) / 2 / st) * st);
    const rawPoints = [
      { label: 'min - step', val: fmt(lo - st), valid: false, part: 'Invalid Bawah' },
      { label: 'min',        val: fmt(lo),      valid: true,  part: 'Batas Bawah Valid' },
      { label: 'min + step', val: fmt(lo + st), valid: lo + st <= hi, part: lo + st <= hi ? 'Dalam Batas Valid' : 'Invalid Atas' },
      { label: 'nominal',    val: nom,          valid: nom >= lo && nom <= hi, part: 'Valid Nominal' },
      { label: 'max - step', val: fmt(hi - st), valid: hi - st >= lo, part: hi - st >= lo ? 'Dalam Batas Valid' : 'Invalid Bawah' },
      { label: 'max',        val: fmt(hi),      valid: true,  part: 'Batas Atas Valid' },
      { label: 'max + step', val: fmt(hi + st), valid: false, part: 'Invalid Atas' }
    ];
    const bvaPoints = rawPoints.map(p => p.val);
    const partitions = [
      { name: 'Invalid Bawah', range: name + ' < ' + lo, sample: fmt(lo - st), expected: 'Ditolak + pesan galat' },
      { name: 'Valid',         range: lo + ' ≤ ' + name + ' ≤ ' + hi, sample: nom, expected: 'Diterima & diproses' },
      { name: 'Invalid Atas',  range: name + ' > ' + hi, sample: fmt(hi + st), expected: 'Ditolak + pesan galat' }
    ];
    const testCases = rawPoints.map((p, idx) => ({
      id: 'TC-' + String(idx + 1).padStart(2, '0'),
      technique: p.label === 'nominal' ? 'EP (Valid)' : 'BVA (' + p.label + ')',
      input: name + ' = ' + p.val,
      partition: p.part,
      valid: p.valid,
      expected: p.valid
        ? 'Sistem menerima nilai ' + name + ' (' + p.val + ') dan melanjutkan proses normal.'
        : 'Sistem menolak masukan ' + name + ' (' + p.val + '), menampilkan pesan validasi, dan data tidak berubah.'
    }));
    return { fieldName: name, min: lo, max: hi, step: st, partitions, bvaPoints, points: rawPoints, testCases };
  }

  /* 3. Git Workflow Simulator (immutable state) */
  function createGitState() {
    return {
      cloned: false,
      branch: 'main',
      branches: { main: ['c0: init repo'] },
      remote: { main: ['c0: init repo'] },
      working: [],
      staged: [],
      commitSeq: 1,
      log: ['Repositori remote siap di origin/main (c0: init repo). Mulai dengan perintah clone.']
    };
  }

  function cloneState(st) {
    const branches = {};
    Object.keys(st.branches).forEach(k => { branches[k] = st.branches[k].slice(); });
    const remote = {};
    Object.keys(st.remote).forEach(k => { remote[k] = st.remote[k].slice(); });
    return {
      cloned: st.cloned,
      branch: st.branch,
      branches,
      remote,
      working: st.working.slice(),
      staged: st.staged.slice(),
      commitSeq: st.commitSeq,
      log: st.log.slice()
    };
  }

  function gitSimStep(state, cmd, arg) {
    const s = cloneState(state || createGitState());
    const c = String(cmd || '').trim().toLowerCase();
    const target = (arg && String(arg).trim()) || '';

    if (c === 'reset') return createGitState();

    if (c === 'clone') {
      if (s.cloned) {
        s.log.push('clone: repositori lokal sudah ada.');
        return s;
      }
      s.cloned = true;
      s.branch = 'main';
      s.branches = { main: s.remote.main.slice() };
      s.working = [];
      s.staged = [];
      s.log.push('git clone: menyalin seluruh repositori & riwayat dari origin/main ke lokal.');
      return s;
    }

    if (!s.cloned) {
      s.log.push(c + ': gagal — jalankan git clone terlebih dahulu agar punya repositori lokal.');
      return s;
    }

    if (c === 'edit') {
      const f = target || ('modul_' + s.commitSeq + '.js');
      if (!s.working.includes(f)) s.working.push(f);
      s.log.push('edit: mengubah berkas "' + f + '" di Working Directory (belum staged).');
    } else if (c === 'add') {
      if (!s.working.length) {
        s.log.push('git add: tidak ada perubahan di Working Directory untuk di-stage.');
      } else {
        s.working.forEach(f => { if (!s.staged.includes(f)) s.staged.push(f); });
        s.working = [];
        s.log.push('git add: memindahkan perubahan ke Staging Area (' + s.staged.join(', ') + ').');
      }
    } else if (c === 'commit') {
      if (!s.staged.length) {
        s.log.push('git commit: gagal — Staging Area kosong (jalankan edit lalu add dulu).');
      } else {
        const msg = target || ('update ' + s.staged.join(','));
        const id = 'c' + s.commitSeq + ': ' + msg;
        s.commitSeq += 1;
        s.branches[s.branch].push(id);
        s.staged = [];
        s.log.push('git commit: merekam snapshot [' + id + '] pada cabang lokal "' + s.branch + '".');
      }
    } else if (c === 'branch') {
      const b = target || 'fitur-forum';
      if (s.branches[b]) {
        s.log.push('git branch: cabang "' + b + '" sudah ada.');
      } else {
        s.branches[b] = s.branches[s.branch].slice();
        s.log.push('git branch ' + b + ': membuat cabang baru dari ujung "' + s.branch + '".');
      }
    } else if (c === 'checkout') {
      const b = target || (s.branch === 'main' ? (Object.keys(s.branches).find(x => x !== 'main') || 'main') : 'main');
      if (!s.branches[b]) {
        s.log.push('git checkout: cabang "' + b + '" tidak ditemukan.');
      } else {
        s.branch = b;
        s.log.push('git checkout ' + b + ': pindah HEAD ke cabang "' + b + '".');
      }
    } else if (c === 'merge') {
      const src = target || Object.keys(s.branches).find(x => x !== s.branch);
      if (!src || !s.branches[src]) {
        s.log.push('git merge: tidak ada cabang sumber lain untuk digabungkan.');
      } else {
        const cur = s.branches[s.branch];
        const added = s.branches[src].filter(x => !cur.includes(x));
        if (!added.length) {
          s.log.push('git merge ' + src + ': sudah up-to-date, tidak ada commit baru untuk digabung.');
        } else {
          added.forEach(x => cur.push(x));
          const mid = 'c' + s.commitSeq + ': merge ' + src + '->' + s.branch;
          s.commitSeq += 1;
          cur.push(mid);
          s.log.push('git merge ' + src + ': menggabungkan ' + added.length + ' commit ke "' + s.branch + '" (' + mid + ').');
        }
      }
    } else if (c === 'push') {
      const loc = s.branches[s.branch];
      const rem = s.remote[s.branch] || [];
      const diff = loc.filter(x => !rem.includes(x));
      if (!diff.length) {
        s.log.push('git push origin ' + s.branch + ': remote sudah mutakhir.');
      } else {
        s.remote[s.branch] = loc.slice();
        s.log.push('git push origin ' + s.branch + ': mengirim ' + diff.length + ' commit lokal ke repositori remote.');
      }
    } else if (c === 'pull') {
      // Simulasikan bila remote punya commit baru dari rekan tim jika belum ada selisih
      const rem = s.remote[s.branch] || [];
      const loc = s.branches[s.branch];
      const missing = rem.filter(x => !loc.includes(x));
      if (missing.length) {
        missing.forEach(x => loc.push(x));
        s.log.push('git pull origin ' + s.branch + ': mengunduh & menggabungkan ' + missing.length + ' commit dari remote.');
      } else {
        const peerId = 'r' + s.commitSeq + ': commit rekan tim';
        s.commitSeq += 1;
        if (!s.remote[s.branch]) s.remote[s.branch] = loc.slice();
        s.remote[s.branch].push(peerId);
        loc.push(peerId);
        s.log.push('git pull origin ' + s.branch + ': mengambil pembaruan remote [' + peerId + '] ke cabang lokal.');
      }
    } else {
      s.log.push('Perintah tidak dikenal: ' + c);
    }
    return s;
  }

  /* 4. BCE Classifier & Design Quality Checker */
  function classifyBCE(className, responsibility) {
    const nm = String(className || '').trim();
    const nmWords = nm.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ');
    const raw = (nmWords + ' ' + String(responsibility || '')).toLowerCase();
    const boundaryRe = /\b(form|layar|ui|page|halaman|tampilan|view|menu|gerbang|gateway|api|interfacer|klien|client|screen|dialog|printer|scanner)\b|^f[A-Z]/;
    const controlRe = /\b(ctrl|control|controller|mgr|manager|layanan|service|handler|coordinator|koordinator|proses|orchestr|alir|alur|workflow|hitung|penghitung|validasi)\b/;
    const entityRe = /\b(data|simpan|entitas|entity|anggota|mahasiswa|buku|komik|barang|transaksi|rekening|topik|komentar|frs|ksm|pesanan|laporan|keranjang|pelanggan|voucher|repositori|katalog|daftar)\b/;

    let bce = 'Entity';
    let wirfs = 'Information Holder';
    let layer = 'Domain Services';
    let reason = 'Menyimpan informasi dan aturan inti ranah masalah.';

    if (/^f[A-Z]/.test(nm) || boundaryRe.test(raw)) {
      bce = 'Boundary';
      if (/gerbang|gateway|api|sikad|siskeu|sikredit|sipusat|pln|bank|email/.test(raw)) {
        wirfs = 'External Interfacer';
        layer = 'Technical Services (Data/Eksternal)';
        reason = 'Menjadi perantara komunikasi dengan sistem eksternal atau perangkat keras.';
      } else {
        wirfs = 'User Interfacer';
        layer = 'Presentation (Penyajian)';
        reason = 'Menangani interaksi langsung dengan aktor (tampilan/formulir masukan & keluaran).';
      }
    } else if (controlRe.test(raw)) {
      bce = 'Control';
      if (/penghitung|hitung|kalkul/.test(raw)) {
        wirfs = 'Service Provider';
        layer = 'Domain Services';
        reason = 'Mengerjakan komputasi spesifik atas permintaan objek lain.';
      } else {
        wirfs = 'Controller / Coordinator';
        layer = 'Application Services (Aplikasi)';
        reason = 'Mengatur alur skenario use case dan mengoordinasikan objek boundary serta entity.';
      }
    } else if (entityRe.test(raw)) {
      bce = 'Entity';
      if (/katalog|daftar|repositori/.test(raw)) {
        wirfs = /repositori/.test(raw) ? 'Internal Interfacer' : 'Structurer';
        layer = /repositori/.test(raw) ? 'Technical Services (Data)' : 'Domain Services';
        reason = /repositori/.test(raw)
          ? 'Menjembatani penyimpanan persistensi (basis data) dari lapisan domain.'
          : 'Menjaga kumpulan/hubungan antarobjek domain.';
      }
    }
    return { className: nm || '(tanpa nama)', bce, wirfs, layer, reason };
  }

  function evaluateDesign(metrics) {
    const m = metrics || {};
    const reasons = [];
    let score = 100;
    const respCount = Math.max(1, Number(m.responsibilities) || 1);
    const fanOut = Math.max(0, Number(m.fanOut) || 0);
    const fanIn = Math.max(0, Number(m.fanIn) || 0);
    const publicAttrs = Math.max(0, Number(m.publicAttrs) || 0);
    const leaksTech = Boolean(m.leaksTech);
    const skipsLayer = Boolean(m.skipsLayer);
    const hasCycle = Boolean(m.hasCycle);

    if (respCount > 1) {
      score -= Math.min(30, (respCount - 1) * 15);
      reasons.push('Kohesi rendah (melanggar SRP): modul memikul ' + respCount + ' tanggung jawab terpisah (butuh kata "dan").');
    } else {
      reasons.push('Kohesi tinggi: satu tanggung jawab fokus dalam satu kalimat.');
    }

    if (fanOut > 5) {
      score -= Math.min(25, (fanOut - 5) * 5);
      reasons.push('Coupling/fan-out tinggi (' + fanOut + '): rentan ikut berubah bila banyak modul lain berubah.');
    } else {
      reasons.push('Fan-out terkendali (' + fanOut + '): kebergantungan keluar wajar.');
    }

    if (fanIn >= 4 && fanOut >= 4) {
      score -= 10;
      reasons.push('Fan-in (' + fanIn + ') dan fan-out (' + fanOut + ') sama-sama tinggi: kandidat titik keterikatan buruk.');
    }

    if (publicAttrs > 0) {
      score -= Math.min(20, publicAttrs * 10);
      reasons.push('Enkapsulasi lemah: ada ' + publicAttrs + ' atribut publik (+); ubah menjadi private (-) atau protected (#).');
    } else {
      reasons.push('Enkapsulasi baik: semua atribut terlindung (private/protected).');
    }

    if (leaksTech) {
      score -= 15;
      reasons.push('Penyembunyian informasi bocor: nama antarmuka membocorkan teknologi/kanal (mis. kirimSurel alih-alih kirim).');
    }

    if (skipsLayer) {
      score -= 15;
      reasons.push('Pelanggaran arsitektur berlapis: panggilan melompati lapisan atau mengarah ke atas.');
    }

    if (hasCycle) {
      score -= 20;
      reasons.push('Kebergantungan melingkar (cycle): dua modul saling bergantung sehingga tidak bisa diuji/dirilis terpisah.');
    }

    score = Math.max(0, Math.min(100, score));
    const grade = score >= 85 ? 'Baik (Modular & Kuat)' : score >= 60 ? 'Cukup (Perlu Perbaikan)' : 'Buruk (Rawan Big Ball of Mud)';
    const gradeClass = score >= 85 ? 'good' : score >= 60 ? 'warn' : 'bad';
    return { score, grade, gradeClass, reasons };
  }

  /* 5. Blueprint Studi Kasus Bundel Soal UAS */
  const CASES = {
    forum: {
      id: 'forum',
      title: 'Forum Diskusi Komunitas Olahraga (UAS 2025/2026)',
      actors: ['Anggota Terdaftar (aktor utama)'],
      useCases: [
        'UC-01 Membuat Topik Diskusi',
        'UC-02 Memberikan Komentar / Pendapat pada Topik',
        'UC-03 Memberikan Respons Suka / Tidak Suka (Like/Dislike) pada Pendapat',
        'UC-04 Melihat Daftar & Detail Topik Diskusi'
      ],
      bce: [
        { name: 'FormForumDiskusi', role: 'Boundary', attrs: ['- halamanAktif: int'], ops: ['+ tampilkanTopik(id)', '+ kirimKomentar(idTopik, isi)', '+ klikRespons(idKomentar, tipe)'] },
        { name: 'ForumController', role: 'Control', attrs: ['- sesiAktif: Anggota'], ops: ['+ buatTopik(judul, isi): Topik', '+ tambahKomentar(idTopik, isi): Komentar', '+ beriRespons(idKomentar, tipe): int'] },
        { name: 'Anggota', role: 'Entity', attrs: ['- idAnggota: String', '- nama: String', '- statusAktif: boolean'], ops: ['+ isTerdaftar(): boolean'] },
        { name: 'TopikDiskusi', role: 'Entity', attrs: ['- idTopik: String', '- judul: String', '- isi: String', '- tglBuat: DateTime'], ops: ['+ tambahKomentar(k: Komentar): void'] },
        { name: 'Komentar', role: 'Entity', attrs: ['- idKomentar: String', '- isi: String', '- jmlSuka: int', '- jmlTidakSuka: int'], ops: ['+ catatRespons(r: Respons): void'] },
        { name: 'Respons', role: 'Entity', attrs: ['- idRespons: String', '- tipe: Enum{SUKA, TIDAK_SUKA}'], ops: ['+ ubahTipe(tipeBaru): void'] }
      ],
      sequence: [
        'Anggota -> FormForumDiskusi: pilihTopik & isiKomentar(isi)',
        'FormForumDiskusi -> ForumController: tambahKomentar(idTopik, idAnggota, isi)',
        'ForumController -> Anggota: isTerdaftar() -> true',
        'ForumController -> TopikDiskusi: cariTopik(idTopik) -> topik',
        'alt [isi valid & tidak kosong]: ForumController -> Komentar: <<create>>(isi, anggota) -> simpan -> return sukses',
        'alt [isi kosong]: ForumController -> FormForumDiskusi: tampilkanGalat("Komentar tidak boleh kosong")'
      ],
      testCases: [
        { id: 'TC-F01', uc: 'UC-01', skenario: 'Buat topik judul & isi valid', input: 'judul="Liga 1", isi="Prediksi skor..."', expected: 'Topik tersimpan & tampil di daftar forum' },
        { id: 'TC-F02', uc: 'UC-01', skenario: 'Buat topik judul kosong (eksepsi)', input: 'judul="", isi="Tes"', expected: 'Ditolak, pesan "Judul wajib diisi", tidak tersimpan' },
        { id: 'TC-F03', uc: 'UC-02', skenario: 'Komentar valid pada topik aktif', input: 'idTopik=T01, isi="Setuju!"', expected: 'Komentar tampil di bawah topik T01' },
        { id: 'TC-F04', uc: 'UC-03', skenario: 'Beri respons Suka lalu ganti Tidak Suka', input: 'idKomentar=K05, tipe=SUKA -> TIDAK_SUKA', expected: 'Counter Suka -1, Tidak Suka +1 (tidak ganda)' }
      ]
    },
    frs: {
      id: 'frs',
      title: 'Pendaftaran Ulang Mahasiswa / FRS Online (UAS 2007/2009/2011)',
      actors: ['Mahasiswa', 'Dosen Wali', 'Petugas Dirdik / Administrasi', 'SIKAD (aktor sekunder)', 'SISKEU (aktor sekunder)'],
      useCases: [
        'UC-01 Mengajukan Usulan Pengambilan Matakuliah (FRS)',
        'UC-02 Menyetujui / Menolak Usulan FRS (Dosen Wali)',
        'UC-03 Merevisi Usulan FRS yang Ditolak',
        'UC-04 Memvalidasi & Mencetak KSM (cek status SPP ke SISKEU)'
      ],
      bce: [
        { name: 'FormDaftarKuliah / FormEntriFRS', role: 'Boundary', attrs: ['- daftarPilih: List'], ops: ['+ tampilkanKelasDibuka()', '+ tekanAdd(kodeMK)', '+ tekanSubmit()'] },
        { name: 'PendaftaranController', role: 'Control', attrs: ['- batasSKS: int = 24'], ops: ['+ ambilDaftarMK(): List', '+ simpanUsulanFRS(nim, daftarMK): boolean', '+ cetakKSM(nim): DokumenKSM'] },
        { name: 'Mahasiswa', role: 'Entity', attrs: ['- nim: String', '- nama: String', '- ipk: float'], ops: ['+ hitungMaxSKS(): int'] },
        { name: 'FRS', role: 'Entity', attrs: ['- idFRS: String', '- status: Enum{DRAFT, DIAJUKAN, DISETUJUI, DITOLAK}'], ops: ['+ tambahMK(mk: Matakuliah): void', '+ setStatus(s): void'] },
        { name: 'Matakuliah', role: 'Entity', attrs: ['- kodeMK: String', '- namaMK: String', '- sks: int'], ops: ['+ getSKS(): int'] },
        { name: 'Wali', role: 'Entity', attrs: ['- nip: String', '- namaWali: String'], ops: ['+ putuskanFRS(frs: FRS, setuju: boolean): void'] }
      ],
      sequence: [
        'Mahasiswa -> FormDaftarKuliah: pilihMenuLihatDaftarKelas()',
        'FormDaftarKuliah -> PendaftaranController: mintaDaftarKelas()',
        'PendaftaranController -> SIKAD: getKelasDibuka(semester) -> daftarMK',
        'Mahasiswa -> FormEntriFRS: pilihMK & klikAdd() -> klikSubmit()',
        'PendaftaranController -> FRS: <<create>> / tambahMK() & validasiSKS()',
        'PendaftaranController -> FormEntriFRS: tampilkanPesanSukses()'
      ],
      testCases: [
        { id: 'TC-R01', uc: 'UC-01', skenario: 'Ajukan 18 SKS (valid)', input: '6 matakuliah, total 18 SKS', expected: 'FRS tersimpan dengan status DIAJUKAN' },
        { id: 'TC-R02', uc: 'UC-01', skenario: 'Total SKS melebihi batas (BVA 25 SKS)', input: 'total 25 SKS (> 24)', expected: 'Ditolak, pesan "Melebihi batas SKS"' },
        { id: 'TC-R03', uc: 'UC-04', skenario: 'Cetak KSM saat SPP belum lunas', input: 'SISKEU -> statusSPP = BELUM_LUNAS', expected: 'Pencetakan KSM ditolak, tampil peringatan SPP' }
      ]
    },
    atm: {
      id: 'atm',
      title: 'Mesin ATM (UAS 2006/2007)',
      actors: ['Nasabah', 'Petugas Bank (kartu khusus)', 'Sistem Bank', 'Sistem PLN / Telkom / PDAM'],
      useCases: [
        'UC-01 Mengambil Uang Tunai (include Otorisasi Bank & Cetak Slip)',
        'UC-02 Transfer Antar Rekening (include Otorisasi Bank & Cetak Slip)',
        'UC-03 Melakukan Pembayaran Tagihan (PLN/Telkom/PDAM)',
        'UC-04 Menambah / Mengurangi Uang Tunai ATM (Petugas)',
        'UC-05 Mengunduh Data Transaksi ATM (Petugas)'
      ],
      bce: [
        { name: 'LayarMenuATM', role: 'Boundary', attrs: ['- modeMenu: Enum{NASABAH, PETUGAS}'], ops: ['+ tampilkanMenuPembayaran()', '+ mintaNoPelanggan()', '+ tampilkanKonfirmasi()'] },
        { name: 'PrinterSlip', role: 'Boundary', attrs: ['- statusKertas: boolean'], ops: ['+ cetakSlip(t: Transaksi): void'] },
        { name: 'PembayaranController', role: 'Control', attrs: ['- timeoutDetik: int = 10'], ops: ['+ cekTagihan(jenis, noPel): Tagihan', '+ prosesBayar(rek, tagihan): boolean'] },
        { name: 'Rekening', role: 'Entity', attrs: ['- noRek: String', '- saldo: long'], ops: ['+ debit(nominal: long): boolean'] },
        { name: 'TransaksiPembayaran', role: 'Entity', attrs: ['- idTrx: String', '- jenis: String', '- nominal: long', '- status: String'], ops: ['+ ubahStatus(s: String): void'] }
      ],
      sequence: [
        'Nasabah -> LayarMenuATM: pilihPembayaran(PLN, noPelanggan)',
        'LayarMenuATM -> PembayaranController: cekTagihan(PLN, noPelanggan)',
        'PembayaranController -> SistemPLN: queryTagihan(noPelanggan) -> nominal',
        'Nasabah -> LayarMenuATM: konfirmasiBayar()',
        'PembayaranController -> SistemBank: otorisasiDebit(noRek, nominal) -> OK',
        'PembayaranController -> SistemPLN: konfirmasiLunas(noPelanggan) -> OK',
        'PembayaranController -> PrinterSlip: cetakSlip(trx)'
      ],
      testCases: [
        { id: 'TC-A01', uc: 'UC-03', skenario: 'Bayar tagihan listrik saldo cukup', input: 'jenis=PLN, saldo=500000, tagihan=150000', expected: 'Saldo terdebit, tagihan lunas, slip tercetak' },
        { id: 'TC-A02', uc: 'UC-03', skenario: 'Saldo kurang dari tagihan (eksepsi)', input: 'saldo=100000, tagihan=150000', expected: 'Transaksi dibatalkan, saldo tidak berubah' },
        { id: 'TC-A03', uc: 'UC-03', skenario: 'Sistem PLN timeout (eksepsi eksternal)', input: 'Sistem PLN tidak merespons >10 dtk', expected: 'Transaksi gagal aman (rollback debit), tampil pesan' }
      ]
    },
    komiku: {
      id: 'komiku',
      title: 'KOMIKU — Peminjaman Buku Komik (UAS 2012/2013)',
      actors: ['Calon Anggota', 'Anggota', 'Petugas', 'Pemilik', 'Layanan Email'],
      useCases: [
        'UC-01 Registrasi Anggota & Pembuatan Smartcard',
        'UC-02 Mencari Komik (berdasarkan genre & keyword)',
        'UC-03 Memesan Komik yang Sedang Kosong (+ Notifikasi Email)',
        'UC-04 Mencatat Peminjaman & Pengembalian (potong voucher)',
        'UC-05 Membeli / Mengisi Voucher Smartcard',
        'UC-06 Mengelola Data Komik & Melihat Statistik Peminjaman (Pemilik)'
      ],
      bce: [
        { name: 'fCariKomik', role: 'Boundary', attrs: ['- selectedGenre: String', '- keyword: String'], ops: ['+ setGenre(g: String): void', '+ setKeyword(k: String): void', '+ clickSearch(): void', '+ displayResult(list: List<Komik>): void'] },
        { name: 'CariKomikMgr', role: 'Control', attrs: ['- maxHasil: int = 50'], ops: ['+ cariKomik(genreId: String, keyword: String): List<Komik>'] },
        { name: 'GenreKomik', role: 'Entity', attrs: ['- idGenre: String', '- namaGenre: String'], ops: ['+ getIdGenre(): String', '+ getAllGenre(): List<GenreKomik>'] },
        { name: 'Komik', role: 'Entity', attrs: ['- idKomik: String', '- judul: String', '- stokTersedia: int'], ops: ['+ findByGenreAndTitle(g: String, kw: String): List<Komik>'] }
      ],
      sequence: [
        '1: Anggota -> fCariKomik: pilihGenre(g) & isiKeyword(kw) & klikSearch()',
        '2: fCariKomik -> CariKomikMgr: cariKomik(g, kw)',
        '3: CariKomikMgr -> GenreKomik: getIdGenre(g) -> idGenre',
        '4: CariKomikMgr -> Komik: findByGenreAndTitle(idGenre, kw) -> daftarKomik',
        '5: CariKomikMgr -> fCariKomik: displayResult(daftarKomik)'
      ],
      testCases: [
        { id: 'TC-K01', uc: 'UC-02', skenario: 'Cari komik genre Action keyword "One"', input: 'genre="Action", keyword="One"', expected: 'Menampilkan semua komik Action yang mengandung "One"' },
        { id: 'TC-K02', uc: 'UC-04', skenario: 'Pinjam komik saat saldo voucher kurang', input: 'biaya=10000, voucher=5000', expected: 'Transaksi gagal, voucher tidak terpotong' },
        { id: 'TC-K03', uc: 'UC-03', skenario: 'Pesan komik stok 0 lalu stok kembali', input: 'stok=0 -> dikembalikan petugas', expected: 'Notifikasi email terkirim ke anggota pemesan' }
      ]
    },
    sitoko: {
      id: 'sitoko',
      title: 'SITOKO — Belanja Online & Pembayaran SIKREDIT (UAS 2007/2008)',
      actors: ['Pembeli', 'Operator', 'SIKREDIT (sistem validasi kartu kredit)'],
      useCases: [
        'UC-01 Mencari & Memilih Barang',
        'UC-02 Memesan & Membeli Barang',
        'UC-03 Melakukan Pembayaran via Kartu Kredit (teruskan ke SIKREDIT)',
        'UC-04 Mengelola Informasi Barang (Operator)'
      ],
      bce: [
        { name: 'FormBelanjaBayar', role: 'Boundary', attrs: ['- keranjangUI: List'], ops: ['+ tampilkanBarang()', '+ inputKartuKredit(noKartu, exp, cvv)', '+ tampilkanStatusBayar(msg)'] },
        { name: 'PembelianController', role: 'Control', attrs: ['- gateway: GatewaySIKREDIT'], ops: ['+ prosesCheckout(idPesanan, dataKartu): boolean'] },
        { name: 'Pesanan', role: 'Entity', attrs: ['- idPesanan: String', '- totalHarga: long', '- statusBayar: String'], ops: ['+ tandaiLunas(): void'] },
        { name: 'Barang', role: 'Entity', attrs: ['- kodeBarang: String', '- nama: String', '- harga: long', '- stok: int'], ops: ['+ kurangiStok(qty: int): boolean'] }
      ],
      sequence: [
        'Pembeli -> FormBelanjaBayar: konfirmasiBeli() & masukkanInfoKartu()',
        'FormBelanjaBayar -> PembelianController: prosesCheckout(idPesanan, infoKartu)',
        'PembelianController -> SIKREDIT: validasiDanBayar(infoKartu, total)',
        'alt [SIKREDIT -> SAH]: PembelianController -> Pesanan: tandaiLunas(); Barang: kurangiStok()',
        'alt [SIKREDIT -> DITOLAK]: PembelianController -> FormBelanjaBayar: tampilkanGagal("Kartu ditolak")'
      ],
      testCases: [
        { id: 'TC-S01', uc: 'UC-03', skenario: 'Pembayaran kartu kredit valid', input: 'kartu valid, stok tersedia', expected: 'SIKREDIT kembalikan SAH, pesanan lunas, stok berkurang' },
        { id: 'TC-S02', uc: 'UC-03', skenario: 'Kartu kredit kedaluwarsa / ditolak', input: 'kartu expired', expected: 'SIKREDIT tolak, pesanan tetap belum dibayar, stok utuh' }
      ]
    }
  };

  function buildCaseStudyScaffold(caseId) {
    const key = String(caseId || 'forum').toLowerCase();
    return CASES[key] || CASES.forum;
  }

  return {
    cyclomaticComplexity,
    generateBVA,
    createGitState,
    gitSimStep,
    classifyBCE,
    evaluateDesign,
    buildCaseStudyScaffold,
    CASES
  };
}));
