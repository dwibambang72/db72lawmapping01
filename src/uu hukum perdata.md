# UU Hukum Perdata (KUHPerdata) — Peta Relasi & Struktur Hukum Perdata

Dokumen ini memodelkan **sistematika Kitab Undang-Undang Hukum Perdata
(KUHPerdata)** — *Burgerlijk Wetboek*, Staatsblad 1847 Nomor 23 — beserta
hubungan antar-entitas hukumnya. Fokusnya adalah hubungan keperdataan antara
subjek hukum, perikatan, kebendaan, keluarga, dan warisan, serta titik temu
dengan ketentuan pidana dalam KUHP.

## 1. Sistematika KUHPerdata

KUHPerdata terdiri atas empat buku utama. Diagram ini memetakan ruang lingkup
setiap buku beserta pokok-pokok pengaturan yang menjadi rujukan dalam hubungan
keperdataan.

```mermaid
flowchart TB
    subgraph BUKU1["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>Buku I — Orang (Pasal 1–498)</span>"]
        O1["Subjek hukum & kecakapan bertindak<br/>Pasal 1–3, 1329–1330"]
        O2["Domisili dan tempat tinggal<br/>Pasal 17–24"]
        O3["Perkawinan, harta bersama,<br/>perjanjian kawin<br/>Pasal 26–185"]
        O4["Kekuasaan orang tua, perwalian,<br/>dan pengampuan<br/>Pasal 299–433"]
    end

    subgraph BUKU2["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>Buku II — Kebendaan (Pasal 499–1230)</span>"]
        B1["Benda bergerak & tidak bergerak<br/>Pasal 499–518"]
        B2["Hak milik dan hak-hak kebendaan<br/>Pasal 570–624"]
        B3["Gadai dan hipotek<br/>Pasal 1150–1171"]
        B4["Warisan dan wasiat<br/>Pasal 830–1130"]
    end

    subgraph BUKU3["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>Buku III — Perikatan (Pasal 1233–1456)</span>"]
        P1["Lahirnya perikatan:<br/>perjanjian & undang-undang<br/>Pasal 1233–1352"]
        P2["Syarat sah perjanjian<br/>Pasal 1320"]
        P3["Kebebasan berkontrak & itikad baik<br/>Pasal 1338"]
        P4["Wanprestasi & ganti rugi<br/>Pasal 1243–1252"]
        P5["Perbuatan melawan hukum<br/>Pasal 1365–1366"]
        P6["Hapusnya perikatan<br/>Pasal 1381–1456"]
    end

    subgraph BUKU4["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>Buku IV — Pembuktian & Daluwarsa (Pasal 1865–1963)</span>"]
        E1["Beban pembuktian<br/>Pasal 1865"]
        E2["Alat bukti: tulisan, saksi,<br/>persangkaan, pengakuan, sumpah<br/>Pasal 1866–1945"]
        E3["Daluwarsa<br/>Pasal 1946–1963"]
    end

    style BUKU1 fill:#eff6ff,stroke:#1e3a8a,stroke-width:2px,color:#1e3a8a
    style BUKU2 fill:#eff6ff,stroke:#1e3a8a,stroke-width:2px,color:#1e3a8a
    style BUKU3 fill:#eff6ff,stroke:#1e3a8a,stroke-width:2px,color:#1e3a8a
    style BUKU4 fill:#eff6ff,stroke:#1e3a8a,stroke-width:2px,color:#1e3a8a
```

## 2. Relasi Entitas Hukum Perdata

Diagram ER ini menunjukkan entitas inti dalam hubungan keperdataan: subjek
hukum, perikatan, perjanjian, kebendaan, keluarga, warisan, serta perbuatan
melawan hukum yang menimbulkan kewajiban ganti rugi.

```mermaid
erDiagram
    SUBJEK_HUKUM ||--o{ PERIKATAN : terikat
    SUBJEK_HUKUM ||--o{ PERJANJIAN : membuat
    SUBJEK_HUKUM ||--o{ KEBENDAAN : memiliki
    SUBJEK_HUKUM ||--o{ KELUARGA : membentuk
    SUBJEK_HUKUM ||--o{ PERBUATAN_MELAWAN_HUKUM : melakukan

    PERJANJIAN ||--o{ KLAUSUL : memuat
    PERJANJIAN ||--o| PERIKATAN : melahirkan
    PERIKATAN ||--o{ PRESTASI : menuntut
    PERIKATAN ||--o{ GANTI_RUGI : dapat_menimbulkan

    KEBENDAAN ||--o{ HAK_KEBENDAAN : dibebani
    KELUARGA ||--o{ WARISAN : menimbulkan
    WARISAN ||--o{ AHLI_WARIS : diberikan_kepada
    PERBUATAN_MELAWAN_HUKUM ||--o{ GANTI_RUGI : menimbulkan

    SUBJEK_HUKUM {
        string id
        string nama
        string nik
        int umur
        string domisili
        string status_cakap
    }

    PERJANJIAN {
        string id
        date tanggal
        string objek
        string causa
        string bentuk
    }

    KLAUSUL {
        string id
        string isi
        string jenis
    }

    PERIKATAN {
        string id
        date tanggal_lahir
        string prestasi
        date jatuh_tempo
        string status
    }

    PRESTASI {
        string id
        string jenis
        string status
    }

    KEBENDAAN {
        string id
        string jenis
        string berwujud
        string bergerak
        decimal nilai
    }

    HAK_KEBENDAAN {
        string id
        string jenis_hak
        string pemegang
        string objek
        date tanggal
    }

    KELUARGA {
        string id
        string jenis_relasi
        date tanggal_mulai
    }

    WARISAN {
        string id
        date tanggal_buka
        string wasiat
        string status
    }

    AHLI_WARIS {
        string id
        string nama
        string golongan
        string bagian
    }

    PERBUATAN_MELAWAN_HUKUM {
        string id
        date tanggal
        string unsur_kesalahan
        decimal kerugian
    }

    GANTI_RUGI {
        string id
        decimal jumlah
        string dasar_hitung
        string status
    }
```

## 3. Korelasi KUHPerdata dengan KUHP

Perbuatan yang sama dapat menimbulkan akibat **perdata** (ganti rugi,
pembatalan perjanjian, pemulihan hak) sekaligus **pidana** (pidana pokok).
Diagram ini memetakan titik temu utama antara KUHPerdata dan KUHP; garis
putus-putus menunjukkan kemungkinan tumpang tindih, bukan hubungan lex
specialis–lex generalis.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    %% Styling untuk node pasal
    classDef pasalNode fill:#f8fafc,stroke:#64748b,color:#0f172a,font-size:13px

    %% TREEVIEW 1: KUHPerdata (kiri)
    subgraph KUHPERDATA ["<span style='font-size:22px;font-weight:bold;color:#1e3a8a'>TreeView: KUHPerdata (Staatsblad 1847 No. 23)</span>"]
        subgraph H_CAT1["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>1. Perbuatan Melawan Hukum</span>"]
            H_1365["Pasal 1365<br/>Perbuatan melawan hukum<br/>menimbulkan ganti rugi"]:::pasalNode
            H_1366["Pasal 1366<br/>Kelalaian/kealpaan<br/>menimbulkan kerugian"]:::pasalNode
        end
        subgraph H_CAT2["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>2. Perjanjian dan Wanprestasi</span>"]
            H_1243["Pasal 1243<br/>Ganti rugi karena wanprestasi"]:::pasalNode
            H_1320["Pasal 1320<br/>Syarat sah perjanjian"]:::pasalNode
            H_1338["Pasal 1338<br/>Kebebasan berkontrak<br/>dan itikad baik"]:::pasalNode
        end
        subgraph H_CAT3["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>3. Hak Kebendaan</span>"]
            H_570["Pasal 570<br/>Hak milik"]:::pasalNode
            H_1150["Pasal 1150<br/>Gadai"]:::pasalNode
        end
    end

    %% TREEVIEW 2: KUHP (kanan)
    subgraph KUHP ["<span style='font-size:22px;font-weight:bold;color:#7f1d1d'>TreeView: KUHP (UU No. 1 Tahun 2023)</span>"]
        subgraph K_CAT1["<span style='font-size:16px;font-weight:bold;color:#7f1d1d'>1. Delik terhadap Harta</span>"]
            K_362["Pasal 362 KUHP<br/>Pencurian"]:::pasalNode
            K_372["Pasal 372 KUHP (Baru: Ps. 486)<br/>Penggelapan"]:::pasalNode
            K_378["Pasal 378 KUHP (Baru: Ps. 492)<br/>Penipuan / tipu muslihat"]:::pasalNode
            K_406["Pasal 406 KUHP (Baru: Ps. 521)<br/>Perusakan barang"]:::pasalNode
        end
        subgraph K_CAT2["<span style='font-size:16px;font-weight:bold;color:#7f1d1d'>2. Delik terhadap Orang</span>"]
            K_351["Pasal 351 KUHP (Baru: Ps. 466)<br/>Penganiayaan"]:::pasalNode
            K_338["Pasal 338 KUHP (Baru: Ps. 458)<br/>Pembunuhan"]:::pasalNode
        end
        subgraph K_CAT3["<span style='font-size:16px;font-weight:bold;color:#7f1d1d'>3. Pemalsuan</span>"]
            K_263["Pasal 263 KUHP (Baru: Ps. 391)<br/>Pemalsuan surat/dokumen"]:::pasalNode
        end
    end

    %% KORELASI ANTAR TREEVIEW
    H_1365 -. "Perusakan barang" .-> K_406
    H_1365 -. "Pemulihan hak milik" .-> K_362
    H_1366 -. "Kelalaian merugikan orang" .-> K_351
    H_1243 -. "Wanprestasi / penggelapan" .-> K_372
    H_1320 -. "Perjanjian palsu" .-> K_263
    H_1338 -. "Itikad baik vs tipu muslihat" .-> K_378
    H_570 -. "Pelanggaran hak milik" .-> K_362
    H_1150 -. "Gadai atas barang" .-> K_372

    %% Styling Judul Besar UU (22px)
    style KUHPERDATA fill:#eff6ff,stroke:#1e3a8a,stroke-width:3px,color:#1e3a8a,font-size:22px,font-weight:bold
    style KUHP fill:#fef2f2,stroke:#7f1d1d,stroke-width:3px,color:#7f1d1d,font-size:22px,font-weight:bold

    %% Styling Kategori (16px)
    style H_CAT1 fill:#dbeafe,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a,font-size:16px,font-weight:bold
    style H_CAT2 fill:#dbeafe,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a,font-size:16px,font-weight:bold
    style H_CAT3 fill:#dbeafe,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a,font-size:16px,font-weight:bold
    style K_CAT1 fill:#fee2e2,stroke:#ef4444,stroke-width:2px,color:#7f1d1d,font-size:16px,font-weight:bold
    style K_CAT2 fill:#fee2e2,stroke:#ef4444,stroke-width:2px,color:#7f1d1d,font-size:16px,font-weight:bold
    style K_CAT3 fill:#fee2e2,stroke:#ef4444,stroke-width:2px,color:#7f1d1d,font-size:16px,font-weight:bold
```

## Cara Membaca Relasi

- `||--o{` berarti **satu ke banyak (opsional)**: satu subjek hukum dapat
  memiliki nol atau lebih objek/relasi di kanan.
- `||--o|` berarti **satu ke nol atau satu**: suatu perjanjian melahirkan
  paling banyak satu perikatan utama.
- **Buku I** mengatur siapa yang cakap bertindak dalam hukum; kecakapan ini
  menjadi syarat sah perjanjian menurut Pasal 1320.
- **Buku II** mengatur objek hukum berupa kebendaan, termasuk hak milik,
  gadai, hipotek, dan warisan.
- **Buku III** mengatur sumber perikatan, baik karena perjanjian maupun
  undang-undang, termasuk perbuatan melawan hukum (Pasal 1365).
- **Buku IV** mengatur pembuktian dan daluwarsa sebagai penutup sistem.
- Garis putus-putus pada diagram korelasi menunjukkan perbuatan yang dapat
  memiliki konsekuensi perdata sekaligus pidana; keduanya berjalan melalui
  jalur hukum yang berbeda.
