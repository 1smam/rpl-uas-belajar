# RPL UAS Belajar

**Buka situs: https://1smam.github.io/rpl-uas-belajar/**

Ringkasan interaktif materi UAS **Rekayasa Perangkat Lunak (IF2150)** dalam bahasa Indonesia: materi kuliah (SKPL/SWEBOK v4, OOSE & BCE, Arsitektur & ADR, Diagram Sekuens/Komponen/Deployment, Pengujian/SQA/SPLE, SCM/Git/WebEng/CBSE), bedah tuntas studi kasus Bundel Soal UAS (2006–2026), lab simulator, dan kuis latihan. Situs statis (HTML/CSS/JS murni), jalan di browser HP maupun laptop, tanpa instalasi.

## Isi

| Bab | Topik |
|---|---|
| 1 | Dasar RPL, SDLC, Model Proses & Rekayasa Kebutuhan (SKPL/SRS, EARS, Keterlacakan) |
| 2 | Pemodelan Analisis: Use Case, Skenario, BCE (OOSE) & Terstruktur (DFD/ERD/Kamus Data) |
| 3 | Perancangan Arsitektur, Atribut Mutu, Skenario 6 Bagian, ADR, Kohesi/Coupling & UI |
| 4 | Diagram Sekuens (Ranah Masalah vs Solusi), Kolaborasi, Kelas Detail (`+`/`-`/`#`), Activity, Statechart, Komponen & Deployment |
| 5 | Pengujian Perangkat Lunak (V&V, Black-Box/White-Box, Cyclomatic, BVA), SQA & SPLE |
| 6 | SCM (4 Aktivitas), Git Workflow, Manajemen Proyek (Brooks' Law, CMM), Web Engineering & CBSE |
| 7 | Bedah Tuntas Studi Kasus Bundel Soal UAS (2006–2026): Forum Diskusi Olahraga, FRS Online, ATM, KOMIKU, Laporan Toko Aneka, SITOKO & SIPBENGKEL |

**Lab simulator** (`lab.html`): Kalkulator Cyclomatic Complexity $V(G)$, Generator Equivalence Partitioning & Boundary Value Analysis (BVA) + tabel kasus uji, Simulator Git Workflow (`clone`, `edit`, `add`, `commit`, `branch`, `checkout`, `merge`, `push`, `pull`), Classifier BCE & Design Quality Checker (kohesi/coupling/visibilitas), serta Builder Blueprint Studi Kasus Bundel UAS.

**Latihan & Bundel Soal** (`latihan.html`): 60 soal kuis pilihan ganda (termasuk seluruh 10 item Benar/Salah UAS 2011/2012, SCM/Git/SPLE UAS 2025/2026, BCE, UML, prinsip desain, WebEng, CBSE), peta soal UAS per tahun (2006–2026), cheat sheet notasi UML/DFD/Testing/SCM/Prinsip Desain, serta checklist cepat menjawab studi kasus UAS. Progres bab dan soal yang pernah salah tersimpan otomatis di `localStorage` browser (`rpl:*`).

## Slide (PPT)

Folder [`ppt/`](ppt/) berisi satu deck `.pptx` per bab:

- [1. Dasar RPL, Proses & SKPL](ppt/01-dasar-proses-kebutuhan.pptx)
- [2. Pemodelan Analisis (Use Case, BCE, DFD)](ppt/02-pemodelan-analisis.pptx)
- [3. Arsitektur, Atribut Mutu, ADR & UI](ppt/03-arsitektur-prinsip-desain.pptx)
- [4. Diagram Interaksi, Detail, Komponen & Deployment](ppt/04-diagram-interaksi-detail.pptx)
- [5. Pengujian, SQA & SPLE](ppt/05-pengujian-sqa-sple.pptx)
- [6. SCM, Git, Manajemen Proyek, WebEng & CBSE](ppt/06-scm-git-manajemen-web.pptx)
- [7. Bedah Studi Kasus Bundel Soal UAS](ppt/07-studi-kasus-bundel-uas.pptx)

## Menjalankan lokal

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

Logika simulator ada di `assets/algos.js` dan dapat diuji langsung dengan Node:

```bash
node -e "const A=require('./assets/algos.js'); console.log(A.cyclomaticComplexity(11,9)); console.log(A.generateBVA(1,100,1,'Jumlah').bvaPoints);"
```

## Struktur

```
index.html  lab.html  latihan.html
ppt/01..07-*.pptx         # slide per bab
materi/01..07-*.html      # satu file per bab
assets/{style.css,app.js,tools.js,algos.js,quiz.js,quiz-data.js}
```

## Catatan

Konten ditulis ulang dari slide kuliah IF2150 dan pola soal pada Bundel Soal UAS Rekayasa Perangkat Lunak (2006–2026); **bukan** salinan langsung slide atau bundel, dan berkas aslinya tidak disertakan. Tetap cocokkan dengan catatan dosen untuk penekanan kelas Anda.
