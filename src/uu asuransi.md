# UU Asuransi — Peta Alur angPerasuransian

Dokumen ini adalah contoh input untuk sistem render otomatis. Setiap blok
`mermaid` di bawah ini akan diekstrak dan di-render menjadi PNG/SVG, lalu
ditampilkan di situs Vercel dan GitHub Pages.

Dasar hukum yang dimodelkan: **Undang-Undang Nomor 40 Tahun 2014 tentang
Perasuransian** — antara lain mengenai perizinan perusahaan asuransi dan
mekanisme penyelesaian klaim.

## 1. Alur Mendapatkan jinIzin ususUsaha Perusahaan Asuransi

Permohonan izin usaha diajukan kepada Otoritas Jasa Keuangan (OJK) dan wajib
memenuhi persyaratan bentuk badan hukum, modal disetor, kepemilikan, serta
keahlian dan kepatutan para pemegang saham/pengurus.

```mermaid
flowchart TD
    A["Mulai: Persiapan Pendirian"] --> B["Siapkan Dokumen<br/>Anggaran Dasar & Rencana Bisnis"]
    B --> C["Ajukan Permohonan Izin Usaha<br/>ke OJK"]
    C --> D{"Dokumen Lengkap?"}
    D -- "Tidak" --> E["OJK Mengembalikan<br/>untuk Dilengkapi"]
    E --> B
    D -- "Ya" --> F["Verifikasi & Penilaian<br/>OJK"]
    F --> G{"Modal Disetor & Struktur<br/>Memenuhi Ketentuan?"}
    G -- "Belum" --> H["Perbaikan / Penambahan Modal"]
    H --> F
    G -- "Ya" --> I["Penilaian Kemampuan &<br/>Kepatutan Pengurus"]
    I --> J{"Lulus Penilaian?"}
    J -- "Tidak" --> K["Permohonan Ditolak"]
    J -- "Ya" --> L["Penerbitan Izin Usaha<br/>oleh OJK"]
    L --> M["Pengumuman & Pencatatan<br/>dalam Register OJK"]
    M --> N["Selesai: Boleh Beroperasi"]
```

## 2. Alur Penanganan Klaim Asuransi

Setelah polis aktif, klaim yang diajukan tertanggung diproses perusahaan
asuransi melalui verifikasi dokumen dan penilaian kerugian sebelum pembayaran
dilakukan.

```mermaid
flowchart LR
    subgraph PROSES["Proses Klaim di Perusahaan Asuransi"]
        direction TB
        A["Tertanggung Mengajukan Klaim"] --> B{"Dokumen Klaim<br/>Lengkap?"}
        B -- "Tidak" --> C["Minta Kelengkapan Dokumen"]
        C --> A
        B -- "Ya" --> D["Registrasi & Penilaian Kerugian"]
        D --> E{"Klaim Valid &<br/>Tercakup Polis?"}
        E -- "Ya" --> F["Hitung Nilai Ganti Rugi<br/>Sesuai Ketentuan Polis"]
        E -- "Tidak / Sebagian" --> G["Penolakan / Penawaran<br/>Penyelesaian Sebagian"]
        F --> H["Persetujuan Tertanggung"]
        H --> I["Pembayaran Klaim"]
        G --> J["Mediasi / Penyelesaian Sengketa"]
        J --> I
    end
    I --> K["Klaim Selesai & Darsipkan"]
```
