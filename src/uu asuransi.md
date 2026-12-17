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

## Cara Membaca Relasi

- `||--o{` berarti **satu ke banyak (opsional)**: satu entitas di kiri dapat
  berhubungan dengan nol atau lebih entitas di kanan.
- `||--o|` berarti **satu ke nol atau satu**: relasi yang hanya boleh dimiliki
  paling banyak satu entitas di kanan.
- Panah pada diagram struktur menunjukkan **arah kewenangan, kontribusi, atau
  penunjukan**, bukan urutan proses.
- Pemisahan **Pemegang Polis**, **Tertanggung**, dan **Penerima Manfaat**
  mencerminkan bahwa ketiganya dapat merupakan pihak yang berbeda dalam satu
  polis.
- **Dana Jaminan** dan **Asosiasi** ditempatkan sebagai lembaga pendukung;
  keduanya tidak menggantikan kewajiban perusahaan asuransi kepada pemegang
  polis.
