# UU Asuransi — Peta Relasi & Struktur Perasuransian

Dokumen ini memodelkan **hubungan struktural** dan **relasi antar-entitas**
dalam Undang-Undang Nomor 40 Tahun 2014 tentang Perasuransian. Berbeda dari
diagram alur, fokus diagram di sini adalah siapa berhubungan dengan siapa,
peran masing-masing pihak, serta kardinalitas relasinya.

## 1. Struktur Kelembagaan dan Hubungan Pengawasan

Diagram ini menunjukkan posisi Otoritas Jasa Keuangan (OJK), pelaku usaha,
struktur korporasi, pengguna jasa, dan lembaga pendukung dalam kerangka
perasuransian.

```mermaid
flowchart TB
    OJK["Otoritas Jasa Keuangan (OJK)<br/>Regulator & Pengawas"]

    subgraph PELAKU["Pelaku Usaha Perasuransian"]
        direction LR
        ASURANSI["Perusahaan Asuransi"]
        REASURANSI["Perusahaan Reasuransi"]
        BROKER["Broker Asuransi"]
        AGEN["Agen Asuransi"]
        ADJUSTER["Penilai Kerugian"]
        AKTUARIA["Konsultan Aktuaria"]
    end

    subgraph KORPORASI["Struktur Korporasi"]
        direction TB
        SAHAM["Pemegang Saham"]
        DIREKSI["Direksi"]
        KOMISARIS["Dewan Komisaris"]
    end

    subgraph PENGGUNA["Pengguna Jasa"]
        direction TB
        PEMEGANG["Pemegang Polis"]
        TERTANGGUNG["Tertanggung"]
        MANFAAT["Penerima Manfaat"]
    end

    subgraph PENDUKUNG["Pendukung & Perlindungan"]
        direction TB
        ASOSIASI["Asosiasi Perasuransian"]
        DANAMIN["Dana Jaminan"]
    end

    OJK -->|"izin, regulasi, pengawasan"| PELAKU
    OJK -->|"regulasi & koordinasi"| ASOSIASI
    OJK -->|"pengawasan perlindungan"| DANAMIN

    SAHAM -->|"menyetor modal & RUPS"| ASURANSI
    DIREKSI -->|"mengelola"| ASURANSI
    KOMISARIS -->|"mengawasi"| DIREKSI

    ASURANSI -->|"menerbitkan polis"| PEMEGANG
    PEMEGANG -->|"membayar premi"| ASURANSI
    PEMEGANG -->|"mengasuransikan"| TERTANGGUNG
    PEMEGANG -->|"menunjuk"| MANFAAT

    ASURANSI -->|"menunjuk / bermitra"| BROKER
    ASURANSI -->|"menunjuk / bermitra"| AGEN
    ASURANSI -->|"menunjuk"| ADJUSTER
    ASURANSI -->|"menggunakan jasa"| AKTUARIA
    BROKER -->|"memasarkan"| PEMEGANG
    AGEN -->|"memasarkan"| PEMEGANG

    ASURANSI -->|"mengalihkan sebagian risiko"| REASURANSI
    ASURANSI -->|"kontribusi"| DANAMIN
    DANAMIN -->|"perlindungan klaim"| PEMEGANG
    ASOSIASI -->|"standar & kode etik"| PELAKU
```

## 2. Relasi Entitas Polis, Premi, dan Klaim

Diagram ER ini menunjukkan entitas utama dalam hubungan asuransi beserta
kardinalitasnya. Satu perusahaan dapat menawarkan banyak produk dan
menerbitkan banyak polis; satu polis menimbulkan kewajiban premi, menunjuk
tertanggung/penerima manfaat, dan dapat menghasilkan klaim.

```mermaid
erDiagram
    PERUSAHAAN_ASURANSI ||--o{ PRODUK_ASURANSI : menawarkan
    PERUSAHAAN_ASURANSI ||--o{ POLIS : menerbitkan
    PERUSAHAAN_ASURANSI ||--o{ KLAIM : memproses
    PERUSAHAAN_ASURANSI ||--o{ PERJANJIAN_REASURANSI : membeli
    PERUSAHAAN_REASURANSI ||--o{ PERJANJIAN_REASURANSI : menyediakan

    PRODUK_ASURANSI ||--o{ POLIS : mendasari
    PEMEGANG_POLIS ||--o{ POLIS : memiliki
    POLIS ||--o{ TERTANGGUNG : menjamin
    POLIS ||--o| PENERIMA_MANFAAT : menunjuk
    POLIS ||--o{ PREMI : menimbulkan
    POLIS ||--o{ KLAIM : menghasilkan
    PEMEGANG_POLIS ||--o{ KLAIM : mengajukan
    PENILAI_KERUGIAN ||--o{ KLAIM : menilai

    PERUSAHAAN_ASURANSI {
        string id
        string nama
        string izin_ojk
        string jenis_usaha
    }

    PRODUK_ASURANSI {
        string id
        string nama
        string jenis_pertanggungan
    }

    POLIS {
        string no_polis
        date tanggal_mulai
        date tanggal_akhir
        decimal premi
        string status
    }

    PEMEGANG_POLIS {
        string id
        string nama
        string kontak
    }

    TERTANGGUNG {
        string id
        string nama
        string objek_pertanggungan
    }

    PENERIMA_MANFAAT {
        string id
        string nama
        string hubungan
    }

    PREMI {
        string id
        decimal jumlah
        date jatuh_tempo
        string status_bayar
    }

    KLAIM {
        string no_klaim
        date tanggal
        decimal nilai_diajukan
        decimal nilai_disetujui
        string status
    }

    PENILAI_KERUGIAN {
        string id
        string nama
        string izin_ojk
    }

    PERJANJIAN_REASURANSI {
        string id
        decimal porsi_risiko
        date periode_mulai
        date periode_akhir
    }

    PERUSAHAAN_REASURANSI {
        string id
        string nama
        string izin_ojk
    }
```

## 3. Korelasi UU Asuransi dengan KUHP (Lex Specialis vs Lex Generalis)

Diagram ini memetakan ketentuan pidana khusus dalam UU Asuransi (UU No. 40
Tahun 2014) terhadap delik umum dalam KUHP (dengan rujukan pasal KUHP baru
UU No. 1 Tahun 2023). Garis putus-putus menunjukkan korelasi **lex specialis
vs lex generalis**: UU Asuransi mengatur delik khusus di sektor perasuransian,
sedangkan KUHP menjadi rujukan umum untuk unsur pemalsuan, penggelapan, dan
penipuan. Diagram dirender dengan layout ELK agar kedua treeview tampil
sejajar kiri-kanan (UU Asuransi di kiri, KUHP di kanan); setiap kategori
menjadi subgraph tersendiri dengan judul UU 22px dan judul kategori 16px.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    %% Styling untuk node pasal
    classDef pasalNode fill:#f8fafc,stroke:#64748b,color:#0f172a,font-size:13px

    %% TREEVIEW 1: UU ASURANSI (kiri)
    subgraph UU_ASURANSI ["<span style='font-size:22px;font-weight:bold;color:#1e3a8a'>TreeView: UU Asuransi (No. 40 Tahun 2014)</span>"]
        subgraph A_CAT1["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>1. Perizinan dan Usaha Tanpa Izin</span>"]
            A_73_1["Pasal 73 ayat (1)<br/>Usaha asuransi/reasuransi tanpa izin<br/>15 tahun + denda Rp200 miliar"]:::pasalNode
            A_73_2["Pasal 73 ayat (2)<br/>Pialang asuransi/reasuransi tanpa izin<br/>10 tahun + denda Rp3 miliar"]:::pasalNode
        end
        subgraph A_CAT2["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>2. Pelaporan dan Informasi Menyesatkan</span>"]
            A_74["Pasal 74<br/>Laporan/data palsu ke OJK<br/>5 tahun + denda Rp10 miliar"]:::pasalNode
            A_75["Pasal 75<br/>Tidak memberi info atau info menyesatkan<br/>kepada pemegang polis<br/>5 tahun + denda Rp5 miliar"]:::pasalNode
        end
        subgraph A_CAT3["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>3. Penggelapan Premi dan Aset</span>"]
            A_76["Pasal 76<br/>Menggelapkan premi/kontribusi<br/>5 tahun + denda Rp5 miliar"]:::pasalNode
            A_77["Pasal 77<br/>Menggelapkan atau mengagunkan aset<br/>perusahaan tanpa hak<br/>8 tahun + denda Rp50 miliar"]:::pasalNode
        end
        subgraph A_CAT4["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>4. Pemalsuan Dokumen dan Polis Terlarang</span>"]
            A_78["Pasal 78<br/>Memalsukan dokumen perusahaan<br/>6 tahun + denda Rp5 miliar"]:::pasalNode
            A_79["Pasal 79<br/>Menandatangani polis baru saat<br/>sanksi pembatasan usaha<br/>5 tahun + denda Rp15 miliar"]:::pasalNode
        end
        subgraph A_CAT5["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>5. Kerahasiaan dan Korporasi</span>"]
            A_80["Pasal 80<br/>Mengungkapkan informasi rahasia OJK<br/>5 tahun + denda Rp20 miliar"]:::pasalNode
            A_81["Pasal 81-82<br/>Pertanggungjawaban korporasi<br/>denda maks. Rp600 miliar"]:::pasalNode
        end
    end

    %% TREEVIEW 2: KUHP (kanan)
    subgraph KUHP ["<span style='font-size:22px;font-weight:bold;color:#7f1d1d'>TreeView: KUHP (Lama / Referensi Baru)</span>"]
        subgraph K_CAT1["<span style='font-size:16px;font-weight:bold;color:#7f1d1d'>1. Pemalsuan Surat</span>"]
            K_263["Pasal 263 KUHP (Baru: Ps. 391)<br/>Pemalsuan surat/dokumen"]:::pasalNode
        end
        subgraph K_CAT2["<span style='font-size:16px;font-weight:bold;color:#7f1d1d'>2. Penggelapan</span>"]
            K_372["Pasal 372 KUHP (Baru: Ps. 486)<br/>Penggelapan"]:::pasalNode
            K_374["Pasal 374 KUHP (Baru: Ps. 488)<br/>Penggelapan dalam jabatan/profesi"]:::pasalNode
        end
        subgraph K_CAT3["<span style='font-size:16px;font-weight:bold;color:#7f1d1d'>3. Penipuan</span>"]
            K_378["Pasal 378 KUHP (Baru: Ps. 492)<br/>Penipuan / tipu muslihat"]:::pasalNode
        end
    end

    %% KORELASI ANTAR TREEVIEW (Lex Specialis vs Lex Generalis)
    A_73_1 -. "Usaha tanpa izin<br/>(lex specialis)" .-> K_378
    A_73_2 -. "Pialang tanpa izin<br/>(lex specialis)" .-> K_378
    A_74 -. "Laporan palsu ke OJK" .-> K_263
    A_75 -. "Info menyesatkan<br/>tipu muslihat" .-> K_378
    A_76 -. "Penggelapan premi" .-> K_372
    A_77 -. "Penggelapan aset" .-> K_372
    A_77 -. "Pengurus/pegawai" .-> K_374
    A_78 -. "Pemalsuan dokumen" .-> K_263
    A_79 -. "Polis baru saat sanksi" .-> K_378

    %% Styling Judul Besar UU (22px)
    style UU_ASURANSI fill:#eff6ff,stroke:#1e3a8a,stroke-width:3px,color:#1e3a8a,font-size:22px,font-weight:bold
    style KUHP fill:#fef2f2,stroke:#7f1d1d,stroke-width:3px,color:#7f1d1d,font-size:22px,font-weight:bold

    %% Styling Kategori (16px)
    style A_CAT1 fill:#dbeafe,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a,font-size:16px,font-weight:bold
    style A_CAT2 fill:#dbeafe,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a,font-size:16px,font-weight:bold
    style A_CAT3 fill:#dbeafe,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a,font-size:16px,font-weight:bold
    style A_CAT4 fill:#dbeafe,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a,font-size:16px,font-weight:bold
    style A_CAT5 fill:#dbeafe,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a,font-size:16px,font-weight:bold
    style K_CAT1 fill:#fee2e2,stroke:#ef4444,stroke-width:2px,color:#7f1d1d,font-size:16px,font-weight:bold
    style K_CAT2 fill:#fee2e2,stroke:#ef4444,stroke-width:2px,color:#7f1d1d,font-size:16px,font-weight:bold
    style K_CAT3 fill:#fee2e2,stroke:#ef4444,stroke-width:2px,color:#7f1d1d,font-size:16px,font-weight:bold
```

## Cara Membaca Relasi

- `||--o{` berarti **satu ke banyak (opsional)**: satu entitas di kiri dapat
  berhubungan dengan nol atau lebih entitas di kanan.
- `||--o|` berarti **satu ke nol atau satu**: relasi yang hanya boleh dimiliki
  paling banyak satu entitas di kanan.
- Panah pada diagram struktur menunjukkan **arah kewenangan, kontribusi, atau
  penunjukan**, bukan urutan proses.
- Garis putus-putus pada diagram korelasi menunjukkan **hubungan lex specialis
  vs lex generalis** antara UU Asuransi dan KUHP, bukan alur proses.
- Pemisahan **Pemegang Polis**, **Tertanggung**, dan **Penerima Manfaat**
  mencerminkan bahwa ketiganya dapat merupakan pihak yang berbeda dalam satu
  polis.
- **Dana Jaminan** dan **Asosiasi** ditempatkan sebagai lembaga pendukung;
  keduanya tidak menggantikan kewajiban perusahaan asuransi kepada pemegang
  polis.
