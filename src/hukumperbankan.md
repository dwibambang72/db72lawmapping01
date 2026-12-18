# Hukum Perbankan — Peta Relasi Kelembagaan, Perizinan, Pengawasan, dan Sanksi

Dokumen ini memodelkan **hubungan antarentitas dan antarkewajiban** dalam hukum
perbankan Indonesia. Fokusnya adalah kerangka kelembagaan pasca UU No. 4 Tahun
2023 tentang Pengembangan dan Penguatan Sektor Keuangan (P2SK) dan UU No. 4
Tahun 2026 yang mengubah UU P2SK, perizinan dan kelembagaan bank, kegiatan usaha
dan rahasia bank, pengawasan serta penjaminan simpanan, dan penegakan hukum.
Rujukan utamanya adalah UU Perbankan, UU Bank Syariah, UU OJK, UU Bank
Indonesia, dan UU LPS.

## 1. Kedudukan dan Kerangka Kelembagaan Perbankan

UU No. 7 Tahun 1992 jo. UU No. 10 Tahun 1998 tentang Perbankan adalah
**undang-undang induk** yang mengatur kelembagaan, kegiatan usaha, serta cara
dan proses bank melaksanakan kegiatan usahanya. UU No. 21 Tahun 2008 tentang
Perbankan Syariah berlaku sebagai **lex specialis** bagi bank syariah dan unit
usaha syariah. Sejak UU P2SK dan UU No. 4 Tahun 2026, fungsi pengaturan dan
pengawasan mikroprudensial berada pada OJK, stabilitas moneter dan sistem
pembayaran pada Bank Indonesia, sedangkan penjaminan simpanan, penjaminan
polis, dan resolusi bank serta asuransi berada pada LPS.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef konstitusi fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef terkait fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a,font-weight:bold
    classDef pelaksana fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold

    UUD["UUD 1945<br/>Pasal 23D dan Pasal 33<br/>dasar kebijakan moneter dan perekonomian"]:::konstitusi
    UUP["UU No. 7 Tahun 1992<br/>jo. UU No. 10 Tahun 1998<br/>tentang Perbankan<br/>jo. UU No. 4 Tahun 2023 dan<br/>UU No. 4 Tahun 2026"]:::induk

    UBS["UU No. 21 Tahun 2008<br/>Perbankan Syariah<br/>jo. UU No. 4 Tahun 2023 dan<br/>UU No. 4 Tahun 2026"]:::terkait
    OJK["Otoritas Jasa Keuangan<br/>UU No. 21 Tahun 2011<br/>pengaturan dan pengawasan<br/>mikroprudensial perbankan"]:::pelaksana
    BI["Bank Indonesia<br/>UU No. 23 Tahun 1999<br/>stabilitas nilai rupiah, sistem pembayaran,<br/>dan stabilitas sistem keuangan"]:::terkait
    LPS["Lembaga Penjamin Simpanan<br/>UU No. 24 Tahun 2004<br/>penjaminan simpanan, penjaminan polis,<br/>resolusi bank dan asuransi"]:::terkait

    UUD -->|"dasar konstitusional"| UUP
    UUP -->|"kerangka khusus bank syariah"| UBS
    UUP -->|"pengaturan dan pengawasan"| OJK
    UUP -->|"kebijakan moneter dan sistem pembayaran"| BI
    UUP -->|"penjaminan dan resolusi"| LPS
```

### Ringkasan Kedudukan dan Fokus

| Dasar hukum | Kedudukan | Pokok yang direlasikan |
|---|---|---|
| UUD 1945 Pasal 23D dan Pasal 33 | Norma konstitusional | Independensi bank sentral dan kerangka perekonomian nasional |
| UU No. 7 Tahun 1992 jo. UU No. 10 Tahun 1998 | Undang-undang induk perbankan | Kelembagaan bank, perizinan, kegiatan usaha, rahasia bank, pengawasan, sanksi |
| UU No. 21 Tahun 2008 | Undang-undang khusus perbankan syariah | Jenis bank syariah, kegiatan usaha syariah, rahasia bank syariah, pengawasan |
| UU No. 4 Tahun 2023 (P2SK) dan UU No. 4 Tahun 2026 | Undang-undang perubahan | Penguatan kelembagaan, perluasan fungsi LPS, tata kelola OJK dan BI, penyidikan, konsolidasi perbankan |
| UU No. 21 Tahun 2011 | Undang-undang OJK | Tugas dan wewenang pengaturan serta pengawasan sektor jasa keuangan, termasuk perbankan |
| UU No. 23 Tahun 1999 | Undang-undang Bank Indonesia | Tujuan dan tugas Bank Indonesia di bidang moneter, sistem pembayaran, dan stabilitas sistem keuangan |
| UU No. 24 Tahun 2004 | Undang-undang LPS | Penjaminan simpanan, penjaminan polis, resolusi bank, dan resolusi perusahaan asuransi |
| UU No. 4 Tahun 2026 | Undang-undang perubahan UU P2SK | Penguatan koordinasi, penyelidikan dan penyidikan, keadilan restoratif, evaluasi kinerja oleh DPR, serta peta jalan konsolidasi bank |

## 2. Perizinan dan Kelembagaan Bank

Bank hanya dapat didirikan dan menjalankan usaha setelah memperoleh **izin
usaha dari OJK** (Pasal 16 UU Perbankan). Bank Umum berbentuk perseroan
terbatas, sedangkan Bank Perekonomian Rakyat (sebelumnya Bank Perkreditan
Rakyat) berbentuk perseroan terbatas atau koperasi (Pasal 21). Merger,
konsolidasi, akuisisi, dan pemisahan bank wajib memperoleh izin OJK (Pasal 28).
UU P2SK sebagaimana diubah UU No. 4 Tahun 2026 menugaskan OJK menyusun peta
jalan konsolidasi Bank Umum (Pasal 28B UU Perbankan) dan Bank Umum Syariah
(Pasal 17B UU Bank Syariah).

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef input fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef sanksi fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold
    classDef khusus fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold

    BENTUK["Bentuk badan hukum<br/>Pasal 21 UU Perbankan<br/>Bank Umum: perseroan terbatas<br/>BPR: perseroan terbatas atau koperasi"]:::proses
    IZIN["Izin usaha dari OJK<br/>Pasal 16 UU Perbankan<br/>Bank Umum, BPR, dan Bank Syariah"]:::hasil
    OPS["Kegiatan usaha bank<br/>Bank Umum, Bank Perekonomian Rakyat,<br/>Bank Umum Syariah, Unit Usaha Syariah"]:::proses
    AKSI["Merger, konsolidasi, akuisisi,<br/>atau pemisahan<br/>wajib izin OJK (Pasal 28)"]:::proses
    JALUR["Peta jalan konsolidasi oleh OJK<br/>Bank Umum: Pasal 28B UU Perbankan<br/>Bank Umum Syariah: Pasal 17B UU Bank Syariah<br/>UU No. 4 Tahun 2026"]:::khusus
    TANPA["Pihak tanpa izin usaha OJK"]:::input
    PIDANA["Penghimpunan dana tanpa izin<br/>Pasal 46 UU Perbankan<br/>penjara 5-15 tahun<br/>denda Rp50-600 miliar"]:::sanksi

    BENTUK --> IZIN --> OPS --> AKSI
    JALUR -.->|"mendorong konsolidasi"| AKSI
    TANPA --> PIDANA
```

### Ringkasan Perizinan dan Kelembagaan

| Pokok | Ketentuan | Dasar hukum |
|---|---|---|
| Bentuk badan hukum | Bank Umum berbentuk perseroan terbatas; Bank Perekonomian Rakyat berbentuk perseroan terbatas atau koperasi | UU Perbankan Pasal 21 |
| Izin usaha | Bank wajib memperoleh izin usaha dari OJK sebelum menjalankan kegiatan usaha; syarat meliputi permodalan, kepemilikan, kepengurusan, dan kelayakan rencana kerja | UU Perbankan Pasal 16 |
| Bank syariah | Bank Umum Syariah, Unit Usaha Syariah, dan Bank Perekonomian Rakyat Syariah tunduk pada UU Bank Syariah dan pengawasan OJK | UU No. 21 Tahun 2008 |
| Aksi korporasi | Merger, konsolidasi, akuisisi, dan pemisahan wajib mendapat izin OJK | UU Perbankan Pasal 28 |
| Konsolidasi bank | OJK menyusun peta jalan konsolidasi Bank Umum dan Bank Umum Syariah; ketentuan lanjut diatur dalam POJK | UU Perbankan Pasal 28B dan UU Bank Syariah Pasal 17B jo. UU No. 4 Tahun 2026 |
| Perluasan kegiatan usaha | UU No. 4 Tahun 2026 memperluas cakupan kegiatan usaha Bank Umum dan Bank Umum Syariah serta menyesuaikan penanganan piutang macet UMKM | UU No. 4 Tahun 2026 |
| Penghimpunan dana tanpa izin | Dilarang dan diancam pidana penjara 5 sampai 15 tahun serta denda Rp50 miliar sampai Rp600 miliar | UU Perbankan Pasal 46 |

## 3. Kegiatan Usaha dan Rahasia Bank

Bank menghimpun dana masyarakat dan menyalurkannya dalam bentuk kredit atau
pembiayaan, baik secara konvensional maupun berdasarkan prinsip syariah. Dalam
menjalankan kegiatan itu bank dan pihak terafiliasi terikat **rahasia bank**
(Pasal 40 UU Perbankan; Pasal 41 UU Bank Syariah). Rahasia bank tidak bersifat
mutlak: Pasal 40A UU Perbankan dan Pasal 41A UU Bank Syariah menetapkan
pengecualian, sedangkan pembukaannya harus melalui mekanisme yang ditentukan,
termasuk izin OJK untuk kepentingan peradilan pidana dan bantuan timbal balik
pidana. Pelanggaran rahasia bank diancam pidana.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef risiko fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold
    classDef sanksi fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold

    USAHA["Kegiatan usaha bank<br/>UU Perbankan dan UU Bank Syariah<br/>konvensional dan syariah"]:::induk
    DANA["Penghimpunan dana<br/>giro, tabungan, deposito<br/>atau simpanan berdasarkan prinsip syariah"]:::proses
    KREDIT["Penyaluran kredit atau pembiayaan<br/>konvensional dan syariah"]:::proses
    RAHASIA["Rahasia bank<br/>Pasal 40 UU Perbankan<br/>Pasal 41 UU Bank Syariah<br/>wajib dijaga bank dan pihak terafiliasi"]:::risiko
    PENGECUALIAN["Pengecualian rahasia bank<br/>Pasal 40A huruf a-l UU Perbankan<br/>Pasal 41A UU Bank Syariah"]:::proses
    OTORISASI["Mekanisme pembukaan rahasia bank<br/>Pasal 40B-40C, 42, 44-44C<br/>Pasal 44A: persetujuan nasabah<br/>dan permintaan ahli waris"]:::proses
    SANKSI["Pembocoran rahasia bank<br/>Pasal 47 ayat (2) UU Perbankan<br/>penjara 2-4 tahun<br/>denda Rp4-8 miliar"]:::sanksi

    USAHA --> DANA
    USAHA --> KREDIT
    USAHA -.->|"melahirkan kewajiban"| RAHASIA
    RAHASIA --> PENGECUALIAN --> OTORISASI
    RAHASIA -.->|"dilanggar"| SANKSI
```

### Ringkasan Kegiatan Usaha dan Rahasia Bank

| Pokok | Ketentuan | Dasar hukum |
|---|---|---|
| Kegiatan usaha | Bank menghimpun dana masyarakat dan menyalurkannya melalui kredit atau pembiayaan; UU No. 4 Tahun 2026 memperluas cakupan kegiatan usaha Bank Umum dan Bank Umum Syariah | UU Perbankan, UU Bank Syariah, UU No. 4 Tahun 2026 |
| Prinsip syariah | Bank syariah dan unit usaha syariah menjalankan kegiatan usaha berdasarkan prinsip syariah dan diawasi OJK | UU No. 21 Tahun 2008 |
| Rahasia bank | Bank dan pihak terafiliasi wajib merahasiakan informasi nasabah penyimpan | UU Perbankan Pasal 40; UU Bank Syariah Pasal 41 |
| Pengecualian | Antara lain kepentingan peradilan perdata dan pidana, permintaan kurator atau likuidator, persetujuan nasabah, permintaan ahli waris, tukar-menukar informasi antarbank, bantuan timbal balik pidana, dan kepentingan lain yang ditentukan | UU Perbankan Pasal 40A; UU Bank Syariah Pasal 41A |
| Mekanisme pembukaan | OJK berwenang memberi izin pembukaan rahasia bank untuk perkara pidana dan bantuan timbal balik pidana; nasabah dapat memberikan persetujuan tertulis; ahli waris berhak memperoleh keterangan simpanan | UU Perbankan Pasal 40B-40C, 42, 44-44C |
| Persetujuan nasabah dan ahli waris | Bank wajib memberikan rahasia bank kepada pihak yang ditunjuk nasabah berdasarkan persetujuan tertulis; ahli waris sah berhak memperoleh keterangan simpanan nasabah yang meninggal | UU Perbankan Pasal 44A |
| Sanksi pelanggaran rahasia | Anggota komisaris, direksi, pegawai bank, atau pihak terafiliasi yang membocorkan rahasia bank diancam pidana | UU Perbankan Pasal 47 ayat (2) |
| Kerja sama dan kewajiban penerima informasi | Pihak yang memperoleh informasi rahasia bank wajib menjaga kerahasiaannya | UU Perbankan Pasal 40C |

## 4. Pengawasan, Penjaminan Simpanan, dan Resolusi Bank

Pengawasan perbankan bersifat **mikroprudensial** dan menjadi kewenangan OJK
(Pasal 6-9 UU OJK): menetapkan peraturan, memberi izin, memeriksa, dan mengenakan
sanksi. Bank Indonesia menjaga stabilitas nilai rupiah, sistem pembayaran, dan
turut menjaga stabilitas sistem keuangan. LPS berfungsi menjamin simpanan,
menjamin polis asuransi, turut memelihara stabilitas sistem keuangan, serta
melakukan resolusi bank dan perusahaan asuransi. UU No. 4 Tahun 2026 memperkuat
LPS sebagai badan hukum yang independen dan bertanggung jawab kepada Presiden,
serta memberi DPR kewenangan mengevaluasi kinerja LPS, OJK, dan Bank Indonesia
melalui Pasal 9A UU P2SK.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef otoritas fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef risiko fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold
    classDef khusus fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold

    OJK["OJK<br/>pengaturan dan pengawasan<br/>mikroprudensial<br/>Pasal 6-9 UU OJK"]:::otoritas
    BI["Bank Indonesia<br/>moneter, sistem pembayaran,<br/>dan stabilitas sistem keuangan<br/>Pasal 7-8 UU BI"]:::otoritas
    LPS["LPS<br/>penjaminan simpanan dan polis,<br/>resolusi bank dan asuransi<br/>Pasal 2, 4-6 UU LPS"]:::otoritas
    BANK["Bank<br/>Bank Umum, Bank Perekonomian Rakyat,<br/>Bank Umum Syariah"]:::proses
    RESOLUSI["Bank Dalam Resolusi<br/>LPS mengambil alih hak dan wewenang<br/>RUPS, kepemilikan, dan pengurusan<br/>Pasal 40 UU Perbankan"]:::risiko
    NASABAH["Nasabah penyimpan<br/>simpanan dijamin sesuai ketentuan<br/>maksimum Rp2 miliar per nasabah<br/>per bank"]:::hasil
    STAB["Stabilitas sistem keuangan<br/>koordinasi Bank Indonesia,<br/>OJK, dan LPS"]:::khusus

    OJK -->|"izin, aturan, pemeriksaan"| BANK
    OJK -.->|"menetapkan bank dalam resolusi"| RESOLUSI
    BANK -->|"gagal sehat"| RESOLUSI
    LPS -->|"melaksanakan resolusi"| RESOLUSI
    LPS -->|"menjamin simpanan"| NASABAH
    BANK -->|"hubungan simpanan"| NASABAH
    BI --> STAB
    OJK --> STAB
    LPS --> STAB
```

### Ringkasan Pengawasan, Penjaminan, dan Resolusi

| Lembaga atau fungsi | Pokok ketentuan | Dasar hukum |
|---|---|---|
| OJK | Mengatur dan mengawasi sektor perbankan, menetapkan izin, melakukan pemeriksaan, dan mengenakan sanksi administratif | UU No. 21 Tahun 2011 Pasal 6-9 |
| Bank Indonesia | Menetapkan dan melaksanakan kebijakan moneter, mengatur sistem pembayaran, dan turut menjaga stabilitas sistem keuangan | UU No. 23 Tahun 1999 Pasal 7-8 jo. UU P2SK dan UU No. 4 Tahun 2026 |
| LPS sebagai lembaga | Badan hukum yang independen, transparan, dan akuntabel; bertanggung jawab kepada Presiden | UU No. 24 Tahun 2004 Pasal 2 dan Pasal 4-6 jo. UU No. 4 Tahun 2026 |
| Fungsi LPS | Penjaminan simpanan, penjaminan polis asuransi, turut memelihara stabilitas sistem keuangan, resolusi bank, dan resolusi perusahaan asuransi | UU No. 24 Tahun 2004 Pasal 4-6 jo. UU No. 4 Tahun 2026 |
| Penjaminan simpanan | Simpanan nasabah dijamin sampai batas maksimum yang ditetapkan, yaitu Rp2 miliar per nasabah per bank sesuai ketentuan pelaksana | UU No. 24 Tahun 2004 dan peraturan pelaksana |
| Resolusi bank | LPS mengambil alih hak dan wewenang RUPS, kepemilikan, pengurusan, dan kepentingan lain pada bank yang ditetapkan sebagai bank dalam resolusi | UU Perbankan Pasal 40 jo. UU No. 24 Tahun 2004 |
| Evaluasi kinerja | DPR dapat mengevaluasi kinerja LPS, OJK, dan Bank Indonesia berdasarkan laporan kinerja kelembagaan; hasil evaluasi dan rekomendasi bersifat mengikat | UU P2SK Pasal 9A jo. UU No. 4 Tahun 2026 |
| Koordinasi | Bank Indonesia, OJK, dan LPS berkoordinasi menjaga stabilitas sistem keuangan sesuai kewenangan masing-masing | UU No. 4 Tahun 2026 dan ketentuan terkait |

## 5. Sanksi dan Penegakan Hukum Perbankan

Pelanggaran ketentuan perbankan menimbulkan sanksi administratif dari OJK atau
Bank Indonesia dan, untuk perbuatan tertentu, sanksi pidana berdasarkan UU
Perbankan sebagaimana diubah UU P2SK. UU No. 4 Tahun 2026 menambahkan Pasal
278A-278O ke dalam UU P2SK yang mengatur penyelidikan dan penyidikan di sektor
jasa keuangan serta keadilan restoratif. Penyidik OJK berkoordinasi dan berada
di bawah pengawasan penyidik Polri (Pasal 278C ayat (13)), sedangkan keadilan
restoratif dapat diterapkan pada tahap penyelidikan, penyidikan, penuntutan,
dan persidangan dengan syarat yang ditentukan (Pasal 278F).

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef sumber fill:#f8fafc,stroke:#64748b,color:#0f172a,font-weight:bold
    classDef adm fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef pidana fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a,font-weight:bold

    PELANGGARAN["Pelanggaran ketentuan<br/>perbankan dan tindak pidana<br/>di sektor perbankan"]:::sumber
    ADMIN["Sanksi administratif<br/>ditetapkan OJK atau Bank Indonesia<br/>peringatan, denda, pembatasan kegiatan usaha,<br/>pembekuan, atau pencabutan izin"]:::adm
    PID_IZIN["Pidana penghimpunan dana tanpa izin<br/>Pasal 46 UU Perbankan<br/>penjara 5-15 tahun<br/>denda Rp50-600 miliar"]:::pidana
    PID_RAHASIA["Pidana rahasia bank<br/>Pasal 47 ayat (1)-(2)<br/>penjara 2-4 tahun<br/>denda Rp4-200 miliar"]:::pidana
    PID_BUKU["Pidana pencatatan palsu dan<br/>penyalahgunaan pengendalian<br/>Pasal 49-50A<br/>penjara 3-15 tahun<br/>denda Rp5-200 miliar"]:::pidana
    PID_KORP["Pidana korporasi<br/>Pasal 50B-50D<br/>denda dan pidana tambahan"]:::pidana
    PROSES["Penyelidikan dan penyidikan<br/>Pasal 278A-278O UU P2SK<br/>Polri dan penyidik OJK<br/>Pasal 278C ayat (13): koordinasi dan<br/>pengawasan penyidik Polri<br/>Keadilan restoratif Pasal 278F"]:::proses

    PELANGGARAN --> ADMIN
    PELANGGARAN --> PID_IZIN
    PELANGGARAN --> PID_RAHASIA
    PELANGGARAN --> PID_BUKU
    PELANGGARAN --> PID_KORP
    PELANGGARAN --> PROSES
```

### Ringkasan Sanksi dan Penegakan Hukum

| Jenis atau perbuatan | Pokok ketentuan | Dasar pasal |
|---|---|---|
| Sanksi administratif | Ditetapkan oleh OJK atau Bank Indonesia sesuai kewenangan, antara lain peringatan, denda, pembatasan kegiatan usaha, pembekuan, dan pencabutan izin | UU OJK, UU Perbankan, dan ketentuan OJK atau BI |
| Menghimpun dana tanpa izin | Pidana penjara 5 sampai 15 tahun dan denda Rp50 miliar sampai Rp600 miliar | UU Perbankan Pasal 46 |
| Memaksa bank memberi informasi | Pidana penjara 2 sampai 4 tahun dan denda Rp10 miliar sampai Rp200 miliar | UU Perbankan Pasal 47 ayat (1) |
| Membocorkan rahasia bank | Anggota komisaris, direksi, pegawai, atau pihak terafiliasi: pidana penjara 2 sampai 4 tahun dan denda Rp4 miliar sampai Rp8 miliar | UU Perbankan Pasal 47 ayat (2) |
| Tidak memberi keterangan atau melaksanakan perintah | Pidana penjara dan denda sesuai ketentuan, antara lain Pasal 47A, 48, dan 50 | UU Perbankan Pasal 47A, 48, 50 |
| Pencatatan palsu | Pelaku bank: pidana penjara 5 sampai 15 tahun dan denda Rp10 miliar sampai Rp200 miliar; pihak lain: 3 sampai 8 tahun dan denda Rp5 miliar sampai Rp100 miliar | UU Perbankan Pasal 49 |
| Pemegang saham menyuruh melakukan | Pidana penjara 7 sampai 15 tahun dan denda Rp10 miliar sampai Rp200 miliar | UU Perbankan Pasal 50A |
| Korporasi | Pertanggungjawaban pidana korporasi, denda, pidana tambahan, dan kewajiban ganti kerugian | UU Perbankan Pasal 50B-50D |
| Penyelidikan dan penyidikan | Dilakukan Polri dan penyidik OJK; penyidik OJK berkoordinasi dan berada di bawah pengawasan penyidik Polri; penyidik Polri berwenang melakukan penyelidikan dan penyidikan | UU P2SK Pasal 278A-278O jo. UU No. 4 Tahun 2026 |
| Keadilan restoratif | Dapat diterapkan pada tahap penyelidikan, penyidikan, penuntutan, dan persidangan dengan syarat pidana pertama dan atau bukan pengulangan, kecuali pidana denda atau kealpaan | UU P2SK Pasal 278F jo. UU No. 4 Tahun 2026 |
| Koordinasi kelembagaan | Ketentuan Pasal 49, 50, dan 51 UU OJK dihapus; pengaturan penyidikan diintegrasikan ke dalam UU P2SK | UU No. 4 Tahun 2026 |

## Cara Membaca Relasi

- **UU Perbankan sebagai induk** berlaku bagi bank konvensional dan menjadi
  rujukan umum bagi bank syariah; UU Bank Syariah mengisi kekhususan, sedangkan
  UU OJK, UU Bank Indonesia, dan UU LPS membagi kewenangan kelembagaan.
- **Izin usaha → kegiatan usaha → aksi korporasi** adalah rantai kelembagaan
  bank. Tanpa izin OJK, kegiatan bank dilarang dan dapat berujung pada Pasal 46.
  Merger, konsolidasi, akuisisi, dan pemisahan memerlukan izin OJK, sedangkan
  peta jalan konsolidasi diarahkan melalui Pasal 28B dan Pasal 17B.
- **Kegiatan usaha → rahasia bank → pengecualian** menunjukkan bahwa rahasia
  bank adalah kewajiban pokok, tetapi dapat dibuka melalui mekanisme yang sah:
  izin OJK, persetujuan nasabah, permintaan ahli waris, atau pengecualian lain
  dalam Pasal 40A dan Pasal 41A.
- **OJK, Bank Indonesia, dan LPS** memiliki fungsi berbeda: OJK mengawasi
  kesehatan dan kepatuhan bank, Bank Indonesia menjaga moneter dan sistem
  pembayaran, sedangkan LPS menjamin simpanan dan menjalankan resolusi.
- **Jalur pidana** tidak lagi sepenuhnya diatur dalam UU OJK. Pasal 49-51 UU OJK
  dihapus melalui UU P2SK sebagaimana diubah UU No. 4 Tahun 2026, sedangkan
  penyelidikan dan penyidikan kini mengacu pada Pasal 278A-278O UU P2SK dengan
  koordinasi dan pengawasan penyidik Polri.
