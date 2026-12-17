# UU Pertanahan — Peta Relasi Dasar Hukum Pertanahan Indonesia

Dokumen ini memodelkan **hubungan antardasar hukum pertanahan** di Indonesia,
mulai dari norma konstitusi, undang-undang induk (UUPA), undang-undang
sektoral, peraturan pelaksana, hingga ketentuan teknis. Fokusnya adalah
kedudukan setiap peraturan, objek yang diaturnya, dan keterkaitannya satu sama
lain dalam sistem hukum agraria/pertanahan.

## 1. Hierarki dan Relasi Dasar Hukum Pertanahan

UUPA menjadi payung pokok hukum pertanahan nasional. Peraturan lain
menambahkan, melengkapi, atau mengubah ketentuan UUPA sesuai bidangnya:
jaminan atas tanah, pendaftaran, penatagunaan, penataan ruang, pengadaan
tanah, rumah susun, perlindungan lahan pertanian, perumahan, penanaman modal,
dan perubahan melalui Cipta Kerja.

```mermaid
flowchart LR
    UUD["UUD 1945 Pasal 33 ayat (3)<br/>Bumi, air, ruang angkasa, dan kekayaan alam<br/>dikuasai negara untuk kemakmuran rakyat"]:::konstitusi
    TAP["TAP MPR IX/MPR/2001<br/>Pembaruan Agraria dan Pengelolaan SDA"]:::konstitusi
    UUPA["UU No. 5 Tahun 1960 (UUPA)<br/>Peraturan Dasar Pokok-Pokok Agraria<br/>Induk hukum pertanahan"]:::induk

    UUD -->|"dasar konstitusional"| UUPA
    TAP -->|"arah kebijakan agraria"| UUPA

    UU_56["UU No. 56 Tahun 1960<br/>Penetapan Luas Tanah Pertanian<br/>(land reform)"]:::uu
    UU_HT["UU No. 4 Tahun 1996<br/>Hak Tanggungan atas Tanah"]:::uu
    UU_PR["UU No. 26 Tahun 2007<br/>Penataan Ruang"]:::uu
    UU_25["UU No. 25 Tahun 2007 jo. UU 11/2020<br/>Penanaman Modal"]:::uu
    UU_LP2B["UU No. 41 Tahun 2009<br/>Perlindungan Lahan Pertanian<br/>Pangan Berkelanjutan"]:::uu
    UU_PKP["UU No. 1 Tahun 2011<br/>Perumahan dan Kawasan Permukiman"]:::uu
    UU_RUSUN["UU No. 20 Tahun 2011<br/>Rumah Susun"]:::uu
    UU_PT["UU No. 2 Tahun 2012<br/>Pengadaan Tanah untuk Kepentingan Umum"]:::uu
    UU_CK["UU No. 11 Tahun 2020 jo. UU No. 6 Tahun 2023<br/>Cipta Kerja — klaster agraria/pertanahan"]:::uu

    UUPA -->|"tanah pertanian & land reform"| UU_56
    UUPA -->|"hak jaminan atas tanah"| UU_HT
    UUPA -->|"pemanfaatan ruang"| UU_PR
    UUPA -->|"hak atas tanah untuk penanaman modal"| UU_25
    UUPA -->|"Lahan Pertanian Pangan Berkelanjutan"| UU_LP2B
    UUPA -->|"penyediaan perumahan"| UU_PKP
    UUPA -->|"hak atas tanah & satuan rumah susun"| UU_RUSUN
    UUPA -->|"tanah untuk kepentingan umum"| UU_PT
    UUPA -->|"pembaruan pengaturan hak atas tanah"| UU_CK

    PP_PPAT["PP No. 37 Tahun 1998 jo. PP No. 24 Tahun 2016<br/>Jabatan Pejabat Pembuat Akta Tanah"]:::pp
    PP_40["PP No. 40 Tahun 1996<br/>HGU, HGB, dan Hak Pakai atas Tanah"]:::pp
    PP_24["PP No. 24 Tahun 1997<br/>Pendaftaran Tanah"]:::pp
    PP_16["PP No. 16 Tahun 2004<br/>Penatagunaan Tanah"]:::pp
    PP_18["PP No. 18 Tahun 2021<br/>Hak Pengelolaan, Hak atas Tanah,<br/>Satuan Rumah Susun, dan Pendaftaran Tanah"]:::pp
    PP_19["PP No. 19 Tahun 2021<br/>Penyelenggaraan Pengadaan Tanah<br/>untuk Kepentingan Umum"]:::pp
    PP_21["PP No. 21 Tahun 2021<br/>Penyelenggaraan Penataan Ruang"]:::pp
    PP_64["PP No. 64 Tahun 2021<br/>Badan Bank Tanah"]:::pp

    UUPA -->|"pendaftaran & PPAT"| PP_PPAT
    UUPA -->|"pelaksanaan HGU/HGB/Hak Pakai"| PP_40
    UUPA -->|"Pasal 19: pendaftaran tanah"| PP_24
    UUPA -->|"penatagunaan"| PP_16
    UU_CK -->|"aturan pelaksana baru hak atas tanah"| PP_18
    UUPA -->|"satuan rumah susun & pendaftaran"| PP_18
    UU_PT -->|"mekanisme pengadaan tanah"| PP_19
    UU_PR -->|"rencana tata ruang & KKPR"| PP_21
    UU_CK -->|"Bank Tanah"| PP_64
    PP_24 -->|"perubahan pengaturan pendaftaran"| PP_18
    PP_40 -->|"pembaruan hak atas tanah"| PP_18
    UU_HT -->|"APHT & PPAT"| PP_PPAT

    PERMEN_18["Permen ATR/BPN No. 18 Tahun 2021<br/>Tata Cara Penetapan Hak Pengelolaan<br/>dan Hak atas Tanah"]:::permen
    PP_18 -->|"ketentuan teknis penetapan hak"| PERMEN_18
    UU_CK -->|"pelaksanaan teknis"| PERMEN_18

    classDef konstitusi fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef uu fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a,font-weight:bold
    classDef pp fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef permen fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold
```

### Ringkasan Kedudukan Setiap Dasar Hukum

| Dasar hukum | Kedudukan | Pokok yang direlasikan |
|---|---|---|
| UUD 1945 Pasal 33 ayat (3) | Norma konstitusional tertinggi | Dasar hak menguasai negara atas tanah dan kekayaan alam |
| TAP MPR IX/MPR/2001 | Ketetapan MPR | Arah pembaruan agraria dan pengelolaan sumber daya alam |
| UU No. 5 Tahun 1960 (UUPA) | Undang-undang induk | Hak menguasai negara, macam hak atas tanah, pendaftaran tanah |
| UU No. 56 Tahun 1960 | Undang-undang land reform | Penetapan luas tanah pertanian dan pembatasan penguasaan tanah |
| UU No. 4 Tahun 1996 | Undang-undang sektoral | Hak Tanggungan sebagai jaminan atas tanah dan benda terkait |
| UU No. 26 Tahun 2007 | Undang-undang sektoral | Penataan ruang, RTRW, KKPR, pemanfaatan tanah |
| UU No. 25 Tahun 2007 | Undang-undang sektoral | Kepemilikan hak atas tanah dalam kerangka penanaman modal |
| UU No. 41 Tahun 2009 | Undang-undang sektoral | Perlindungan lahan pertanian pangan berkelanjutan (LP2B) |
| UU No. 1 Tahun 2011 | Undang-undang sektoral | Perumahan, kawasan permukiman, penyediaan tanah perumahan |
| UU No. 20 Tahun 2011 | Undang-undang sektoral | Rumah susun, satuan rumah susun, tanah bersama |
| UU No. 2 Tahun 2012 | Undang-undang sektoral | Pengadaan tanah untuk kepentingan umum dan ganti kerugian |
| UU No. 11 Tahun 2020 jo. UU No. 6 Tahun 2023 | Undang-undang perubahan | Perubahan ketentuan agraria/pertanahan, Hak Pengelolaan, Bank Tanah |
| PP No. 37 Tahun 1998 jo. PP No. 24 Tahun 2016 | Peraturan pelaksana | Jabatan PPAT, akta peralihan, APHT, dan akta terkait tanah |
| PP No. 40 Tahun 1996 | Peraturan pelaksana | Hak Guna Usaha, Hak Guna Bangunan, dan Hak Pakai |
| PP No. 24 Tahun 1997 | Peraturan pelaksana | Pendaftaran tanah dan penerbitan sertifikat |
| PP No. 16 Tahun 2004 | Peraturan pelaksana | Penatagunaan tanah |
| PP No. 18 Tahun 2021 | Peraturan pelaksana | Hak Pengelolaan, hak atas tanah, satuan rumah susun, pendaftaran tanah |
| PP No. 19 Tahun 2021 | Peraturan pelaksana | Tahapan dan pelaksanaan pengadaan tanah |
| PP No. 21 Tahun 2021 | Peraturan pelaksana | Penyelenggaraan penataan ruang |
| PP No. 64 Tahun 2021 | Peraturan pelaksana | Badan Bank Tanah |
| Permen ATR/BPN No. 18 Tahun 2021 | Peraturan teknis | Tata cara penetapan Hak Pengelolaan dan Hak atas Tanah |

## 2. Relasi Hak Menguasai Negara dan Hak atas Tanah

Hak Menguasai Negara (HMN) dalam UUPA Pasal 2 menjadi sumber kewenangan
negara untuk mengatur, mengurus, dan mengelola tanah. Hak-hak atas tanah
dalam UUPA Pasal 4 dan Pasal 16 diberikan kepada subjek hukum tertentu,
dapat dialihkan, didaftarkan, dan dijaminkan sesuai jenisnya.

```mermaid
flowchart TB
    HMN["Hak Menguasai Negara (HMN)<br/>UUPA Pasal 2"]:::induk

    subgraph HAT["Hak atas Tanah — UUPA Pasal 4 & Pasal 16<br/>UUPA, PP 18/2021"]
        HM["Hak Milik<br/>subjek: WNI<br/>turun-temurun, terkuat, terpenuh"]:::hak
        HGU["Hak Guna Usaha (HGU)<br/>subjek: badan hukum<br/>usaha pertanian, perkebunan, peternakan"]:::hak
        HGB["Hak Guna Bangunan (HGB)<br/>subjek: WNI / badan hukum<br/>mendirikan & memiliki bangunan"]:::hak
        HP["Hak Pakai<br/>subjek: WNI / badan hukum / instansi<br/>menggunakan & memungut hasil"]:::hak
        HPel["Hak Pengelolaan<br/>dasar pengelolaan tanah negara<br/>UUPA jo. PP 18/2021"]:::hak
        HS["Hak Sewa<br/>untuk bangunan<br/>UUPA"]:::hak
    end

    HT["Hak Tanggungan<br/>UU No. 4 Tahun 1996<br/>jaminan pelunasan utang"]:::jaminan
    SARUSUN["Satuan Rumah Susun (Sarusun)<br/>UU No. 20 Tahun 2011<br/>dapat berdiri di atas HGB/Hak Pakai/Hak Milik"]:::khusus
    SERTIPIKAT["Sertifikat / Bukti Hak<br/>PP 24/1997 jo. PP 18/2021"]:::validasi
    RTRW["Rencana Tata Ruang (RTRW/RDTR)<br/>UU 26/2007 jo. PP 21/2021<br/>KKPR"]:::validasi

    HMN -->|"menetapkan & memberi hak"| HM
    HMN -->|"menetapkan & memberi hak"| HGU
    HMN -->|"menetapkan & memberi hak"| HGB
    HMN -->|"menetapkan & memberi hak"| HP
    HMN -->|"menetapkan"| HPel
    HMN -->|"menyewakan"| HS

    HM -->|"dapat dijaminkan"| HT
    HGU -->|"dapat dijaminkan"| HT
    HGB -->|"dapat dijaminkan"| HT
    HP -->|"dapat dijaminkan"| HT
    HPel -->|"dapat dijaminkan"| HT

    HAT -->|"didaftarkan"| SERTIPIKAT
    HAT -->|"wajib sesuai peruntukan ruang"| RTRW
    HGB -->|"dapat dibangun"| SARUSUN
    HAT -->|"dapat menjadi objek Sarusun"| SARUSUN
    SARUSUN -->|"didaftarkan"| SERTIPIKAT

    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef hak fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a,font-weight:bold
    classDef jaminan fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold
    classDef khusus fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef validasi fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
```

## 3. Relasi Entitas Administrasi dan Sengketa Pertanahan

Diagram ER ini menghubungkan subjek hukum, tanah, hak atas tanah, sertifikat,
peralihan hak, pembebanan Hak Tanggungan, pengadaan tanah, dan data tata ruang
yang menjadi rujukan administrasi pertanahan.

```mermaid
erDiagram
    SUBJEK_HUKUM ||--o{ HAK_ATAS_TANAH : memegang
    TANAH ||--o{ HAK_ATAS_TANAH : dibebani
    HAK_ATAS_TANAH ||--o| SERTIFIKAT : dibuktikan
    HAK_ATAS_TANAH ||--o{ PERALIHAN_HAK : dialihkan
    HAK_ATAS_TANAH ||--o{ HAK_TANGGUNGAN : dijaminkan
    SUBJEK_HUKUM ||--o{ PERALIHAN_HAK : melakukan
    PERJANJIAN_UTANG ||--o| HAK_TANGGUNGAN : dijamin
    TANAH ||--o{ PENATAAN_RUANG : berada_dalam
    PENGADAAN_TANAH ||--o{ TANAH : membebaskan
    HAK_ATAS_TANAH ||--o{ SATUAN_RUMAH_SUSUN : dapat_dibangun
    SUBJEK_HUKUM ||--o{ SATUAN_RUMAH_SUSUN : memiliki

    SUBJEK_HUKUM {
        string id
        string nama
        string jenis
        string kewarganegaraan
        string status_cakap
    }

    TANAH {
        string id
        string nomor_bidang
        string lokasi
        decimal luas
        string jenis_tanah
    }

    HAK_ATAS_TANAH {
        string id
        string jenis_hak
        date tanggal_mulai
        date tanggal_berakhir
        string status
    }

    SERTIFIKAT {
        string id
        string nomor_sertifikat
        date tanggal_terbit
        string jenis_hak
        string status
    }

    PERALIHAN_HAK {
        string id
        string bentuk_peralihan
        date tanggal
        string akta_ppat
    }

    HAK_TANGGUNGAN {
        string id
        string nomor_apht
        string jenis_hak
        decimal nilai_jaminan
        date tanggal_daftar
    }

    PERJANJIAN_UTANG {
        string id
        date tanggal
        decimal pokok_utang
        string debitur
        string kreditur
    }

    PENATAAN_RUANG {
        string id
        string jenis_rencana
        string zona
        string status
    }

    PENGADAAN_TANAH {
        string id
        string proyek
        string dasar_kepentingan
        date tanggal
        string status_ganti_kerugian
    }

    SATUAN_RUMAH_SUSUN {
        string id
        string nomor_sarusun
        string jenis_hak
        string bagian_bersama
    }
```

## Cara Membaca Relasi

- **UUD 1945 → UUPA → UU sektoral → PP → Permen** menunjukkan hierarki
  normatif: semakin ke bawah, aturan semakin teknis dan operasional.
- **Hak Menguasai Negara (HMN)** bukan berarti negara memiliki tanah secara
  pribadi, melainkan negara memiliki kewenangan mengatur dan mengelola tanah
  untuk kemakmuran rakyat (UUPA Pasal 2).
- **Hak atas tanah** bersifat spesifik: Hak Milik hanya untuk WNI (UUPA
  Pasal 9), sedangkan HGU/HGB/Hak Pakai dapat diberikan kepada badan hukum
  dengan syarat dan jangka waktu tertentu.
- **Hak Tanggungan** mengikuti objek hak atas tanah yang dapat dijaminkan
  (UU 4/1996), dengan pembebanan melalui APHT di hadapan PPAT.
- **Pendaftaran tanah** memberi kepastian hukum melalui sertifikat; PP
  18/2021 memperbarui beberapa ketentuan hak atas tanah, satuan rumah susun,
  dan pendaftaran tanah.
- **Penataan ruang** (UU 26/2007 dan PP 21/2021) mengikat pemanfaatan tanah;
  kesesuaian kegiatan pemanfaatan ruang (KKPR) menjadi acuan perizinan.
- **Pengadaan tanah** (UU 2/2012 dan PP 19/2021) hanya dapat dilakukan untuk
  kepentingan umum dengan tahapan dan ganti kerugian yang ditentukan.
- **Cipta Kerja** (UU 11/2020 jo. UU 6/2023) menjadi hukum perubahan yang
  memengaruhi beberapa ketentuan UUPA, hak atas tanah, Bank Tanah, dan
  pendaftaran tanah.
