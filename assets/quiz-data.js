/* Bank soal kuis RPL UAS Belajar (60 soal, 8-9 per bab). */
window.QUIZ = [
  /* ===== BAB 1: dasar (9 soal) ===== */
  {
    t: 'dasar',
    q: 'Menurut SWEBOK v4 dan kuliah IF2150, apa perbedaan utama antara SKPL (SRS) dan dokumen desain (DPPL)?',
    o: [
      'SKPL menyatakan APA yang harus dipenuhi sistem, bukan BAGAIMANA merancangnya',
      'SKPL berisi struktur kelas dan tabel basis data, DPPL berisi daftar aktor',
      'SKPL hanya ditulis untuk metode Waterfall, sedangkan Agile tidak punya kebutuhan',
      'SKPL wajib memakai satu template baku yang sama untuk semua proyek'
    ],
    a: 0,
    w: 'SRS/SKPL menangkap maksud (what) sebagai kesepakatan dengan pemangku kepentingan; keputusan teknologi dan struktur kelas (how) berada di DPPL.'
  },
  {
    t: 'dasar',
    q: '[Benar/Salah UAS 2011/2012 #1] "Salah satu aktivitas di tahap perancangan adalah memodelkan kebutuhan user."',
    o: [
      'SALAH — memodelkan kebutuhan user adalah aktivitas tahap analisis/rekayasa kebutuhan',
      'BENAR — perancangan selalu dimulai dengan menulis SKPL dari awal',
      'BENAR — hanya berlaku pada metode berorientasi objek',
      'SALAH — kebutuhan user baru dimodelkan setelah pengujian sistem'
    ],
    a: 0,
    w: 'Pemodelan kebutuhan pengguna (use case, skenario, DFD analisis) berada pada tahap analisis/rekayasa kebutuhan; tahap perancangan menerjemahkannya ke arsitektur, antarmuka, dan struktur rinci.'
  },
  {
    t: 'dasar',
    q: '[Benar/Salah UAS 2011/2012 #6] "Antarmuka sistem perangkat lunak merupakan bagian dari functional requirements."',
    o: [
      'SALAH — antarmuka sistem umumnya termasuk kebutuhan non-fungsional / eksternal interface & usability, bukan logika fungsional inti',
      'BENAR — setiap tombol di layar otomatis menjadi satu kebutuhan fungsional',
      'BENAR — karena antarmuka selalu identik dengan aturan domain',
      'SALAH — antarmuka tidak pernah didokumentasikan dalam dokumen mana pun'
    ],
    a: 0,
    w: 'Kebutuhan fungsional menyatakan layanan/kebijakan yang ditegakkan sistem (apa yang dilakukan); persyaratan antarmuka (UI/eksternal) biasanya dipisahkan sebagai kebutuhan antarmuka / non-fungsional (kemampuan interaksi & batasan).'
  },
  {
    t: 'dasar',
    q: 'Dalam pola EARS untuk menulis kalimat kebutuhan, pola "Bila <kondisi tak diinginkan>, sistem harus ..." digunakan untuk?',
    o: [
      'Unwanted behaviour — yang kelak wajib diturunkan menjadi jalur eksepsi pada skenario',
      'Ubiquitous — perilaku yang selalu aktif tanpa syarat apa pun',
      'Optional feature — fitur tambahan yang hanya ada pada edisi tertentu',
      'Kebutuhan proyek seperti jadwal dan jumlah staf'
    ],
    a: 0,
    w: 'Pola EARS "Bila..." (Unwanted behaviour) menangani kondisi salah/kegagalan dan pada matriks keterlacakan wajib muncul sebagai jalur eksepsi.'
  },
  {
    t: 'dasar',
    q: 'Manakah yang termasuk kategori "aturan domain" (domain rule) dalam SKPL menurut SWEBOK v4?',
    o: [
      'Aturan yang berlaku meski tanpa sistem (mis. batas maksimal 24 SKS atau tarif denda), yang ditegakkan oleh perangkat lunak',
      'Pilihan bahasa pemrograman Java atau basis data PostgreSQL',
      'Target waktu tanggap ≤ 2 detik pada persentil ke-95',
      'Jumlah pengembang dan tenggat rilis sprint'
    ],
    a: 0,
    w: 'Aturan domain hidup di luar sistem (kebijakan/hukum/rumus bisnis) dan menjadi invarian yang diperiksa dalam skenario. Bahasa/DB adalah batasan teknologi; waktu tanggap adalah kualitas layanan.'
  },
  {
    t: 'dasar',
    q: 'Pada matriks keterlacakan dua arah (ISO/IEC/IEEE 29148), apa arti temuan "UC-09 muncul di matriks tetapi kolom Keb-F kosong"?',
    o: [
      'Lingkup bertambah tanpa dasar (scope creep) — tambahkan kebutuhannya atau keluarkan use case tersebut',
      'Kebutuhan yatim karena Keb-F belum dipetakan ke use case',
      'Hal yang wajar selama jalur normalnya sudah lengkap',
      'Menandakan kebutuhan non-fungsional yang berhasil diimplementasikan'
    ],
    a: 0,
    w: 'Penelusuran mundur memastikan setiap use case memiliki dasar kebutuhan. Use case tanpa Keb-F menandakan fitur tak berdasar; sebaliknya Keb-F tanpa use case adalah kebutuhan yatim.'
  },
  {
    t: 'dasar',
    q: 'Apa perbedaan utama antara System Engineering dan Software Engineering (UAS 2007/2008)?',
    o: [
      'System Engineering mencakup seluruh elemen sistem (hardware, software, manusia, database, prosedur), sedangkan Software Engineering fokus pada subsistem perangkat lunak',
      'System Engineering hanya membahas perangkat keras tanpa melibatkan manusia',
      'Software Engineering dilakukan sebelum System Engineering menentukan batas sistem',
      'Keduanya sama persis dan hanya berbeda penamaan antar universitas'
    ],
    a: 0,
    w: 'System Engineering merancang sistem berbasis komputer secara menyeluruh lalu mengalokasikan peran ke tiap elemen (HW, SW, people, docs); Software Engineering merekayasa bagian perangkat lunaknya.'
  },
  {
    t: 'dasar',
    q: 'Model proses perangkat lunak manakah yang menggabungkan sifat iteratif prototyping dengan analisis risiko eksplisit pada setiap putaran?',
    o: [
      'Model Spiral (Boehm)',
      'Model Waterfall klasik',
      'Code-and-fix',
      'Model V linear tanpa iterasi'
    ],
    a: 0,
    w: 'Model Spiral (Barry Boehm) memutar empat kuadran (tujuan, analisis risiko, rekayasa/pengembangan, evaluasi pelanggan) sehingga sangat cocok untuk proyek besar berisiko tinggi.'
  },
  {
    t: 'dasar',
    q: 'Kebutuhan non-fungsional "Sistem harus cepat dan andal" dinyatakan cacat dalam SKPL karena?',
    o: [
      'Tidak terukur (unverifiable) — tidak menyebutkan beban, pemicu, ukuran, ambang angka, dan cara pengukurannya',
      'Menggunakan bahasa Indonesia alih-alih bahasa Inggris',
      'Seharusnya digabungkan ke dalam diagram use case sebagai satu elips',
      'Terlalu rinci sehingga membocorkan struktur basis data'
    ],
    a: 0,
    w: 'SWEBOK v4 menegaskan kata tanpa angka ("cepat", "andal", "aman") tidak dapat diuji. Kebutuhan NF wajib mencantumkan kondisi/beban, pemicu, respons, ukuran, ambang, dan cara ukur.'
  },

  /* ===== BAB 2: analisis (9 soal) ===== */
  {
    t: 'analisis',
    q: 'Apa kriteria tunggal yang membedakan jalur alternatif (alternative flow) dari jalur eksepsi (exception flow) dalam skenario use case?',
    o: [
      'Apakah tujuan aktor tetap tercapai pada akhir jalur (alternatif = tercapai lewat cara lain; eksepsi = tidak tercapai)',
      'Panjang langkahnya (alternatif < 5 langkah, eksepsi ≥ 5 langkah)',
      'Apakah melibatkan aktor sekunder atau tidak',
      'Apakah ditulis dalam format naratif atau format dua kolom'
    ],
    a: 0,
    w: 'Jalur alternatif adalah variasi sah yang tetap mencapai tujuan aktor (mis. memilih MK dari daftar SIKAD alih-alih mengetik kode). Jalur eksepsi gagal mencapai tujuan, tetapi sistem tetap menolak secara terdefinisi dan menjaga keutuhan data.'
  },
  {
    t: 'analisis',
    q: 'Pada metode OOSE Jacobson (UAS 2006/2007 & 2007/2008), apa arti karakteristik "use case driven"?',
    o: [
      'Model use case menjadi tulang punggung yang menggerakkan seluruh tahap: analisis, perancangan, implementasi, hingga pengujian',
      'Diagram kelas selalu dibuat lebih dulu sebelum mengetahui aktor maupun kebutuhan',
      'Setiap kelas entity wajib memiliki tepat satu use case CRUD',
      'Pengujian hanya boleh dilakukan memakai teknik white-box'
    ],
    a: 0,
    w: 'Use case driven berarti kebutuhan fungsional ditangkap dalam use case, lalu tiap use case direalisasikan menjadi objek analisis/desain, diimplementasikan dalam kode, dan diuji dari skenarionya.'
  },
  {
    t: 'analisis',
    q: 'Dalam klasifikasi objek analisis OOSE (BCE), manakah pasangan peran yang tepat?',
    o: [
      'Boundary = interaksi aktor/sistem luar; Control = orkestrasi/alur use case; Entity = data persisten & logika domain',
      'Boundary = penyimpanan basis data; Control = tampilan tombol; Entity = jaringan internet',
      'Boundary = algoritma hitung denda; Control = penyimpan atribut pasif; Entity = layar antarmuka',
      'Boundary dan Entity sama-sama hanya boleh berkomunikasi langsung tanpa Control'
    ],
    a: 0,
    w: 'Boundary (Interface object) menjembatani aktor/sistem eksternal, Control mengatur jalannya skenario/koordinasi, dan Entity menyimpan informasi inti yang bertahan lama.'
  },
  {
    t: 'analisis',
    q: 'Dalam 6 stereotipe peran Wirfs-Brock (kuliah IF2150), objek seperti Katalog yang bertugas menjaga hubungan/kumpulan objek Buku termasuk stereotipe?',
    o: [
      'Structurer (Penata)',
      'User Interfacer',
      'Controller',
      'External Interfacer'
    ],
    a: 0,
    w: 'Enam stereotipe Wirfs-Brock: Information Holder, Structurer (penata hubungan), Service Provider, Coordinator, Controller, dan Interfacer (user/internal/external).'
  },
  {
    t: 'analisis',
    q: 'Mengapa gaya kendali "terpusat" (centralized control) yang berlebihan sering dikritik pada pemodelan OO?',
    o: [
      'Menghasilkan model domain anemik: semua logika/percabangan menumpuk di controller dan objek domain hanya jadi kantong data',
      'Membuat polimorfisme bekerja terlalu cepat sehingga sulit di-debug',
      'Menghilangkan kebutuhan akan lapisan penyajian (presentation)',
      'Mencegah penggunaan diagram use case di awal analisis'
    ],
    a: 0,
    w: 'Pada gaya terpusat ekstrem, controller membaca data lewat getter, menjalankan if/else panjang, lalu menulis balik lewat setter. Gaya didelegasikan memindahkan keputusan ke pemilik informasinya (memanfaatkan polimorfisme/late binding).'
  },
  {
    t: 'analisis',
    q: 'Pada relasi diagram kelas: Denda melekat pada satu Peminjaman dan tidak bermakna tanpa Peminjaman tersebut. Relasi yang paling tepat adalah?',
    o: [
      'Komposisi (belah ketupat penuh ◆ pada sisi Peminjaman)',
      'Agregasi (belah ketupat kosong ◇) karena Denda dapat hidup sendiri tanpa Peminjaman',
      'Generalisasi (segitiga kosong △) karena Denda adalah jenis Peminjaman',
      'Dependensi putus-putus tanpa multiplicity'
    ],
    a: 0,
    w: 'Komposisi (◆) menyatakan kepemilikan daur hidup penuh (bagian mati bersama keseluruhan). Agregasi (◇) untuk pengelompokan longgar seperti Katalog–Buku.'
  },
  {
    t: 'analisis',
    q: 'Apa perbedaan mendasar antara metode analisis Terstruktur (DFD/ERD) dan Berorientasi Objek (OOA/OOSE) (UAS 2009/2010 & 2010/2011)?',
    o: [
      'Terstruktur memisahkan fungsi/proses (DFD) dari data (ERD), sedangkan OO menyatukan data (atribut) dan perilaku (operasi) di dalam objek',
      'Terstruktur tidak mengenal kebutuhan pengguna, sedangkan OO tidak mengenal basis data',
      'Terstruktur hanya menghasilkan kode C++, sedangkan OO hanya menghasilkan HTML',
      'Terstruktur memakai diagram kelas, sedangkan OO memakai kamus data dan diagram konteks'
    ],
    a: 0,
    w: 'Metode terstruktur memodelkan aliran proses (DFD) dan struktur data (ERD) secara terpisah lalu memetakannya saat perancangan; metode OO membungkus data dan perilaku bersama sebagai objek yang saling berkirim pesan.'
  },
  {
    t: 'analisis',
    q: 'Dalam pemodelan terstruktur, bagaimana aturan penting pada Diagram Konteks (DFD Level 0)?',
    o: [
      'Hanya memuat tepat SATU proses (sistem secara utuh), dikelilingi external entity dan aliran data masuk/keluar, tanpa data store',
      'Harus memecah sistem menjadi minimal 5 proses dan menampilkan seluruh tabel basis data',
      'Menampilkan relasi kardinalitas 1:N antar entitas data seperti ERD',
      'Boleh menghubungkan dua external entity secara langsung tanpa melewati sistem'
    ],
    a: 0,
    w: 'Diagram Konteks (Level 0) mendefinisikan batas sistem: satu bulatan sistem, semua aktor/sistem luar sebagai external entity, dan aliran data yang melintasi batas sistem (data store baru muncul di DFD Level 1).'
  },
  {
    t: 'analisis',
    q: 'Bagaimana hubungan antara DFD (aliran proses) dan ERD (basis data lojik) pada metode terstruktur (UAS 2010/2011)?',
    o: [
      'Data store pada DFD dan struktur aliran data di Kamus Data menjadi kandidat entitas dan atribut pada ERD',
      'Setiap external entity di DFD wajib menjadi foreign key pada semua tabel ERD',
      'DFD dibuat setelah seluruh tabel fisik basis data selesai di-normalisasi',
      'ERD menggantikan fungsi DFD untuk memodelkan urutan pesan waktu nyata'
    ],
    a: 0,
    w: 'Penyimpanan data (data store) pada DFD dan rincian elemennya di Kamus Data diturunkan menjadi entitas, atribut, serta relasi lojik pada ERD.'
  },

  /* ===== BAB 3: arsitektur (9 soal) ===== */
  {
    t: 'arsitektur',
    q: 'Menurut Booch dan kuliah IF2150, definisi paling tajam dari arsitektur perangkat lunak adalah?',
    o: [
      'Sekumpulan keputusan rancangan penting yang mahal untuk diubah (pengorganisasian unsur, pola interaksi, dan prinsip penuntun)',
      'Kumpulan seluruh diagram UML yang dicetak dalam satu poster besar',
      'Struktur folder bawaan kerangka kerja web (seperti folder MVC)',
      'Daftar nama variabel dan pesan galat di antarmuka pengguna'
    ],
    a: 0,
    w: 'Arsitektur adalah keputusannya itu sendiri — terutama keputusan yang mahal dibatalkan bila kode sudah terlanjur bergantung padanya. Diagram hanyalah sarana menggambarkan keputusan tersebut.'
  },
  {
    t: 'arsitektur',
    q: 'Enam bagian wajib dalam Skenario Atribut Mutu (Quality Attribute Scenario) agar tuntutan mutu dapat diuji adalah?',
    o: [
      'Sumber, Stimulus, Artefak, Lingkungan, Respons, dan Ukuran Respons',
      'Aktor, Use Case, Kelas, Atribut, Operasi, dan Multiplicity',
      'Judul, Status, Konteks, Keputusan, Konsekuensi, dan Tanggal',
      'Input, Proses, Output, Basis Data, Jaringan, dan Biaya'
    ],
    a: 0,
    w: 'Keenam bagian skenario mutu mengubah tuntutan kabur ("harus cepat") menjadi spesifikasi terukur: Sumber → Stimulus → Artefak dalam Lingkungan → Respons + Ukuran Respons.'
  },
  {
    t: 'arsitektur',
    q: 'Dalam Architecture Decision Record (ADR), apa kesalahan paling fatal di bagian Konsekuensi?',
    o: [
      'Hanya menuliskan keuntungan/hal baik tanpa mencatat harga (trade-off) yang harus dibayar',
      'Menuliskan dampak pada ukuran seperti keterikatan atau efisiensi pengujian',
      'Mengutip skenario atribut mutu dari SKPL pada bagian Konteks',
      'Memilih arsitektur monolit berlapis untuk sistem berskala kecil-menengah'
    ],
    a: 0,
    w: 'Setiap keputusan arsitektur memiliki pertukaran (trade-off). ADR yang hanya menyebut sisi positif berarti belum menimbang kerugian/risiko yang diterima secara sadar.'
  },
  {
    t: 'arsitektur',
    q: '[Benar/Salah UAS 2011/2012 #2] "Jika suatu modul punya kohesi tinggi, maka modul tersebut adalah modul independen."',
    o: [
      'BENAR (dengan catatan berpasangan dengan low coupling — high cohesion meningkatkan kemandirian fungsional modul)',
      'SALAH — kohesi tinggi berarti modul sangat bergantung pada modul lain',
      'SALAH — kohesi hanya berlaku untuk perangkat keras, bukan perangkat lunak',
      'BENAR — semakin rendah kohesi maka semakin banyak tanggung jawab yang menyatu'
    ],
    a: 0,
    w: 'Modularitas yang baik mensyaratkan functional independence yang diukur oleh dua kriteria: kohesi tinggi (fokus satu tugas) dan coupling rendah. Di UAS 2011/2012 #2 pernyataan ini bernilai BENAR, berlawanan dengan #4 (coupling tinggi → SALAH).'
  },
  {
    t: 'arsitektur',
    q: '[Benar/Salah UAS 2011/2012 #4] "Jika suatu modul nilai coupling-nya tinggi maka modul tersebut modul independen."',
    o: [
      'SALAH — coupling tinggi justru berarti modul sangat terikat/bergantung pada modul lain sehingga tidak independen',
      'BENAR — coupling tinggi membuat perubahan terkurung di satu modul saja',
      'BENAR — coupling tinggi identik dengan penyembunyian informasi yang sempurna',
      'SALAH — coupling tidak memengaruhi kemudahan pemeliharaan'
    ],
    a: 0,
    w: 'Coupling (keterikatan) mengukur derajat kebergantungan antarmodul. Modul independen harus memiliki LOW coupling dan HIGH cohesion.'
  },
  {
    t: 'arsitektur',
    q: '[Benar/Salah UAS 2011/2012 #7] "Penerapan konsep perancangan abstraksi memungkinkan pengembang P/L memperhalus hasil rancangan menjadi lebih detail."',
    o: [
      'BENAR — melalui stepwise refinement dari abstraksi tingkat tinggi menuju detail implementasi secara bertahap',
      'SALAH — abstraksi melarang pengembang membuat rincian prosedur',
      'SALAH — abstraksi hanya dipakai pada tahap pengujian black-box',
      'BENAR — karena abstraksi menghapus semua antarmuka antarmodul'
    ],
    a: 0,
    w: 'Abstraksi (data dan prosedur) dipadukan dengan refinement (penghalusan bertahap) memungkinkan perancang bergerak dari gambaran umum ke rancangan rinci secara terkendali.'
  },
  {
    t: 'arsitektur',
    q: '[Benar/Salah UAS 2011/2012 #9] "Jumlah modul yang semakin banyak memudahkan pengembang P/L untuk mengintegrasikannya."',
    o: [
      'SALAH — terlalu banyak modul justru meningkatkan biaya/kerumitan antarmuka dan integrasi (ada titik optimal modularitas)',
      'BENAR — makin banyak modul selalu makin murah biaya integrasinya hingga nol',
      'BENAR — karena modul dangkal tidak memerlukan antarmuka',
      'SALAH — idealnya seluruh perangkat lunak selalu ditulis dalam tepat satu modul raksasa'
    ],
    a: 0,
    w: 'Kurva biaya modularitas (Pressman): memecah sistem menurunkan biaya per modul, tetapi terlalu banyak modul membuat biaya integrasi melonjak tajam. Di kelas IF2150, ini sejalan dengan menghindari "modul dangkal".'
  },
  {
    t: 'arsitektur',
    q: '[Benar/Salah UAS 2011/2012 #10] "Architectural design memperlihatkan hubungan antar komponen."',
    o: [
      'BENAR — perancangan arsitektural mendefinisikan komponen/subsistem struktural dan pola hubungan/interaksi di antaranya',
      'SALAH — architectural design hanya berisi pseudocode isi satu method',
      'SALAH — hubungan antarkomponen baru ada setelah kode di-deploy',
      'BENAR — tetapi hanya pada sistem yang memakai microservices'
    ],
    a: 0,
    w: 'Tujuan architectural design adalah merancang struktur keseluruhan sistem: komponen utama, antarmuka, dan hubungan/interaksi antar komponen.'
  },
  {
    t: 'arsitektur',
    q: 'Manakah yang merupakan Tiga Aturan Emas (3 Golden Rules) Theo Mandel dalam perancangan User Interface (UAS 2008/2009)?',
    o: [
      '1) Place the user in control, 2) Reduce the user’s memory load, 3) Make the interface consistent',
      '1) Pakai animasi sebanyak mungkin, 2) Sembunyikan tombol batal, 3) Gunakan warna berbeda di tiap halaman',
      '1) High coupling, 2) Low cohesion, 3) Centralized control',
      '1) Ketersediaan, 2) Keamanan, 3) Skalabilitas'
    ],
    a: 0,
    w: 'Tiga Golden Rules UI (Mandel/Pressman): kendali di tangan pengguna (undo, fleksibel), kurangi beban ingatan (pengenalan > hafalan, default wajar), dan antarmuka konsisten.'
  },

  /* ===== BAB 4: interaksi (9 soal) ===== */
  {
    t: 'interaksi',
    q: 'Pada Diagram Sekuens tingkat ranah solusi (kuliah IF2150), manakah daftar lifeline yang SAH?',
    o: [
      'Aktor dan objek/komponen nyata yang tercantum di diagram kelas/arsitektur (mis. Petugas, LayarSirkulasi, LayananSirkulasi, Anggota)',
      'Front End, Back End, Database, dan Server',
      'Satu kotak bernama "Sistem" untuk semua langkah',
      'Nama-nama tabel SQL seperti tbl_peminjaman dan tbl_anggota'
    ],
    a: 0,
    w: 'Front End/Back End/Database adalah nama golongan yang berlaku untuk sistem apa saja. Lifeline ranah solusi wajib aktor atau kelas/komponen nyata dari rancangan.'
  },
  {
    t: 'interaksi',
    q: 'Apa persamaan dan perbedaan utama antara Sequence Diagram dan Collaboration (Communication) Diagram (UAS 2008/2009 & 2009/2010)?',
    o: [
      'Keduanya memodelkan interaksi pesan antarobjek untuk satu skenario (isomorfis); Sequence menekankan urutan WAKTU (vertikal), Collaboration menekankan STRUKTUR tautan antarobjek dengan nomor urut pesan',
      'Sequence untuk metode terstruktur, Collaboration untuk metode OO',
      'Sequence hanya menampilkan atribut, Collaboration hanya menampilkan state mesin',
      'Collaboration tidak memiliki urutan pesan sama sekali'
    ],
    a: 0,
    w: 'Sequence dan Collaboration adalah dua sudut pandang interaksi yang setara secara semantik: Sequence menonjolkan kronologi waktu dari atas ke bawah, sedangkan Collaboration menonjolkan organisasi/tautan objek dengan penomoran (1, 1.1, 2, ...).'
  },
  {
    t: 'interaksi',
    q: 'Apa arti notasi visibility pada Diagram Kelas: "-", "+", dan "#" (UAS 2008/2009)?',
    o: [
      '- (private: hanya kelas itu sendiri), + (public: dapat diakses semua kelas), # (protected: kelas itu sendiri dan subkelas/turunannya)',
      '- (public), + (private), # (package-only)',
      '- (statis), + (abstrak), # (final)',
      '- (hapus atribut), + (tambah atribut), # (komentar)'
    ],
    a: 0,
    w: 'Notasi UML standar: "-" private (enkapsulasi atribut), "+" public (antarmuka operasi), "#" protected (dapat diwariskan/diakses subkelas).'
  },
  {
    t: 'interaksi',
    q: 'Dalam Diagram Sekuens UML 2.5, fragmen gabungan (combined fragment) dengan kata kunci "alt" dipakai untuk?',
    o: [
      'Percabangan dua jalur atau lebih (mis. syarat terpenuhi vs jalur eksepsi), dengan tepat satu cabang dijalankan',
      'Perulangan sejumlah iterasi selama kondisi bernilai benar',
      'Merujuk ke diagram sekuens terpisah agar tetap muat satu halaman',
      'Bagian opsional tunggal tanpa cabang selain itu'
    ],
    a: 0,
    w: 'alt = alternatif/percabangan (if-else), opt = opsional (if tunggal), loop = perulangan, ref = referensi ke diagram sekuens lain.'
  },
  {
    t: 'interaksi',
    q: 'Pada Diagram Komponen dengan notasi bola-soket (lollipop & socket), bila A memiliki soket yang menangkap bola milik B, artinya?',
    o: [
      'A memerlukan layanan yang disediakan B, sehingga A bergantung pada B (soket berada di pihak yang bergantung)',
      'B bergantung pada A karena bola menempel di B',
      'A dan B saling bergantung secara melingkar',
      'A dan B harus ditempatkan pada perangkat keras yang sama'
    ],
    a: 0,
    w: 'Bola (provided interface) menempel pada penyedia layanan (B); soket (required interface) menempel pada pemakai (A). Jadi A bergantung pada B.'
  },
  {
    t: 'interaksi',
    q: 'Dua aturan wajib pada Diagram Komponen berlapis (baris = lapisan, kolom = fungsi) di IF2150 adalah?',
    o: [
      'Hanya boleh memakai lapisan yang sama atau satu lapisan di bawahnya (tidak ke atas/melompati), dan graf kebergantungan bebas lingkaran (asiklik)',
      'Semua komponen wajib terhubung langsung ke lapisan data agar cepat',
      'Satu kelas boleh berada di beberapa komponen sekaligus',
      'Komponen harus diberi nama Front End, Back End, dan Helper'
    ],
    a: 0,
    w: 'Melompati lapisan (mis. Aplikasi langsung memanggil Data melewati Domain) membuat perubahan data merambat; kebergantungan melingkar (cycle) menghalangi pengujian dan rilis terpisah.'
  },
  {
    t: 'interaksi',
    q: 'Dalam Model Tampilan 4+1 Kruchten, Diagram Deployment masuk ke tampilan mana dan menjawab pertanyaan apa?',
    o: [
      'Tampilan Fisik (Physical View) — menjawab di node/mesin fisik atau logis mana tiap komponen dijalankan dan jalur komunikasinya',
      'Tampilan Logis — menjawab struktur atribut dan method tiap kelas',
      'Tampilan Skenario (+1) — menjawab daftar aktor dan use case',
      'Tampilan Proses — menjawab urutan pesan dalam satu skenario'
    ],
    a: 0,
    w: '4+1 Kruchten: Logis (kelas), Proses (sekuens/aktivitas/keadaan), Pengembangan (komponen/paket), Fisik (deployment), dan +1 Skenario (use case).'
  },
  {
    t: 'interaksi',
    q: 'Apa perbedaan fokus antara Activity Diagram dan Statechart (State Machine) Diagram (UAS 2012/2013)?',
    o: [
      'Activity memodelkan alur kerja/aktivitas berurutan atau paralel (termasuk lintas peran/swimlane), sedangkan Statechart memodelkan seluruh daur hidup perubahan keadaan (state) SATU objek akibat event',
      'Activity hanya dipakai untuk perangkat keras, Statechart hanya untuk basis data',
      'Statechart menggantikan Diagram Kelas untuk menulis tipe data atribut',
      'Activity tidak bisa memodelkan percabangan maupun eksekusi paralel'
    ],
    a: 0,
    w: 'Activity diagram berfokus pada aliran aktivitas/workflow (mirip flowchart modern dengan fork/join/swimlane); Statechart berfokus pada siklus keadaan satu objek (mis. status Peminjaman/ATM/Transaksi).'
  },
  {
    t: 'interaksi',
    q: 'Dua jenis aliran data yang diidentifikasi pada tahap awal perancangan arsitektural metode terstruktur (UAS 2008/2009) adalah?',
    o: [
      'Transform flow (input → pusat transformasi → output) dan Transaction flow (satu transaksi memicu salah satu dari banyak jalur aksi)',
      'Forward flow dan Backward flow',
      'Synchronous flow dan Asynchronous flow',
      'Centralized flow dan Delegated flow'
    ],
    a: 0,
    w: 'Pada pemetaan DFD ke Structure Chart (Structured Design), analis mengidentifikasi apakah DFD didominasi Transform Flow (pemetaan transform) atau Transaction Flow (pemetaan transaksi dengan transaction center).'
  },

  /* ===== BAB 5: testing (8 soal) ===== */
  {
    t: 'testing',
    q: 'Apa perbedaan klasik antara Verifikasi dan Validasi (Boehm, UAS 2007/2008)?',
    o: [
      'Verifikasi = "Are we building the product right?" (sesuai spesifikasi); Validasi = "Are we building the right product?" (memenuhi kebutuhan nyata pengguna)',
      'Verifikasi dilakukan oleh pelanggan setelah rilis; Validasi dilakukan oleh compiler',
      'Verifikasi selalu berupa black-box testing; Validasi selalu berupa white-box testing',
      'Keduanya bermakna sama dalam standar IEEE'
    ],
    a: 0,
    w: 'Verifikasi memastikan produk dibangun dengan benar mengikuti spesifikasi tahap sebelumnya; Validasi memastikan produk yang dibangun memang tepat memecahkan masalah pengguna.'
  },
  {
    t: 'testing',
    q: 'Urutan strategi pengujian perangkat lunak tradisional dari lingkup terkecil ke terbesar (UAS 2006/2007) adalah?',
    o: [
      'Unit Testing → Integration Testing → Validation Testing → System Testing',
      'System Testing → Validation Testing → Unit Testing → Integration Testing',
      'Acceptance Testing → Unit Testing → Regression Testing → Code Review',
      'Black-Box Testing → Desain Arsitektur → Coding → Unit Testing'
    ],
    a: 0,
    w: 'Strategi pengujian tradisional bergerak spiral keluar: mulai dari Unit (modul), Integration (antarmuka antarmodul), Validation (terhadap kebutuhan SKPL/alpha-beta), hingga System (keseluruhan sistem termasuk kinerja/keamanan/pemulihan).'
  },
  {
    t: 'testing',
    q: 'Sebuah Flow Graph memiliki 11 edge (E) dan 9 node (N) serta 3 predicate node (P). Berapa nilai Cyclomatic Complexity V(G)?',
    o: [
      '4 — artinya dibutuhkan minimal 4 jalur uji independen (basis path)',
      '2 — karena 11 - 9 = 2',
      '3 — sama dengan jumlah predicate node',
      '20 — hasil E + N'
    ],
    a: 0,
    w: 'Rumus McCabe: V(G) = E − N + 2 = 11 − 9 + 2 = 4, cocok dengan P + 1 = 3 + 1 = 4.'
  },
  {
    t: 'testing',
    q: 'Untuk masukan jumlah SKS yang valid pada rentang 1..24 (step 1), titik uji Boundary Value Analysis (BVA) lengkap (7 nilai) adalah?',
    o: [
      '0, 1, 2, 12, 23, 24, 25',
      '1, 5, 10, 15, 20, 24',
      '-10, 0, 100',
      'Hanya 1 dan 24 saja tanpa nilai di luar batas'
    ],
    a: 0,
    w: 'BVA menguji nilai tepat pada batas dan satu langkah di sekitarnya: min−1 (0), min (1), min+1 (2), nominal (12), max−1 (23), max (24), dan max+1 (25), karena cacat off-by-one (< vs ≤) paling sering terjadi di tepi.'
  },
  {
    t: 'testing',
    q: 'Apa perbedaan utama tahap pengujian pada Domain Engineering dan Application Engineering dalam SPLE (UAS 2025/2026)?',
    o: [
      'Domain Engineering menguji core assets yang dapat dipakai ulang beserta titik variabilitas (commonality & variability); Application Engineering menguji produk turunan spesifik yang telah dikonfigurasi plus fitur unik aplikasi',
      'Domain Engineering hanya melakukan pengujian UI, sedangkan Application Engineering tidak perlu pengujian sama sekali',
      'Application Engineering membangun seluruh core assets dari nol tanpa reuse',
      'Domain Engineering dilakukan setelah produk diserahkan ke pelanggan'
    ],
    a: 0,
    w: 'Dalam SPLE (Software Product Line Engineering), Domain Engineering memverifikasi aset inti dan keterkaitan fitur/variabilitas (sering memakai test artifact reusable), sedangkan Application Engineering memvalidasi konfigurasi produk jadi, interaksi fitur terpilih, dan kebutuhan spesifik pelanggan.'
  },
  {
    t: 'testing',
    q: 'Apa tujuan utama Software Quality Assurance (SQA) (UAS 2006/2007)?',
    o: [
      'Menjamin proses dan produk perangkat lunak memenuhi standar mutu secara sistematis dan terencana di sepanjang daur hidup (pencegahan cacat, bukan sekadar mencari bug di akhir)',
      'Menggantikan seluruh pekerjaan programmer dalam menulis kode sumber',
      'Memastikan proyek selalu selesai lebih cepat dengan menambah tenaga kerja',
      'Hanya menjalankan pengujian antarmuka grafis satu hari sebelum rilis'
    ],
    a: 0,
    w: 'SQA adalah aktivitas payung (umbrella activity) terencana yang meliputi tinjauan teknis formal (FTR), audit standar, pengukuran metrik, dan manajemen perubahan untuk memastikan kualitas sejak awal.'
  },
  {
    t: 'testing',
    q: 'Manakah keunggulan khas pengujian Black-Box dibandingkan White-Box (UAS 2007/2008)?',
    o: [
      'Menguji kesesuaian fungsionalitas dari sudut pandang pengguna/spesifikasi tanpa perlu tahu kode internal, sehingga efektif mendeteksi fungsi yang hilang atau salah antarmuka',
      'Menjamin 100% setiap baris kode dan cabang logika internal tereksekusi',
      'Dapat menemukan dead code dan kesalahan sintaks loop secara langsung',
      'Hanya dapat dilakukan oleh programmer yang menulis fungsi tersebut'
    ],
    a: 0,
    w: 'Black-box fokus pada input/output berdasarkan spesifikasi (menemukan fungsi hilang, salah antarmuka, kesalahan perilaku); White-box memeriksa struktur kode internal (jalur logika, loop, kondisi). Keduanya saling melengkapi.'
  },
  {
    t: 'testing',
    q: '[Benar/Salah UAS 2011/2012 #8] "Refactoring perlu dilakukan untuk memperbaiki kode yang kusut."',
    o: [
      'BENAR — refactoring menata ulang struktur internal kode agar lebih bersih/mudah dipelihara tanpa mengubah perilaku eksternalnya',
      'SALAH — refactoring bertujuan menambah fitur baru ke pengguna akhir',
      'SALAH — kode yang sudah berjalan tidak boleh pernah disentuh lagi',
      'BENAR — dan refactoring tidak memerlukan uji regresi sama sekali'
    ],
    a: 0,
    w: 'Refactoring memperbaiki desain internal kode yang kusut (code smells) tanpa mengubah perilaku eksternal, dan selalu dijaga dengan pengujian (regression test).'
  },

  /* ===== BAB 6: scm (8 soal) ===== */
  {
    t: 'scm',
    q: 'Empat aktivitas utama dalam Software Configuration Management (SCM) (UAS 2025/2026) adalah?',
    o: [
      'Identification, Version & Change Control, Configuration Auditing, dan Status Reporting (Accounting)',
      'Planning, Coding, Compiling, dan Deploying',
      'Elicitation, Specification, Validation, dan Verification',
      'Clone, Commit, Push, dan Merge'
    ],
    a: 0,
    w: 'Empat aktivitas inti SCM: (1) Configuration Identification (identifikasi SCI & baseline), (2) Change/Version Control (kendali perubahan & versi), (3) Configuration Auditing (audit kesesuaian), dan (4) Status Accounting/Reporting (pelaporan status perubahan).'
  },
  {
    t: 'scm',
    q: 'Pada Git (UAS 2025/2026), urutan arti yang tepat untuk clone, commit, push, pull, dan merge adalah?',
    o: [
      'clone=salin repo remote ke lokal; commit=simpan snapshot ke repo lokal; push=kirim commit lokal ke remote; pull=ambil+gabung pembaruan remote ke lokal; merge=gabung riwayat dua branch',
      'clone=gabung branch; commit=kirim ke server; push=unduh dari server; pull=hapus file; merge=salin repo',
      'commit otomatis mengirim kode ke server GitHub tanpa perlu push',
      'pull hanya mengunduh metadata tanpa menggabungkan ke cabang aktif (itu fetch)'
    ],
    a: 0,
    w: 'Ingat pembedanya: commit hanya merekam di repositori LOKAL; push mengirim ke remote; pull = fetch + merge dari remote; merge menggabungkan riwayat cabang.'
  },
  {
    t: 'scm',
    q: '[Benar/Salah UAS 2011/2012 #5] "Penambahan tenaga pemrogram akan mempercepat selesainya proyek pembangunan perangkat lunak."',
    o: [
      'SALAH — menurut Brooks’ Law, menambah orang pada proyek yang terlambat justru membuatnya makin terlambat akibat overhead komunikasi dan pelatihan',
      'BENAR — produktivitas selalu berbanding lurus dengan jumlah pemrogram',
      'BENAR — asalkan memakai bahasa pemrograman berorientasi objek',
      'SALAH — karena pemrogram tidak bisa bekerja dalam tim sama sekali'
    ],
    a: 0,
    w: 'Brooks’ Law (The Mythical Man-Month): jalur komunikasi meningkat kuadratik n(n−1)/2 dan anggota baru menyita waktu anggota lama untuk onboarding.'
  },
  {
    t: 'scm',
    q: '[Benar/Salah UAS 2011/2012 #3] "Perencanaan suatu project software dilakukan di awal pengembangan."',
    o: [
      'BENAR — perencanaan awal (lingkup, estimasi biaya/jadwal, risiko, sumber daya) dilakukan di awal proyek, lalu dipantau dan disesuaikan sepanjang proyek',
      'SALAH — perencanaan baru dilakukan setelah seluruh kode selesai ditulis',
      'SALAH — proyek perangkat lunak tidak memerlukan estimasi risiko',
      'BENAR — dan rencana awal tidak pernah boleh diperbarui walau ada perubahan besar'
    ],
    a: 0,
    w: 'Project planning dilakukan sejak awal untuk menetapkan lingkup, jadwal, anggaran, tim, dan mitigasi risiko (lalu direvisi terkendali bila ada perubahan).'
  },
  {
    t: 'scm',
    q: 'Apa empat aspek lingkup manajemen proyek perangkat lunak (4P Pressman, UAS 2006/2007)?',
    o: [
      'People (manusia/tim), Product (lingkup produk), Process (proses kerja), dan Project (jadwal, biaya, risiko, kendali)',
      'Planning, Programming, Patching, dan Printing',
      'Presentation, Persistence, Protocol, dan Performance',
      'Price, Place, Promotion, dan Packaging'
    ],
    a: 0,
    w: 'Manajemen proyek perangkat lunak berfokus pada 4P: People, Product, Process, dan Project — agar perangkat lunak selesai tepat waktu, sesuai anggaran, dan memenuhi mutu.'
  },
  {
    t: 'scm',
    q: 'Empat model analisis pada Web Engineering (UAS 2007/2008) adalah?',
    o: [
      'Content Model, Interaction Model, Functional Model, dan Configuration Model',
      'DFD, ERD, Statechart, dan Deployment',
      'Waterfall, Spiral, Scrum, dan Kanban',
      'Unit, Integration, Validation, dan System'
    ],
    a: 0,
    w: 'Pressman Web Engineering: Content (objek konten & hubungannya), Interaction (use case, skenario, antarmuka), Functional (operasi pemrosesan sisi server/klien), dan Configuration (lingkungan/infrastruktur tempat WebApp berjalan).'
  },
  {
    t: 'scm',
    q: 'Karakteristik aplikasi Web yang membedakannya dari perangkat lunak konvensional (UAS 2006/2007 & 2007/2008) antara lain?',
    o: [
      'Network-intensive, concurrency tinggi & tak terduga, evolusi kontinu, immediacy (rilis cepat), estetika penting, dan berbasis konten/hipermedia',
      'Selalu berjalan offline di satu komputer tanpa pengguna bersamaan',
      'Tidak membutuhkan keamanan karena terbuka untuk umum',
      'Tidak pernah berubah setelah dirilis pertama kali'
    ],
    a: 0,
    w: 'WebApp bersifat padat jaringan, diakses serentak oleh pengguna beragam, berevolusi terus-menerus, menuntut estetika & keamanan tinggi, serta sarat konten.'
  },
  {
    t: 'scm',
    q: 'Dalam Component-Based Software Engineering (CBSE, UAS 2006/2007), apa perbedaan Component Qualification, Adaptation, dan Composition?',
    o: [
      'Qualification = evaluasi kecocokan komponen kandidat; Adaptation = penyesuaian/wrapping komponen agar cocok arsitektur; Composition = merangkai komponen-komponen menjadi sistem utuh lewat infrastruktur/antarmuka',
      'Qualification = menulis kode dari nol; Adaptation = menghapus komponen; Composition = menguji UI',
      'Qualification = deploy ke server; Adaptation = membuat use case; Composition = git merge',
      'Ketiganya adalah nama lain dari pengujian unit, integrasi, dan sistem'
    ],
    a: 0,
    w: 'CBSE memanfaatkan ulang komponen siap pakai melalui tiga langkah inti: kualifikasi (cek kelayakan & antarmuka), adaptasi (white/grey/black-box wrapping), dan komposisi (integrasi arsitektural).'
  },

  /* ===== BAB 7: kasus (8 soal) ===== */
  {
    t: 'kasus',
    q: 'Pada studi kasus Forum Diskusi Olahraga (UAS 2025/2026), manakah relasi kelas inti yang paling tepat?',
    o: [
      'Anggota (1) — (*) TopikDiskusi; TopikDiskusi (1) ◆— (*) Komentar; Komentar (1) ◆— (*) Respons (Suka/Tidak Suka)',
      'Komentar mewarisi (generalisasi) dari Anggota dan Respons',
      'Hanya satu kelas Forum yang memuat semua atribut tanpa asosiasi',
      'TopikDiskusi adalah subkelas dari Respons'
    ],
    a: 0,
    w: 'Seorang Anggota dapat membuat banyak Topik dan Komentar; satu Topik terdiri dari banyak Komentar (komposisi); tiap Komentar dapat menerima banyak Respons Suka/Tidak Suka (dibatasi 1 respons aktif per anggota per komentar).'
  },
  {
    t: 'kasus',
    q: 'Pada studi kasus Forum Diskusi Olahraga (UAS 2025/2026), kasus uji penting untuk fitur respons Suka/Tidak Suka mencakup?',
    o: [
      'Memberi Suka pertama kali, mengubah Suka menjadi Tidak Suka (tanpa duplikasi hitung), membatalkan respons, dan menolak pengguna yang belum terdaftar',
      'Hanya menguji tombol Suka sekali tanpa mengecek pengguna anonim atau klik berulang',
      'Menguji kecepatan internet pengguna di rumah',
      'Menguji instalasi sistem operasi di server'
    ],
    a: 0,
    w: 'Rancangan kasus uji yang kuat selalu mencakup jalur normal, perubahan keadaan (toggle/ganti respons), dan jalur eksepsi (pengguna belum login/terdaftar, ID komentar tak valid).'
  },
  {
    t: 'kasus',
    q: 'Pada studi kasus Pendaftaran Ulang Mahasiswa / FRS Online (UAS 2009/2010), siapakah aktor eksternal (sekunder) yang dihubungi sistem untuk mencetak KSM?',
    o: [
      'SISKEU (cek status pembayaran SPP) dan SIKAD (daftar matakuliah dibuka & transkrip nilai)',
      'PLN, Telkom, dan PDAM',
      'SIKREDIT dan SIPUSAT',
      'Tidak ada sistem eksternal sama sekali'
    ],
    a: 0,
    w: 'Deskripsi UAS 2009/2010 menyatakan KSM hanya boleh dicetak jika SPP beres (dicek ke SISKEU), sementara daftar matakuliah & transkrip diambil dari SIKAD.'
  },
  {
    t: 'kasus',
    q: 'Pada studi kasus Mesin ATM (UAS 2006/2007), mengapa Petugas Bank dan Nasabah dimodelkan sebagai dua aktor terpisah?',
    o: [
      'Karena memiliki peran, kartu khusus, tampilan menu, dan himpunan use case yang berbeda (Petugas: isi/kurangi uang & unduh transaksi; Nasabah: tarik, transfer, bayar)',
      'Karena Petugas Bank tidak pernah mencetak slip transaksi',
      'Karena dalam UML satu sistem wajib punya maksimal dua aktor',
      'Karena Nasabah bukan merupakan pengguna sistem'
    ],
    a: 0,
    w: 'Aktor mewakili peran yang berinteraksi dengan sistem. Keduanya sama-sama memicu pencetakan slip transaksi (dapat dimodelkan dengan relasi «include» Cetak Slip).'
  },
  {
    t: 'kasus',
    q: 'Pada studi kasus Laporan Keuangan Toko Aneka (UAS 2011/2012 Soal 15), bagaimana relasi antara Laporan, Penjualan, Kehilangan, dan Barang?',
    o: [
      'Laporan mengagregasi/merujuk kumpulan Penjualan (0..*) dan Kehilangan (0..*); masing-masing Penjualan dan Kehilangan berasosiasi dengan Barang (1)',
      'Barang mewarisi dari Laporan dan Penjualan',
      'Kehilangan tidak berhubungan dengan Barang sama sekali',
      'Laporan menyimpan harga satuan barang secara langsung tanpa kelas Barang'
    ],
    a: 0,
    w: 'Laporan mengumpulkan daftar item Penjualan dan Kehilangan pada tanggal tertentu, menghitung subtotal masing-masing serta total diterima (subtotalPenjualan − subtotalKehilangan), sedangkan data nama & harga barang ada pada kelas Barang.'
  },
  {
    t: 'kasus',
    q: 'Pada studi kasus KOMIKU (UAS 2012/2013 Soal 5), empat kelas terlibat dalam Use Case Mencari Komik: fCariKomik, CariKomikMgr, GenreKomik, Komik. Urutan kolaborasi yang benar adalah?',
    o: [
      'Anggota → fCariKomik → CariKomikMgr → GenreKomik & Komik → hasil kembali ke fCariKomik',
      'Anggota → Komik → GenreKomik → fCariKomik (tanpa melewati CariKomikMgr)',
      'GenreKomik → Anggota → CariKomikMgr',
      'CariKomikMgr langsung memanggil aktor Anggota tanpa fCariKomik'
    ],
    a: 0,
    w: 'Mengikuti pola BCE: aktor berinteraksi dengan Boundary (fCariKomik), diteruskan ke Control (CariKomikMgr), yang mengoordinasikan Entity (GenreKomik & Komik) lalu menampilkan hasil lewat Boundary.'
  },
  {
    t: 'kasus',
    q: 'Pada studi kasus SITOKO (UAS 2007/2008), bagaimana peran SIKREDIT terhadap transaksi pembayaran?',
    o: [
      'SIKREDIT adalah aktor sistem eksternal: SITOKO meneruskan info kartu kredit ke SIKREDIT, dan pembayaran baru sah setelah SIKREDIT mengembalikan konfirmasi berhasil',
      'SITOKO memvalidasi sendiri saldo kartu kredit di basis data lokalnya',
      'SIKREDIT adalah operator manusia yang memasukkan daftar barang',
      'Pembayaran langsung dianggap sah sebelum menghubungi SIKREDIT'
    ],
    a: 0,
    w: 'Sesuai deskripsi soal: SITOKO hanya menerima informasi kartu kredit dan meneruskannya ke SIKREDIT; keabsahan pembayaran bergantung pada respons SIKREDIT.'
  },
  {
    t: 'kasus',
    q: 'Pada studi kasus SIPBENGKEL (UAS 2008/2009), apa jalur alternatif / eksepsi yang wajib ada pada Use Case Pendaftaran Layanan?',
    o: [
      'Jika bengkel penuh atau tidak punya alat khusus, sistem menawarkan pendaftaran ke bengkel pusat (SIPUSAT); bila pelanggan setuju, pesanan dikirim ke SIPUSAT, bila menolak pendaftaran dibatalkan',
      'Sistem langsung memaksa pelanggan mendaftar tanpa memberi tahu bengkel penuh',
      'Admin datang memperbaiki kendaraan lewat aplikasi web',
      'Calon pelanggan dilarang melihat informasi layanan sebelum jadi anggota'
    ],
    a: 0,
    w: 'Kebutuhan kunci SIPBENGKEL adalah penanganan kondisi kapasitas penuh/alat tidak tersedia melalui penawaran pengalihan online ke SIPUSAT — ini wajib tampak pada skenario dan fragmen alt di Sequence Diagram.'
  }
];
