# Arsitektur Infrastruktur Pemetaan Hukum — Kerangka Acuan

Dokumen ini memodelkan **infrastruktur pemetaan hukum** suatu negara dalam dua
sudut pandang: (1) arsitektur logis berlapis dari sumber aturan hingga
pengguna, dan (2) siklus hidup aturan dari perancangan hingga konsolidasi
point-in-time. Diagram ini menjadi kerangka acuan untuk menilai lapisan mana
yang sudah tersedia dan lapisan mana yang masih perlu dibangun.

## 1. Arsitektur Logis Infrastruktur

Infrastruktur dibagi menjadi lima lapisan: sumber & produsen hukum, akuisisi &
kurasi, basis pengetahuan hukum sebagai *single source of truth*, layanan &
akses, serta pengguna. Diagram dirender dengan layout ELK agar kelima lapisan
tampil sejajar kiri-kanan; arus umpan balik dari pengguna (koreksi dan
kebutuhan) dialirkan kembali ke verifikasi editorial pada lapisan akuisisi &
kurasi di luar diagram utama.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    subgraph SRC["1. Sumber & Produsen Hukum"]
        direction LR
        PAR["Parlemen / DPR<br/>UU & Perppu"]
        PRES["Presiden & Setneg<br/>PP, Perpres, Keppres"]
        KL["Kementerian / Lembaga<br/>Permen, Kepmen, JDIH"]
        PEMDA["Pemerintah Daerah<br/>Perda, Pergub, Perwali"]
        COURT["Pengadilan<br/>Putusan & yurisprudensi"]
        INT["Perjanjian Internasional<br/>Ratifikasi"]
    end

    subgraph ING["2. Akuisisi & Kurasi"]
        direction LR
        HARVEST["Panen dokumen<br/>PDF / HTML / XML / OCR"]
        PARSE["Parsing struktur<br/>Akoma Ntoso / XML"]
        META["Pengisian metadata<br/>ELI, tanggal, status"]
        VERIFY["Verifikasi editorial<br/>manusia + mesin"]
    end

    subgraph CORE["3. Basis Pengetahuan Hukum — Single Source of Truth"]
        direction LR
        REPO["Repositori dokumen<br/>as-enacted + consolidated"]
        PIT["Mesin versi<br/>Point-in-Time"]
        CAT["Katalog & ID permanen<br/>ELI / URN:LEX"]
        GRAPH["Graf relasi hukum<br/>ubah, cabut, delegasi, rujuk"]
        TAX["Taksonomi sektor<br/>SKOS / EuroVoc"]
        PROV["Provenance & audit<br/>riwayat perubahan"]
    end

    subgraph SVC["4. Layanan & Akses"]
        direction LR
        API["API publik<br/>JSON / XML / RDF"]
        SEARCH["Portal pencarian<br/>teks berlaku per tanggal"]
        EXPORT["Ekspor open data<br/>bulk download"]
        VIEW["Viewer relasi & diagram<br/>sitasi otomatis"]
        ALERT["Notifikasi perubahan<br/>feed / webhook"]
    end

    subgraph USER["5. Pengguna"]
        direction LR
        PUB["Publik & pelaku usaha"]
        PRO["Advokat, notaris, hakim"]
        ACA["Akademisi & peneliti"]
        GOV["Regulator & pembuat kebijakan"]
        DEV["Developer / aplikasi"]
    end

    SRC -->|"dokumen resmi + metadata awal"| ING
    ING -->|"terstruktur & tervalidasi"| CORE
    CORE -->|"layanan baca & sitasi"| SVC
    SVC -->|"akses multi-kanal"| USER

    classDef src fill:#eff6ff,stroke:#1e3a8a,color:#1e3a8a
    classDef core fill:#dbeafe,stroke:#2563eb,color:#1e3a8a,font-weight:bold
    classDef svc fill:#dcfce7,stroke:#16a34a,color:#14532d
    class PAR,PRES,KL,PEMDA,COURT,INT src
    class REPO,PIT,CAT,GRAPH,TAX,PROV core
    class API,SEARCH,EXPORT,VIEW,ALERT svc
```

Lapisan **lintas-seksi (governance)** berlaku di semua lapisan: pemilik data
tunggal, dewan editorial, quality assurance, keamanan & kontrol akses,
backup/preservasi digital, lisensi terbuka, dan SLA layanan.

## 2. Siklus Hidup Aturan (Versioning & Relasi)

Diagram ini menunjukkan bagaimana satu aturan dilacak sejak perancangan
hingga menjadi layanan publik. Perubahan oleh aturan baru dicatat sebagai
efek hukum per pasal, lalu dikonsolidasikan menjadi versi baru yang dapat
dilihat pada tanggal tertentu (*point-in-time*).

```mermaid
flowchart LR
    A["Rancangan & harmonisasi"] --> B["Diundangkan<br/>as-enacted + LN/BN"]
    B --> C["Terbit versi 1.0<br/>ID permanen ELI/URN"]
    C --> D["Aturan baru mengubah<br/>efek dicatat per pasal"]
    D --> E["Konsolidasi otomatis<br/>versi 2.0 + Point-in-Time"]
    E --> F["Graf relasi diperbarui<br/>ubah, cabut, delegasi, rujuk"]
    F --> G["Tayang di portal & API<br/>notifikasi ke pengguna"]
    G --> H["Sitasi, putusan, umpan balik"]
    H -.-> D

    classDef asenacted fill:#eff6ff,stroke:#1e3a8a,color:#1e3a8a
    classDef consolidated fill:#dbeafe,stroke:#2563eb,color:#1e3a8a,font-weight:bold
    classDef live fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A,B,C asenacted
    class D,E,F consolidated
    class G,H live
```

### Tabel Lapisan dan Padanan di Repositori Ini

| Lapisan | Isi utama | Padanan di repositori |
|---|---|---|
| 1. Sumber | Pembuat aturan resmi | Dokumen `src/*.md` hasil riset manual |
| 2. Akuisisi | Parsing & validasi | `scripts/build.js`, `scripts/lib/render.js` |
| 3. Basis pengetahuan | Versi, ID, graf, taksonomi | Belum ada — relasi saat ini implisit di Mermaid |
| 4. Layanan | Portal, API, viewer | `output/vercel`, `output/github-pages`, viewer zoom/pan |
| 5. Pengguna | Publik, praktisi, akademisi | Pembaca situs statis |

### Catatan Tata Kelola

- Setiap lapisan wajib memiliki penanggung jawab data yang jelas dan alur
  eskalasi untuk koreksi.
- Metadata (ID permanen, tanggal, status, sumber) diisi saat akuisisi, bukan
  ditambahkan belakangan.
- Efek perubahan antaraturan dicatat per pasal agar konsolidasi *point-in-time*
  dan graf relasi dapat dibentuk otomatis.
- Umpan balik dari pengguna dan putusan pengadilan menjadi masukan kualitas
  data, bukan hal terpisah dari proses kurasi.
