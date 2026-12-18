# UU Perseroan Terbatas — Peta Relasi & Struktur Korporasi

Dokumen ini memodelkan **kedudukan dan hubungan antarentitas** dalam Undang-
Undang Nomor 40 Tahun 2007 tentang Perseroan Terbatas, sebagaimana diubah
dengan Undang-Undang Nomor 11 Tahun 2020 dan Undang-Undang Nomor 6 Tahun 2023
tentang Cipta Kerja. Fokusnya adalah hubungan antara undang-undang ini dengan
hukum perusahaan lain, pembagian kewenangan organ Perseroan, tahapan pendirian,
modal dan saham, aksi korporasi, serta akibat hukum atas pelanggaran.

## 1. Kedudukan UUPT dalam Sistem Hukum

UUPT adalah **lex generalis** hukum perusahaan: ia menjadi payung bagi badan
hukum perseroan terbatas di semua sektor. Undang-undang sektoral berlaku sebagai
**lex specialis** sepanjang menyimpang secara khusus, misalnya UU Penanaman
Modal untuk perusahaan penanaman modal asing, UU Asuransi untuk perusahaan
perasuransian, dan UU Pasar Modal untuk Perseroan Terbuka.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef konstitusi fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef umum fill:#f1f5f9,stroke:#64748b,color:#0f172a,font-weight:bold
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef sektoral fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a,font-weight:bold
    classDef pp fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold

    UUD["UUD 1945 Pasal 33<br/>Perekonomian disusun sebagai usaha bersama<br/>berdasarkan asas kekeluargaan"]:::konstitusi
    KUH["KUHPerdata Buku III<br/>Pasal 1320, 1338, dan 1457<br/>perjanjian, perikatan, dan jual beli"]:::umum
    UUPT["UU No. 40 Tahun 2007<br/>Perseroan Terbatas<br/>jo. UU 11/2020 dan UU 6/2023"]:::induk

    UUPM["UU No. 25 Tahun 2007<br/>Penanaman Modal"]:::sektoral
    UUAS["UU No. 40 Tahun 2014<br/>Perasuransian<br/>Pasal 6: bentuk badan hukum"]:::sektoral
    UUPA["UU No. 5 Tahun 1960<br/>UUPA<br/>badan hukum sebagai subjek hak"]:::sektoral
    KEP["UU No. 37 Tahun 2004<br/>Kepailitan dan PKPU"]:::sektoral
    PM["UU No. 8 Tahun 1995<br/>Pasar Modal<br/>Perseroan Terbuka"]:::sektoral

    PP8["PP No. 8 Tahun 2021<br/>Modal dasar serta pendaftaran<br/>PT Usaha Mikro dan Kecil"]:::pp
    PP5["PP No. 5 Tahun 2021<br/>Perizinan Berusaha Berbasis Risiko"]:::pp

    UUD -->|"dasar konstitusional"| UUPT
    KUH -->|"asas perjanjian dan perikatan"| UUPT
    UUPT -->|"PMA wajib berbentuk PT"| UUPM
    UUPT -->|"badan hukum PT untuk perusahaan asuransi"| UUAS
    UUPT -->|"subjek badan hukum pemegang hak"| UUPA
    UUPT -->|"pembubaran dan kepailitan"| KEP
    UUPT -->|"PT Tbk tunduk pada pasar modal"| PM
    UUPT -->|"modal dasar dan PT UMK"| PP8
    UUPM -->|"Perizinan Berusaha"| PP5
```

### Ringkasan Kedudukan dan Fokus

| Dasar hukum | Kedudukan | Pokok yang direlasikan |
|---|---|---|
| UUD 1945 Pasal 33 | Norma konstitusional | Dasar demokrasi ekonomi dan asas kekeluargaan |
| KUHPerdata Buku III | Hukum umum perikatan | Sahnya perjanjian, akibat perjanjian, dan jual beli saham |
| UU No. 40 Tahun 2007 | Undang-undang induk hukum perusahaan | Badan hukum, organ, modal, saham, aksi korporasi, pembubaran |
| UU No. 11 Tahun 2020 dan UU No. 6 Tahun 2023 | Undang-undang perubahan | Pendaftaran badan hukum, modal dasar, PT UMK, perizinan berusaha |
| UU No. 25 Tahun 2007 | Undang-undang sektoral | PMA wajib PT, bidang usaha, fasilitas, dan LKPM |
| UU No. 40 Tahun 2014 | Undang-undang sektoral | Bentuk badan hukum dan kepemilikan perusahaan asuransi |
| UU No. 5 Tahun 1960 | Undang-undang sektoral | Badan hukum sebagai subjek hak atas tanah |
| UU No. 37 Tahun 2004 | Undang-undang sektoral | Kepailitan sebagai sebab pembubaran dan dasar tanggung jawab Direksi |
| UU No. 8 Tahun 1995 | Undang-undang sektoral | Perseroan Terbuka, penawaran umum, dan tata kelola pasar modal |
| PP No. 8 Tahun 2021 | Peraturan pelaksana | Modal dasar, pendirian, perubahan, dan pembubaran PT UMK |
| PP No. 5 Tahun 2021 | Peraturan pelaksana | Perizinan Berusaha berbasis risiko melalui OSS |

## 2. Struktur Organ dan Pembagian Kewenangan

UUPT menganut model **tiga organ**: RUPS, Direksi, dan Dewan Komisaris
(Pasal 1 angka 2). RUPS memegang wewenang yang tidak diberikan kepada Direksi
atau Dewan Komisaris (Pasal 75 ayat (1)); Direksi mengurus dan mewakili
Perseroan (Pasal 92 dan 98); Dewan Komisaris mengawasi dan memberi nasihat
(Pasal 108). Masing-masing organ memiliki kewajiban fidusia dan dapat dimintai
pertanggungjawaban secara pribadi.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef organ fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef tugas fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef hak fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef pengawasan fill:#dcfce7,stroke:#16a34a,color:#14532d

    subgraph RUPS["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>RUPS — organ tertinggi (Pasal 1 angka 4, Pasal 75)</span>"]
        direction TB
        R1["RUPS Tahunan<br/>paling lambat 6 bulan setelah<br/>tahun buku berakhir (Pasal 78(2))"]:::tugas
        R2["RUPS Lain<br/>setiap waktu berdasarkan<br/>kebutuhan (Pasal 78(4))"]:::tugas
        R3["Keputusan di luar RUPS<br/>tertulis dan disetujui bulat<br/>(Pasal 91)"]:::tugas
        R4["Kewenangan yang tidak diberikan<br/>kepada Direksi atau Komisaris<br/>(Pasal 75(1))"]:::organ
    end

    subgraph DIR["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>Direksi — pengurus dan wakil (Pasal 1 angka 5, Pasal 92)</span>"]
        direction TB
        D1["Mengurus Perseroan<br/>sesuai maksud dan tujuan<br/>(Pasal 92(1)-(2))"]:::tugas
        D2["Mewakili Perseroan<br/>di dalam dan di luar pengadilan<br/>(Pasal 98)"]:::tugas
        D3["Menyusun laporan tahunan<br/>dan menyerahkannya kepada RUPS<br/>(Pasal 66)"]:::tugas
        D4["Perbuatan hukum atas kekayaan<br/>lebih dari 50 persen kekayaan bersih<br/>perlu persetujuan RUPS (Pasal 102)"]:::tugas
    end

    subgraph KOM["<span style='font-size:16px;font-weight:bold;color:#14532d'>Dewan Komisaris — pengawas dan penasihat (Pasal 1 angka 6, Pasal 108)</span>"]
        direction TB
        K1["Mengawasi kebijakan dan<br/>jalannya pengurusan (Pasal 108(1))"]:::pengawasan
        K2["Memberi nasihat kepada Direksi<br/>(Pasal 108(1))"]:::pengawasan
        K3["Dapat memanggil RUPS<br/>bila Direksi tidak melakukannya<br/>(Pasal 79(6)-(7))"]:::pengawasan
        K4["Dapat memberhentikan sementara<br/>anggota Direksi (Pasal 106)"]:::pengawasan
    end

    subgraph PS["<span style='font-size:16px;font-weight:bold;color:#78350f'>Pemegang Saham</span>"]
        direction TB
        P1["Satu saham satu suara<br/>kecuali ditentukan lain<br/>(Pasal 84(1))"]:::hak
        P2["Gugatan derivatif atas nama Perseroan<br/>paling sedikit 1/10 saham<br/>(Pasal 97(6) dan 114(6))"]:::hak
        P3["Hak pemegang saham minoritas<br/>atas penggantian yang wajar<br/>(Pasal 62)"]:::hak
    end

    R4 -->|"mengangkat dan memberhentikan"| D1
    R4 -->|"mengangkat dan memberhentikan"| K1
    R1 -->|"mengesahkan laporan tahunan"| D3
    R2 -->|"menyetujui aksi korporasi"| D4
    D3 -->|"menyampaikan laporan"| R1
    K1 -->|"melaporkan hasil pengawasan"| R1
    K1 -->|"mengawasi dan menasihati"| D1
    P1 -->|"menghadiri dan memberi suara"| R4
    P2 -->|"menggugat Direksi atau Komisaris"| D1
    P3 -->|"exit atau penggantian wajar"| R4
```

### Ringkasan Organ dan Kewenangan

| Organ | Kewenangan utama | Batas dan pertanggungjawaban | Pasal |
|---|---|---|---|
| RUPS | Mengubah anggaran dasar, mengangkat dan memberhentikan Direksi serta Komisaris, mengesahkan laporan tahunan, menyetujui aksi korporasi dan pembubaran | Wewenang yang tidak diberikan kepada organ lain; keputusan di luar RUPS harus tertulis dan bulat | 1 angka 4, 19, 21, 75, 78, 89, 91 |
| Direksi | Mengurus Perseroan, mewakili Perseroan, menyusun laporan tahunan, mengajukan pailit setelah persetujuan RUPS | Wajib itikad baik dan penuh tanggung jawab; tanggung jawab pribadi dan tanggung renteng bila lalai | 1 angka 5, 66, 92, 97, 98, 102, 104 |
| Dewan Komisaris | Mengawasi kebijakan dan jalannya pengurusan, memberi nasihat, memanggil RUPS, memberhentikan sementara Direksi | Wajib itikad baik dan kehati-hatian; tanggung jawab pribadi dan tanggung renteng bila lalai | 1 angka 6, 106, 108, 114, 115 |
| Pemegang saham | Menghadiri RUPS, memberi suara, menggugat organ yang merugikan Perseroan | Tidak bertanggung jawab pribadi atas perikatan Perseroan, kecuali syarat badan hukum tidak terpenuhi atau terjadi penyalahgunaan | 3, 62, 84, 97(6), 114(6) |

## 3. Pendirian dan Status Badan Hukum

Pendirian Perseroan merupakan rangkaian perbuatan hukum: kesepakatan pendiri,
akta notaris, pengajuan nama, pendaftaran, dan pengumuman. Sejak perubahan
melalui UU Cipta Kerja, status badan hukum diperoleh **setelah pendaftaran**
dan bukti pendaftaran diterbitkan (Pasal 7 ayat (4)), bukan lagi semata-mata
melalui Keputusan Menteri. Perseroan yang memenuhi kriteria Usaha Mikro dan
Kecil dapat didirikan oleh satu orang melalui pernyataan pendirian
(Pasal 153A–153J).

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef input fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef risiko fill:#fee2e2,stroke:#ef4444,color:#7f1d1d
    classDef khusus fill:#f3e8ff,stroke:#9333ea,color:#581c87

    P["Pendiri<br/>Pasal 7(1): 2 orang atau lebih<br/>setiap pendiri mengambil saham"]:::input
    A["Akta notaris dalam bahasa Indonesia<br/>Pasal 7(1) dan Pasal 8<br/>anggaran dasar dan keterangan lain"]:::proses
    N["Pengajuan nama Perseroan<br/>Pasal 9(2) dan Pasal 16<br/>tata cara diatur PP"]:::proses
    D["Pendaftaran elektronik kepada Menteri<br/>Pasal 9-10<br/>format isian dan dokumen pendukung"]:::proses
    S["Status badan hukum<br/>Pasal 7(4): setelah didaftarkan<br/>dan mendapat bukti pendaftaran"]:::hasil
    R1["RUPS pertama<br/>Pasal 13(2) dan 14(5)<br/>paling lambat 60 hari"]:::proses
    PUB["Daftar Perseroan dan pengumuman<br/>Pasal 29-30<br/>Tambahan Berita Negara"]:::hasil
    B["Akta pendirian batal<br/>bila tidak diajukan dalam 60 hari<br/>Pasal 10(6)"]:::risiko
    U["PT Usaha Mikro dan Kecil<br/>Pasal 153A-153J<br/>didirikan 1 orang, pernyataan pendirian"]:::khusus

    P --> A --> N --> D --> S --> R1 --> PUB
    A -.->|"melewati tenggat 60 hari"| B
    P -.->|"memenuhi kriteria UMK"| U
    U -.->|"didaftarkan secara elektronik"| D
```

### Ringkasan Tahapan Pendirian

| Tahap | Perbuatan | Dasar pasal | Akibat hukum |
|---|---|---|---|
| 1 | Pendiri sepakat dan mengambil bagian saham | Pasal 7 ayat (1)-(2) | Perseroan didirikan oleh paling sedikit 2 orang; PT UMK dapat 1 orang |
| 2 | Akta pendirian dibuat notaris dalam bahasa Indonesia | Pasal 7 ayat (1), Pasal 8 | Memuat anggaran dasar dan keterangan pendiri, Direksi, Komisaris, serta pemegang saham |
| 3 | Pengajuan nama dan pendaftaran elektronik | Pasal 9-10, Pasal 16 | Nama harus memenuhi syarat; pendaftaran disertai dokumen pendukung |
| 4 | Penerbitan bukti pendaftaran | Pasal 7 ayat (4) | Perseroan memperoleh status badan hukum |
| 5 | RUPS pertama | Pasal 13 ayat (2), Pasal 14 ayat (5) | Mengesahkan perbuatan hukum calon pendiri dalam 60 hari |
| 6 | Pencatatan dan pengumuman | Pasal 29-30 | Data masuk Daftar Perseroan dan diumumkan dalam Tambahan Berita Negara |
| Khusus | PT UMK atau perseroan perorangan | Pasal 153A-153J | Pernyataan pendirian, pemegang saham perseorangan, laporan keuangan, dan pembubaran khusus |

## 4. Modal, Saham, dan Aksi Korporasi

Modal Perseroan terdiri atas modal dasar, modal ditempatkan, dan modal disetor.
Sejak UU Cipta Kerja, besaran modal dasar ditentukan berdasarkan keputusan
pendiri dan diatur lebih lanjut dengan PP (Pasal 32 sebagaimana diubah).
Perlindungan modal dan kekayaan Perseroan diwujudkan melalui larangan saham
milik sendiri, pembatasan pembelian kembali saham, serta persetujuan RUPS untuk
penambahan dan pengurangan modal. Aksi korporasi strategis memerlukan kuorum
dan suara yang lebih tinggi. Penggabungan dan peleburan bahkan mengakhiri
Perseroan tanpa likuidasi (Pasal 122 ayat (2)), sedangkan pembubaran pada
umumnya diikuti likuidasi (bagian 5).

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef modal fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef aksi fill:#fef3c7,stroke:#d97706,color:#78350f

    subgraph MODAL["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>Modal dan Saham</span>"]
        direction TB
        M1["Modal dasar<br/>Pasal 31-32<br/>besaran ditentukan pendiri<br/>dan diatur PP 8/2021"]:::modal
        M2["Modal ditempatkan dan disetor<br/>paling sedikit 25 persen modal dasar<br/>Pasal 33"]:::modal
        M3["Setoran dalam uang atau bentuk lain<br/>nilai wajar oleh ahli independen<br/>Pasal 34"]:::modal
        M4["Larangan saham milik sendiri<br/>Pasal 36<br/>wajib dialihkan dalam 1 tahun"]:::modal
        M5["Pembelian kembali saham<br/>Pasal 37-40<br/>maksimum 10 persen modal ditempatkan"]:::modal
        M6["Penambahan dan pengurangan modal<br/>Pasal 41-47<br/>persetujuan RUPS dan kreditor"]:::modal
    end

    subgraph AKSI["<span style='font-size:16px;font-weight:bold;color:#78350f'>Aksi Korporasi</span>"]
        direction TB
        A1["RUPS menyetujui<br/>kuorum 3/4 dan suara 3/4<br/>Pasal 89 dan 127"]:::aksi
        A2["Penggabungan dan peleburan<br/>Pasal 122-124<br/>aktiva dan pasiva beralih karena hukum"]:::aksi
        A3["Pengambilalihan saham<br/>Pasal 125<br/>beralihnya pengendalian"]:::aksi
        A4["Pemisahan murni atau tidak murni<br/>Pasal 135"]:::aksi
        A5["Akta notaris, persetujuan atau<br/>pemberitahuan kepada Menteri,<br/>dan pengumuman (Pasal 128-133)"]:::aksi
    end

    M1 --> M2 --> M3
    M4 -.->|"peralihan karena hukum, hibah,<br/>atau hibah wasiat"| M5
    M5 --> M6
    M6 --> A1
    A1 --> A2
    A1 --> A3
    A1 --> A4
    A2 --> A5
    A3 --> A5
    A4 --> A5
```

### Ringkasan Modal dan Saham

| Pokok | Ketentuan | Pasal |
|---|---|---|
| Modal dasar | Wajib dimiliki; besaran ditentukan keputusan pendiri; diatur PP | 31-32 |
| Modal ditempatkan dan disetor | Paling sedikit 25 persen dari modal dasar; dibuktikan bukti setoran sah | 33 |
| Setoran bentuk lain | Dinilai berdasarkan nilai wajar atau oleh ahli yang tidak terafiliasi | 34 |
| Larangan saham milik sendiri | Perseroan dilarang memiliki sahamnya sendiri; pengecualian peralihan karena hukum, hibah, atau hibah wasiat; wajib dialihkan dalam 1 tahun | 36 |
| Pembelian kembali saham | Tidak boleh membuat kekayaan bersih lebih kecil dari modal ditempatkan ditambah cadangan wajib; maksimum 10 persen modal ditempatkan; berlaku paling lama 3 tahun | 37-40 |
| Penambahan modal | Persetujuan RUPS; hak memesan efek terlebih dahulu bagi pemegang saham | 41-43 |
| Pengurangan modal | Persetujuan RUPS dan Menteri; kreditor dapat mengajukan keberatan dalam 60 hari | 44-47 |

### Ringkasan Aksi Korporasi

| Perbuatan | Persetujuan dan syarat | Akibat hukum | Pasal |
|---|---|---|---|
| Penggabungan | RUPS 3/4; rancangan dan persetujuan Komisaris; pengumuman kepada kreditor | Perseroan yang menggabungkan diri berakhir karena hukum; aktiva dan pasiva beralih | 122-124, 127-133 |
| Peleburan | RUPS 3/4; rancangan; akta peleburan menjadi dasar akta pendirian Perseroan baru | Perseroan lama berakhir; Perseroan baru memperoleh aktiva dan pasiva | 122-124, 128-130 |
| Pengambilalihan | RUPS 3/4 bagi badan hukum berbentuk Perseroan; memperhatikan anggaran dasar dan hak pemegang saham | Pengendalian beralih kepada pihak pengambil alih | 125-127, 131 |
| Pemisahan | RUPS 3/4; pemisahan murni atau tidak murni | Seluruh atau sebagian aktiva dan pasiva beralih; Perseroan lama berakhir atau tetap ada | 135-136 |

## 5. Pembubaran dan Likuidasi

Pembubaran mengakhiri keberadaan Perseroan, tetapi status badan hukumnya baru
berakhir setelah likuidasi selesai dan dicatat serta diumumkan oleh Menteri
(Pasal 143 dan 152). Pengecualian berlaku bagi penggabungan dan peleburan:
Perseroan yang menggabungkan atau meleburkan diri berakhir karena hukum tanpa
likuidasi (Pasal 122 ayat (2)). Pada pembubaran biasa, Perseroan tidak dapat
melakukan perbuatan hukum baru kecuali membereskan urusan likuidasi.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef sebab fill:#f8fafc,stroke:#64748b,color:#0f172a
    classDef bubar fill:#fee2e2,stroke:#ef4444,color:#7f1d1d
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold

    subgraph SEBAB["<span style='font-size:16px;font-weight:bold;color:#0f172a'>Sebab pembubaran (Pasal 142 ayat (1))</span>"]
        direction LR
        S1["Keputusan RUPS"]:::sebab
        S2["Jangka waktu berdirinya berakhir"]:::sebab
        S3["Penetapan pengadilan"]:::sebab
        S4["Dicabutnya kepailitan atau<br/>harta pailit dalam keadaan insolvensi"]:::sebab
        S5["Pencabutan izin usaha"]:::sebab
    end

    LK["Penunjukan likuidator<br/>Pasal 142(3) dan 146 ayat (2)<br/>oleh RUPS, pengadilan, atau Direksi<br/>bila RUPS tidak menunjuk"]:::bubar
    PB["Pemberitahuan pembubaran<br/>Pasal 147<br/>kepada kreditor dan Menteri<br/>dalam 30 hari sejak pembubaran"]:::bubar
    PH["Pemberesan harta<br/>Pasal 149<br/>pengumpulan kekayaan dan utang,<br/>pembayaran kreditor lalu pemegang saham"]:::bubar
    BH["Berakhirnya status badan hukum<br/>Pasal 143 dan 152<br/>dicatat dan diumumkan oleh Menteri"]:::hasil

    S1 --> LK
    S2 --> LK
    S3 --> LK
    S4 --> LK
    S5 --> LK
    LK --> PB --> PH --> BH
```

### Ringkasan Pembubaran dan Likuidasi

| Tahap | Perbuatan | Dasar pasal |
|---|---|---|
| Sebab pembubaran | Keputusan RUPS, jangka waktu berdirinya berakhir, penetapan pengadilan, dicabutnya kepailitan, harta pailit dalam keadaan insolvensi, atau dicabutnya izin usaha | 142 ayat (1) |
| Penunjukan likuidator | Ditunjuk oleh RUPS atau ditetapkan oleh pengadilan; bila RUPS tidak menunjuk, Direksi bertindak selaku likuidator | 142 ayat (3), 146 ayat (2) |
| Pemberitahuan | Dalam 30 hari sejak pembubaran, likuidator memberitahukan kepada kreditor melalui surat kabar dan Berita Negara serta kepada Menteri; tagihan diajukan paling lambat 60 hari sejak pengumuman | 147 |
| Pemberesan harta | Pencatatan dan pengumpulan kekayaan dan utang, pembayaran kepada kreditor, lalu pembayaran sisa kekayaan kepada pemegang saham | 149 |
| Berakhirnya badan hukum | Likuidator memberitahukan dan mengumumkan hasil likuidasi; Menteri mencatat berakhirnya status badan hukum dan menghapus nama Perseroan dari daftar Perseroan | 143, 152 |
| Pengecualian | Penggabungan dan peleburan mengakhiri Perseroan karena hukum tanpa likuidasi; ketentuan pencatatan berakhirnya status berlaku juga bagi penggabungan, peleburan, atau pemisahan | 122 ayat (2), 152 ayat (6) |

## 6. Peta Akibat Hukum dan Sanksi

Berbeda dari UU Asuransi, UUPT **tidak memuat ketentuan pidana khusus**.
Pasal 155 menegaskan bahwa tanggung jawab Direksi dan Dewan Komisaris menurut
UUPT tidak mengurangi ketentuan hukum pidana umum. Konsekuensi pelanggaran
UUPT terutama bersifat **perdata dan administratif**: batal demi hukum,
tanggung jawab pribadi atau tanggung renteng, pembubaran oleh pengadilan, dan
sanksi administratif yang diatur peraturan perundang-undangan lain.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef sumber fill:#f8fafc,stroke:#64748b,color:#0f172a
    classDef batal fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold
    classDef tanggung fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef bubar fill:#e0e7ff,stroke:#4f46e5,color:#312e81,font-weight:bold
    classDef pidana fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold
    classDef adm fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold

    subgraph SUMBER["<span style='font-size:16px;font-weight:bold;color:#0f172a'>Perbuatan atau keadaan yang dilanggar</span>"]
        direction TB
        S1["Pemegang saham kurang dari 2 orang<br/>lebih dari 6 bulan<br/>Pasal 7(6)"]:::sumber
        S2["Perbuatan calon pendiri tidak<br/>dicantumkan dalam akta<br/>Pasal 12(4)"]:::sumber
        S3["Pembelian kembali saham melanggar<br/>batas Pasal 37(1)<br/>Pasal 37(2)-(3)"]:::sumber
        S4["Pengangkatan Direksi atau Komisaris<br/>tidak memenuhi syarat<br/>Pasal 95(1) dan 112(1)"]:::sumber
        S5["Laporan keuangan tidak benar<br/>atau menyesatkan<br/>Pasal 69(3)"]:::sumber
        S6["Direksi atau Komisaris lalai<br/>menjalankan tugas<br/>Pasal 97(3)-(4) dan 114(3)-(4)"]:::sumber
        S7["Kepailitan karena kesalahan Direksi<br/>atau Komisaris<br/>Pasal 104(2) dan 115(1)"]:::sumber
        S8["Tidak melaksanakan CSR<br/>Pasal 74(1)"]:::sumber
        S9["Tidak menyesuaikan anggaran dasar<br/>dalam 1 tahun<br/>Pasal 157(3)-(4)"]:::sumber
        S10["Perbuatan pidana di luar UUPT<br/>Pasal 155"]:::sumber
    end

    subgraph AKIBAT["<span style='font-size:16px;font-weight:bold;color:#17233b'>Akibat hukum</span>"]
        direction TB
        A1["Batal demi hukum"]:::batal
        A2["Tanggung jawab pribadi<br/>atau tanggung renteng"]:::tanggung
        A3["Pembubaran oleh pengadilan<br/>atau berakhirnya status"]:::bubar
        A4["Sanksi administratif<br/>sesuai peraturan perundang-undangan"]:::adm
        A5["Pertanggungjawaban pidana umum<br/>menurut KUHP"]:::pidana
    end

    S1 --> A2
    S1 --> A3
    S2 --> A1
    S3 --> A1
    S3 --> A2
    S4 --> A1
    S5 --> A2
    S6 --> A2
    S7 --> A2
    S8 --> A4
    S9 --> A3
    S10 --> A5
```

### Ringkasan Akibat Hukum

| Perbuatan atau keadaan | Akibat hukum | Dasar pasal |
|---|---|---|
| Pemegang saham kurang dari 2 orang lebih dari 6 bulan | Pemegang saham bertanggung jawab pribadi; pengadilan dapat membubarkan Perseroan | 7 ayat (6) |
| Perbuatan calon pendiri tidak dicantumkan dalam akta | Tidak menimbulkan hak dan kewajiban serta tidak mengikat Perseroan | 12 ayat (4) |
| Pembelian kembali saham melanggar batas | Batal demi hukum; Direksi bertanggung renteng atas kerugian pemegang saham beritikad baik | 37 ayat (2)-(3) |
| Pengangkatan Direksi atau Komisaris tidak memenuhi syarat | Batal karena hukum sejak diketahui; perbuatan setelah batal menjadi tanggung jawab pribadi | 95 ayat (1), 112 ayat (1) |
| Laporan keuangan tidak benar atau menyesatkan | Direksi dan Komisaris bertanggung renteng terhadap pihak yang dirugikan | 69 ayat (3) |
| Direksi atau Komisaris lalai menjalankan tugas | Tanggung jawab pribadi dan tanggung renteng atas kerugian Perseroan | 97 ayat (3)-(4), 114 ayat (3)-(4) |
| Kepailitan karena kesalahan Direksi atau Komisaris | Tanggung renteng atas kewajiban yang tidak terlunasi dari harta pailit | 104 ayat (2), 115 ayat (1) |
| Tidak melaksanakan Tanggung Jawab Sosial dan Lingkungan | Sanksi sesuai ketentuan peraturan perundang-undangan | 74 ayat (3) |
| Tidak menyesuaikan anggaran dasar dalam 1 tahun | Dapat dibubarkan berdasarkan putusan pengadilan | 157 ayat (3)-(4) |
| Perbuatan pidana di luar UUPT | Pertanggungjawaban menurut KUHP dan undang-undang pidana terkait | 155 |

## Cara Membaca Relasi

- **UUPT sebagai lex generalis** berlaku untuk semua Perseroan, sedangkan UU
  sektoral seperti UU Penanaman Modal, UU Asuransi, dan UU Pasar Modal berlaku
  sebagai **lex specialis** apabila mengatur secara khusus.
- **RUPS → Direksi dan Dewan Komisaris** menunjukkan garis pertanggungjawaban
  organ: RUPS mengangkat dan memberhentikan, Direksi melaporkan, dan Komisaris
  menyampaikan hasil pengawasan. Garis **Komisaris → Direksi** adalah fungsi
  pengawasan dan pemberian nasihat, bukan hubungan komando operasional.
- **Pendirian → status badan hukum** menegaskan bahwa sejak UU Cipta Kerja
  status badan hukum diperoleh melalui pendaftaran, bukan melalui Keputusan
  Menteri. PT UMK memiliki jalur khusus melalui pernyataan pendirian.
- **Modal → aksi korporasi → pembubaran** menunjukkan siklus hidup Perseroan:
  modal menjadi dasar kegiatan, aksi korporasi mengubah struktur atau
  pengendalian, dan pembubaran mengakhiri status badan hukum melalui likuidasi.
- **Peta akibat hukum** memperlihatkan bahwa pelanggaran UUPT umumnya
  menimbulkan akibat perdata (batal demi hukum atau tanggung jawab pribadi),
  bukan pidana khusus. Pasal 155 hanya menghubungkan UUPT dengan hukum pidana
  umum.
