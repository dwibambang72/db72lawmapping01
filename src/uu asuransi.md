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

## 4. Relasi Pasal yang Diatur terhadap Sanksi dan Hukuman

Diagram ini merangkum jalur sanksi utama. Pasal-pasal lain yang tidak
tercantum — termasuk ketentuan administratif lain dalam Pasal 71 ayat (1) dan
pasal tanpa sanksi langsung — dipetakan lengkap di Bagian 5. Panah solid
menunjukkan pasal yang diatur → pasal sanksi; garis putus-putus menunjukkan
perluasan pertanggungjawaban korporasi.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef aturan fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,font-weight:bold
    classDef pidana fill:#fee2e2,stroke:#dc2626,color:#7f1d1d,font-weight:bold
    classDef korporasi fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold
    classDef adm fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold

    subgraph ATURAN["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>Pasal yang Diatur — Kewajiban & Larangan</span>"]
        P8["Pasal 8 ayat (1)<br/>Wajib memiliki izin usaha dari OJK"]:::aturan
        P22["Pasal 22 ayat (1) & (4)<br/>Wajib lapor ke OJK & memberi info<br/>kepada pihak berkepentingan"]:::aturan
        P31["Pasal 31 ayat (2)<br/>Wajib memberi informasi benar,<br/>tidak palsu/menyesatkan"]:::aturan
        P28_29["Pasal 28 ayat (5) & 29 ayat (4)<br/>Larangan menggelapkan<br/>Premi/Kontribusi"]:::aturan
        P43["Pasal 43 ayat (2)<br/>Larangan mengalihkan/mengagunkan<br/>aset perusahaan"]:::aturan
        P33["Pasal 33<br/>Larangan memalsukan dokumen<br/>perusahaan perasuransian"]:::aturan
        P34["Pasal 34<br/>Larangan menandatangani polis baru<br/>saat sanksi pembatasan usaha"]:::aturan
        P67["Pasal 67<br/>Larangan membuka informasi<br/>rahasia OJK"]:::aturan
        P71["Pasal 71 ayat (1)<br/>Pelanggaran ketentuan administratif<br/>(kewajiban & larangan dalam UU)"]:::aturan
    end

    subgraph PIDANA["<span style='font-size:16px;font-weight:bold;color:#7f1d1d'>Sanksi Pidana — Pasal 73 s.d. 80</span>"]
        S73_1["Pasal 73 ayat (1)<br/>Pidana penjara maks. 15 tahun<br/>+ denda maks. Rp200 miliar"]:::pidana
        S73_2["Pasal 73 ayat (2)<br/>Pidana penjara maks. 10 tahun<br/>+ denda maks. Rp3 miliar"]:::pidana
        S73_3["Pasal 73 ayat (3)<br/>Pidana penjara maks. 3 tahun<br/>+ denda maks. Rp1 miliar"]:::pidana
        S74_1["Pasal 74 ayat (1)<br/>Pidana penjara maks. 5 tahun<br/>+ denda maks. Rp10 miliar"]:::pidana
        S74_2["Pasal 74 ayat (2)<br/>Pidana penjara maks. 5 tahun<br/>+ denda maks. Rp20 miliar"]:::pidana
        S75["Pasal 75<br/>Pidana penjara maks. 5 tahun<br/>+ denda maks. Rp5 miliar"]:::pidana
        S76["Pasal 76<br/>Pidana penjara maks. 5 tahun<br/>+ denda maks. Rp5 miliar"]:::pidana
        S77["Pasal 77<br/>Pidana penjara maks. 8 tahun<br/>+ denda maks. Rp50 miliar"]:::pidana
        S78["Pasal 78<br/>Pidana penjara maks. 6 tahun<br/>+ denda maks. Rp5 miliar"]:::pidana
        S79["Pasal 79<br/>Pidana penjara maks. 5 tahun<br/>+ denda maks. Rp15 miliar"]:::pidana
        S80["Pasal 80<br/>Pidana penjara maks. 5 tahun<br/>+ denda maks. Rp20 miliar"]:::pidana
    end

    subgraph LAIN["<span style='font-size:16px;font-weight:bold;color:#581c87'>Sanksi Korporasi & Administratif</span>"]
        S81_82["Pasal 81–82<br/>Jika tindak pidana Pasal 73, 75, 76,<br/>77, 78, 80 dilakukan korporasi:<br/>pidana terhadap korporasi, Pengendali,<br/>dan/atau pengurus; denda korporasi<br/>maks. Rp600 miliar"]:::korporasi
        ADM_JENIS["Pasal 70–72<br/>Sanksi administratif: peringatan tertulis,<br/>pembatasan kegiatan usaha, larangan<br/>memasarkan produk, pencabutan izin,<br/>pembatalan pendaftaran/persetujuan,<br/>denda administratif, larangan menjabat"]:::adm
    end

    P8 -->|"usaha asuransi/reasuransi tanpa izin"| S73_1
    P8 -->|"usaha pialang tanpa izin"| S73_2
    P8 -->|"usaha penilai kerugian tanpa izin"| S73_3
    P22 -->|"laporan ke OJK tidak benar"| S74_1
    P22 -->|"informasi ke pihak berkepentingan tidak benar"| S74_2
    P31 -->|"tidak memberi info / menyesatkan"| S75
    P28_29 -->|"penggelapan Premi/Kontribusi"| S76
    P43 -->|"penggelapan aset perusahaan"| S77
    P33 -->|"pemalsuan dokumen"| S78
    P34 -->|"polis baru saat sanksi pembatasan"| S79
    P67 -->|"membocorkan informasi rahasia"| S80
    PIDANA -.->|"jika dilakukan korporasi (Pasal 73, 75, 76, 77, 78, 80)"| S81_82
    P71 -->|"pelanggaran administratif"| ADM_JENIS

    style ATURAN fill:#eff6ff,stroke:#1e3a8a,stroke-width:2px,color:#1e3a8a
    style PIDANA fill:#fef2f2,stroke:#7f1d1d,stroke-width:2px,color:#7f1d1d
    style LAIN fill:#faf5ff,stroke:#7e22ce,stroke-width:2px,color:#581c87
```

## 5. Peta Lengkap Relasi Seluruh Pasal (Pasal 1–92)

Bagian ini melengkapi Diagram 4 dengan memetakan **seluruh pasal** UU No. 40
Tahun 2014, termasuk pasal yang tidak muncul secara individual pada diagram
sebelumnya. Relasi setiap pasal bermuara pada salah satu dari lima tujuan:

1. **Sanksi administratif Pasal 71 ayat (1)** — pasal-pasal yang dirinci
   secara eksplisit dalam daftar Pasal 71 ayat (1). Jenis sanksinya diatur
   Pasal 71 ayat (2) huruf a–i, pencabutan izin tanpa sanksi lain dapat
   dilakukan menurut Pasal 71 ayat (3), dan tindak lanjutnya diatur Pasal 72.
2. **Sanksi pidana Pasal 73–80** — pasal yang dirujuk oleh ketentuan pidana,
   dengan perluasan pertanggungjawaban korporasi pada Pasal 81–82.
3. **Sanksi yang didelegasikan ke POJK** — Pasal 85 ayat (2), 87 ayat (2), dan
   88 ayat (2) menyerahkan pengaturan sanksi atas pelanggaran kewajiban
   transisi kepada Peraturan Otoritas Jasa Keuangan.
4. **Payung umum Pasal 70** — OJK berwenang mengenakan sanksi administratif
   kepada setiap orang yang melanggar ketentuan UU ini dan peraturan
   pelaksanaannya. Pasal ini menjadi dasar umum, sedangkan Pasal 71 ayat (1)
   merinci pasal-pasal tertentu; kewajiban seperti Pasal 61 ayat (3)–(4) dan
   Pasal 66 ayat (3) yang tidak dirinci di Pasal 71 dapat dijerat melalui
   payung umum ini.
5. **Tanpa sanksi langsung** — norma definisi, kewenangan, prosedur, akibat
   hukum, peralihan, atau penutup; sebagian mendelegasikan pengaturan lebih
   lanjut kepada PP/POJK.

Beberapa pasal memiliki **jalur ganda**: Pasal 22 ayat (1) dan ayat (4) serta
Pasal 46 ayat (2) dikenai sanksi administratif melalui Pasal 71 ayat (1), dan
apabila dilakukan dengan sengaja dengan isi palsu/menyesatkan juga dikenai
sanksi pidana Pasal 74. Sebaliknya, Pasal 8 ayat (1), 31 ayat (2), 28 ayat (5),
29 ayat (4), 33, 34, 43 ayat (2), dan 67 hanya memiliki jalur pidana.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef admSrc fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,font-weight:bold
    classDef pidanaSrc fill:#fef2f2,stroke:#dc2626,color:#7f1d1d,font-weight:bold
    classDef pojkSrc fill:#faf5ff,stroke:#9333ea,color:#581c87,font-weight:bold
    classDef nonSrc fill:#f8fafc,stroke:#64748b,color:#0f172a
    classDef adm fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef pidana fill:#fee2e2,stroke:#b91c1c,color:#7f1d1d,font-weight:bold
    classDef pojk fill:#f3e8ff,stroke:#7e22ce,color:#581c87,font-weight:bold
    classDef umum fill:#ffedd5,stroke:#ea580c,color:#7c2d12,font-weight:bold
    classDef non fill:#e2e8f0,stroke:#475569,color:#0f172a,font-weight:bold

    subgraph SUMBER["<span style='font-size:16px;font-weight:bold;color:#17233b'>Pasal UU Asuransi (1–92) — Sumber Norma</span>"]
        direction TB
        A1["<b>Sanksi administratif — Pasal 71 ayat (1)</b><br/>Pasal 2–4, 7(1), 10(1)–(2), 11(1), 12(1),<br/>13(1), 14(1)–(3), 15, 16(1), 17(1)–(2), 18(2)–(3)<br/>Ruang lingkup usaha, kepemilikan, kantor cabang,<br/>tata kelola, fit &amp; proper, Pengendali, tenaga ahli,<br/>aktuaris, dan kerja sama dengan pihak berizin"]:::admSrc
        A2["<b>Sanksi administratif — Pasal 71 ayat (1)</b><br/>Pasal 19(1)–(3), 20(1)–(4), 21(1)–(3),<br/>22(1), (3)–(5), 26(1), 27(1)–(2),<br/>28(2), (4), (6)–(8), 29(3), (5)–(6),<br/>30(1)–(2), 31(1), (3)–(4), 32(1)–(2)<br/>Kesehatan keuangan, Dana Jaminan, pemisahan kekayaan,<br/>laporan, standar perilaku usaha, agen/pialang, klaim, AML"]:::admSrc
        A3["<b>Sanksi administratif — Pasal 71 ayat (1)</b><br/>Pasal 35(1)–(2), 36, 39(5), 40(1), (3),<br/>41(1), 42(1)–(2), 46(2)–(3), 53(1),<br/>54(1), 55(2), 68(1), 86<br/>Koperasi/usaha bersama, kapasitas domestik, asuransi wajib,<br/>perubahan kepemilikan, merger, penghentian usaha, likuidasi,<br/>penjaminan polis, mediasi, profesi, asosiasi, transisi"]:::admSrc
        K1["<b>Sanksi pidana — Pasal 73–74</b><br/>Pasal 8(1) → Pasal 73(1)–(3): usaha tanpa izin<br/>Pasal 22(1), 22(4) &amp; 46(2) → Pasal 74(1)–(2):<br/>laporan/informasi palsu atau menyesatkan (sengaja)"]:::pidanaSrc
        K2["<b>Sanksi pidana — Pasal 75–80</b><br/>Pasal 28(5), 29(4) → Pasal 76 (penggelapan premi/kontribusi)<br/>Pasal 31(2) → Pasal 75 (tidak memberi/memberi info menyesatkan)<br/>Pasal 33 → 78; 34 → 79; 43(2) → 77; 67 → 80"]:::pidanaSrc
        O1["<b>Sanksi didelegasikan ke POJK</b><br/>Pasal 85(1) → 85(2): penyesuaian saham pengendali (3 tahun)<br/>Pasal 87(1) → 87(2): pemisahan unit syariah (50% / 10 tahun)<br/>Pasal 88(1) → 88(2): penyesuaian kepemilikan (5 tahun)"]:::pojkSrc
        N1["<b>Tanpa sanksi langsung — syarat, prosedur &amp; kebijakan</b><br/>Pasal 1, 5–6, 8(2)–(4), 9, 23–25, 37–38,<br/>43(1), 44–45, 47–52, 56–60, 61(1)–(2), (5),<br/>62–65, 66(1)–(2), (4)–(6), 69, 83–84, 89–92<br/>Definisi, ruang lingkup &amp; badan hukum, syarat/persetujuan izin,<br/>kerahasiaan OJK, pasar &amp; kapasitas domestik, fiskal, likuidasi,<br/>kepailitan, profesi, kewenangan OJK, Pengelola Statuter, peralihan"]:::nonSrc
        N2["<b>Tanpa sanksi langsung — sisa ayat pasal campuran</b><br/>7(2)–(3), 10(3)–(4), 11(2), 12(2), 13(2)–(3),<br/>14(4), 16(2)–(3), 17(3), 18(1), (4), 19(4),<br/>20(5), 21(4), 22(2), (6), 26(2), 27(3),<br/>28(1), (3), 29(1)–(2), (7), 30(3), 31(5), 32(3),<br/>35(3)–(5), 39(1)–(4), 40(2), (4)–(6), 41(2)–(4),<br/>42(3)–(4), 46(1), 53(2)–(4), 54(2)–(5),<br/>55(1), (3), 68(2)"]:::nonSrc
        TK["<b>Kewajiban yang masuk payung umum Pasal 70</b><br/>Pasal 61(3)–(4), 66(3)<br/>Memberi keterangan/data &amp; akses saat pemeriksaan;<br/>mematuhi perintah tertulis OJK"]:::nonSrc
    end

    subgraph TUJUAN["<span style='font-size:16px;font-weight:bold;color:#17233b'>Muara Relasi</span>"]
        direction TB
        ADM["<b>Pasal 71 ayat (1)</b><br/>Sanksi administratif untuk pasal yang dirinci<br/>Jenis: Pasal 71 ayat (2) huruf a–i<br/>Pencabutan izin langsung: ayat (3)<br/>Tindak lanjut: Pasal 72<br/>Prosedur &amp; denda: ayat (4)"]:::adm
        PID["<b>Pasal 73–80</b><br/>Sanksi pidana penjara &amp; denda<br/><b>Pasal 81–82:</b> pertanggungjawaban korporasi<br/>untuk Pasal 73, 75, 76, 77, 78, 80<br/>denda korporasi maks. Rp600 miliar"]:::pidana
        POJK["<b>Pasal 85(2), 87(2), 88(2)</b><br/>Tata cara penyesuaian/pemisahan dan<br/>sanksi bagi yang tidak memenuhinya<br/>diatur dalam POJK"]:::pojk
        UMUM["<b>Pasal 70</b><br/>Payung umum: OJK berwenang<br/>mengenakan sanksi administratif atas<br/>pelanggaran UU dan peraturan<br/>pelaksanaannya"]:::umum
        NON["<b>Tanpa sanksi langsung</b><br/>Norma definisi, kewenangan, prosedur,<br/>akibat hukum, peralihan, penutup,<br/>atau delegasi PP/POJK"]:::non
    end

    A1 --> ADM
    A2 --> ADM
    A3 --> ADM
    K1 -->|"Pasal 73–74"| PID
    K2 -->|"Pasal 75–80"| PID
    O1 -->|"Pasal 85(2), 87(2), 88(2)"| POJK
    N1 --> NON
    N2 --> NON
    TK -.->|"pelanggaran UU/peraturan pelaksanaan"| UMUM

    style SUMBER fill:#f8fafc,stroke:#17233b,stroke-width:2px,color:#17233b
    style TUJUAN fill:#ffffff,stroke:#17233b,stroke-width:2px,color:#17233b
```

### 5.1 Pasal dengan Sanksi Administratif Eksplisit (Pasal 71 ayat (1))

| Pasal / ayat | Pokok ketentuan | Muara relasi |
|---|---|---|
| Pasal 70–72 | Ketentuan sanksi administratif: Pasal 70 payung umum; Pasal 71 rincian pasal & jenis sanksi; Pasal 72 tindak lanjut | Dasar kewenangan OJK; bukan pasal yang disanksi |
| Pasal 2–4 | Ruang lingkup usaha asuransi umum, jiwa, syariah, reasuransi, pialang, dan penilai kerugian | Pasal 71 ayat (1) → sanksi administratif |
| Pasal 7 ayat (1) | Kepemilikan perusahaan oleh WNI/badan hukum Indonesia atau kerja sama dengan pihak asing yang memenuhi syarat | Pasal 71 ayat (1); transisi Pasal 88 |
| Pasal 10 ayat (1)–(2) | Lapor pembukaan kantor; kantor dengan kewenangan pertanggungan/klaim wajib memenuhi syarat OJK | Pasal 71 ayat (1) |
| Pasal 11 ayat (1) | Wajib menerapkan tata kelola perusahaan yang baik | Pasal 71 ayat (1) |
| Pasal 12 ayat (1) | Direksi, komisaris, DPS, aktuaris, auditor internal, dan Pengendali wajib memenuhi kemampuan & kepatutan | Pasal 71 ayat (1) |
| Pasal 13 ayat (1) | Wajib menetapkan paling sedikit 1 Pengendali | Pasal 71 ayat (1) |
| Pasal 14 ayat (1)–(3) | Wajib melaporkan penetapan/perubahan Pengendali; tidak dapat berhenti menjadi Pengendali tanpa persetujuan OJK | Pasal 71 ayat (1) |
| Pasal 15 | Pengendali ikut bertanggung jawab atas kerugian akibat pihak dalam pengendaliannya | Pasal 71 ayat (1); juga tanggung jawab kerugian (perdata) |
| Pasal 16 ayat (1) | Larangan menjadi pemegang saham pengendali lebih dari 1 perusahaan per jenis usaha | Pasal 71 ayat (1); transisi Pasal 85 |
| Pasal 17 ayat (1)–(2) | Wajib mempekerjakan tenaga ahli dan aktuaris dalam jumlah cukup | Pasal 71 ayat (1) |
| Pasal 18 ayat (2)–(3) | Wajib memastikan mitra berizin serta memiliki standar seleksi & akuntabilitas | Pasal 71 ayat (1) |
| Pasal 19 ayat (1)–(3) | Wajib mematuhi kesehatan keuangan, mengevaluasi Dana Asuransi/Tabarru' secara berkala, dan menerapkan mitigasi risiko | Pasal 71 ayat (1) |
| Pasal 20 ayat (1)–(4) | Wajib membentuk/menyesuaikan Dana Jaminan, larangan mengagunkan, pemindahan/pencairan hanya dengan persetujuan OJK | Pasal 71 ayat (1); lihat Pasal 53 ayat (3) |
| Pasal 21 ayat (1)–(3) | Wajib memisahkan kekayaan/kewajiban pemegang polis, memisahkan dana peserta syariah, serta menerapkan kehati-hatian & kesesuaian investasi | Pasal 71 ayat (1) |
| Pasal 22 ayat (1), (3)–(5) | Wajib menyampaikan laporan ke OJK, mengumumkan kondisi keuangan, memberi informasi kepada pihak berkepentingan, dan mengumumkan laporan diaudit | Pasal 71 ayat (1); ayat (1),(4) juga jalur pidana Pasal 74 bila sengaja palsu/menyesatkan |
| Pasal 26 ayat (1) | Wajib memenuhi standar perilaku usaha (polis, premi, underwriting, klaim, keahlian, distribusi, keluhan) | Pasal 71 ayat (1) |
| Pasal 27 ayat (1)–(2) | Pialang dan agen wajib terdaftar di OJK serta memiliki pengetahuan, kemampuan, dan reputasi baik | Pasal 71 ayat (1) |
| Pasal 28 ayat (2), (4), (6)–(8) | Persetujuan perusahaan untuk penerimaan premi oleh agen; larangan agen menahan/mengelola premi; kewajiban menyerahkan premi; tanggung jawab klaim; imbalan jasa | Pasal 71 ayat (1) |
| Pasal 29 ayat (3), (5)–(6) | Larangan pialang menahan/mengelola premi; kewajiban menyerahkan premi dalam jangka POJK; tanggung jawab klaim bila terlambat | Pasal 71 ayat (1) |
| Pasal 30 ayat (1)–(2) | Larangan pialang menempatkan asuransi/reasuransi pada afiliasi | Pasal 71 ayat (1) |
| Pasal 31 ayat (1), (3)–(4) | Wajib menerapkan keahlian/kecermatan; menangani klaim/keluhan secara cepat, sederhana, mudah diakses, adil; larangan memperlambat klaim | Pasal 71 ayat (1) |
| Pasal 32 ayat (1)–(2) | Wajib menerapkan kebijakan anti-pencucian uang & pencegahan pendanaan terorisme serta memperoleh informasi cukup calon pemegang polis | Pasal 71 ayat (1) |
| Pasal 35 ayat (1)–(2) | Koperasi/usaha bersama hanya melayani anggota; setiap anggota wajib menjadi pemegang polis | Pasal 71 ayat (1) |
| Pasal 36 | Wajib mengoptimalkan pemanfaatan kapasitas asuransi/reasuransi dalam negeri | Pasal 71 ayat (1) |
| Pasal 39 ayat (5) | Penyelenggara Program Asuransi Wajib dilarang memaksa pemegang polis menerima tawaran manfaat tambahan | Pasal 71 ayat (1) |
| Pasal 40 ayat (1), (3) | Perubahan kepemilikan wajib persetujuan OJK; syarat pihak asing wajib tetap dipenuhi selama penyertaan | Pasal 71 ayat (1) |
| Pasal 41 ayat (1) | Penggabungan atau peleburan wajib persetujuan OJK terlebih dahulu | Pasal 71 ayat (1) |
| Pasal 42 ayat (1)–(2) | Wajib melaporkan rencana penghentian usaha dan menyelesaikan seluruh kewajiban | Pasal 71 ayat (1) |
| Pasal 46 ayat (2)–(3) | Wajib memberikan data/informasi/dokumen kepada tim likuidasi; larangan menghambat proses likuidasi | Pasal 71 ayat (1); ayat (2) juga jalur pidana Pasal 74 ayat (2) |
| Pasal 53 ayat (1) | Perusahaan Asuransi dan Perusahaan Asuransi Syariah wajib menjadi peserta program penjaminan polis | Pasal 71 ayat (1) |
| Pasal 54 ayat (1) | Wajib menjadi anggota lembaga mediasi | Pasal 71 ayat (1) |
| Pasal 55 ayat (2) | Profesi penyedia jasa wajib terdaftar di OJK | Pasal 71 ayat (1) |
| Pasal 68 ayat (1) | Setiap Perusahaan Perasuransian wajib menjadi anggota salah satu asosiasi usaha yang sesuai | Pasal 71 ayat (1) |
| Pasal 86 | Usaha bersama wajib menyesuaikan diri dengan UU dan peraturan pelaksanaannya paling lama 3 tahun | Pasal 71 ayat (1) |

### 5.2 Pasal dengan Sanksi Pidana (Pasal 73–82)

| Pasal yang diatur | Pasal pidana | Ancaman pidana | Catatan relasi |
|---|---|---|---|
| Pasal 8 ayat (1) | Pasal 73 ayat (1) | Penjara maks. 15 tahun + denda maks. Rp200 miliar | Menjalankan usaha asuransi/asuransi syariah/reasuransi/reasuransi syariah tanpa izin |
| Pasal 8 ayat (1) | Pasal 73 ayat (2) | Penjara maks. 10 tahun + denda maks. Rp3 miliar | Menjalankan usaha pialang asuransi/pialang reasuransi tanpa izin |
| Pasal 8 ayat (1) | Pasal 73 ayat (3) | Penjara maks. 3 tahun + denda maks. Rp1 miliar | Menjalankan usaha penilai kerugian asuransi tanpa izin |
| Pasal 22 ayat (1) | Pasal 74 ayat (1) | Penjara maks. 5 tahun + denda maks. Rp10 miliar | Sengaja memberi laporan/informasi/data/dokumen kepada OJK yang tidak benar, palsu, atau menyesatkan; subjek terbatas (direksi, komisaris, DPS, aktuaris, auditor internal, Pengendali, pegawai lain); juga Pasal 71 ayat (1) |
| Pasal 22 ayat (4) & Pasal 46 ayat (2) | Pasal 74 ayat (2) | Penjara maks. 5 tahun + denda maks. Rp20 miliar | Sengaja memberi informasi/data/dokumen kepada pihak berkepentingan yang tidak benar, palsu, atau menyesatkan; juga Pasal 71 ayat (1) |
| Pasal 31 ayat (2) | Pasal 75 | Penjara maks. 5 tahun + denda maks. Rp5 miliar | Sengaja tidak memberi informasi atau memberi informasi tidak benar/palsu/menyesatkan kepada Pemegang Polis, Tertanggung, atau Peserta |
| Pasal 28 ayat (5) & Pasal 29 ayat (4) | Pasal 76 | Penjara maks. 5 tahun + denda maks. Rp5 miliar | Menggelapkan Premi atau Kontribusi; larangan menahan/mengelola terkait Pasal 28 ayat (4) dan 29 ayat (3) yang bersanksi administratif |
| Pasal 43 ayat (2) | Pasal 77 | Penjara maks. 8 tahun + denda maks. Rp50 miliar | Menggelapkan dengan mengalihkan, menjaminkan, mengagunkan, menggunakan kekayaan, atau menurunkan nilai aset perusahaan tanpa hak |
| Pasal 33 | Pasal 78 | Penjara maks. 6 tahun + denda maks. Rp5 miliar | Memalsukan dokumen perusahaan asuransi/reasuransi |
| Pasal 34 | Pasal 79 | Penjara maks. 5 tahun + denda maks. Rp15 miliar | Direksi/pihak berwenang menandatangani polis baru saat perusahaan dikenai sanksi pembatasan kegiatan usaha |
| Pasal 67 | Pasal 80 | Penjara maks. 5 tahun + denda maks. Rp20 miliar | Pihak yang ditunjuk/ditugasi OJK menggunakan atau mengungkapkan informasi rahasia di luar tujuan tugas atau tanpa dasar undang-undang |
| Pasal 73, 75, 76, 77, 78, 80 | Pasal 81–82 | Denda korporasi maks. Rp600 miliar | Pertanggungjawaban korporasi: pidana dijatuhkan kepada korporasi, Pengendali, dan/atau pengurus yang bertindak untuk dan atas nama korporasi; berlaku untuk Pasal 73, 75, 76, 77, 78, dan 80 (bukan Pasal 74 dan 79) |

### 5.3 Pasal dengan Sanksi yang Didelegasikan ke POJK

| Pasal | Kewajiban | Muara relasi |
|---|---|---|
| Pasal 85 ayat (1) | Pemegang saham pengendali yang mengendalikan lebih dari 1 perusahaan per jenis usaha wajib menyesuaikan dengan Pasal 16 ayat (1) paling lama 3 tahun | Pasal 85 ayat (2): tata cara penyesuaian dan sanksi bagi yang tidak melakukan penyesuaian diatur dalam POJK |
| Pasal 87 ayat (1) | Perusahaan asuransi/reasuransi dengan unit syariah wajib memisahkan unit syariah menjadi perusahaan syariah bila Dana Tabarru' dan dana investasi peserta mencapai paling sedikit 50% total dana atau 10 tahun sejak UU diundangkan | Pasal 87 ayat (2): tata cara pemisahan unit syariah dan sanksi bagi yang tidak melakukan pemisahan diatur dalam POJK |
| Pasal 88 ayat (1) | Perusahaan yang belum memenuhi Pasal 7 ayat (1) huruf a wajib menyesuaikan kepemilikan paling lama 5 tahun melalui pengalihan saham kepada WNI atau perubahan kepemilikan melalui IPO | Pasal 88 ayat (2): tata cara penyesuaian kepemilikan dan sanksi bagi yang tidak melakukan penyesuaian diatur dalam POJK |

### 5.4 Pasal Tanpa Sanksi Langsung / Di Luar Daftar Sanksi Eksplisit

Istilah **tanpa sanksi langsung** berarti tidak ada sanksi khusus yang dirujuk
secara eksplisit dalam Pasal 71 ayat (1) atau Pasal 73–80. Pasal 70 tetap
menjadi payung umum bagi pelanggaran ketentuan UU dan peraturan pelaksanaannya
yang tidak dirinci dalam Pasal 71.

| Pasal / ayat | Pokok ketentuan | Relasi / keterangan |
|---|---|---|
| Pasal 1 | Definisi istilah dalam UU | Dasar penafsiran seluruh ketentuan; bukan norma sanksi |
| Pasal 5 | Perluasan ruang lingkup usaha asuransi umum/jiwa dan syariah | Pasal 5 ayat (3) → POJK; tidak ada sanksi langsung |
| Pasal 6 | Bentuk badan hukum: perseroan terbatas, koperasi, atau usaha bersama; usaha bersama dinyatakan badan hukum | Pasal 6 ayat (3) → Peraturan Pemerintah; bentuk badan hukum diuji dalam syarat izin usaha (Pasal 8 ayat (2) huruf a), bukan sanksi tersendiri |
| Pasal 7 ayat (2)–(3) | Warga negara asing hanya dapat menjadi pemilik melalui transaksi di bursa efek; kriteria badan hukum asing dan kepemilikan asing diatur dalam PP | Delegasi PP; tidak dirinci dalam Pasal 71/73 |
| Pasal 8 ayat (2)–(4) | Persyaratan izin usaha huruf a–n, diberlakukan sesuai jenis usaha, dan tata cara perizinan diatur POJK | Syarat yang harus dipenuhi untuk memperoleh izin; jika tidak dipenuhi, OJK menolak/tidak memberikan izin melalui Pasal 9 — bukan sanksi administratif/pidana. Huruf (d) tentang Dana Jaminan terkait Pasal 53 ayat (3) |
| Pasal 9 | OJK menyetujui atau menolak permohonan izin paling lama 30 hari kerja; penolakan tertulis dengan alasan | Prosedur keputusan OJK; tidak ada sanksi |
| Pasal 10 ayat (3)–(4) | Perusahaan bertanggung jawab atas setiap kantor yang dimiliki/dikelola; bentuk & tata cara pelaporan diatur POJK | Tanggung jawab perusahaan; delegasi POJK; tidak ada sanksi langsung |
| Pasal 11 ayat (2), 12 ayat (2), 14 ayat (4) | Ketentuan lebih lanjut mengenai tata kelola, kemampuan & kepatutan, dan persetujuan berhenti sebagai Pengendali diatur POJK | Delegasi POJK |
| Pasal 13 ayat (2)–(3) | OJK berwenang menetapkan Pengendali di luar Pengendali yang ditetapkan perusahaan; kriteria Pengendali diatur POJK | Kewenangan OJK & delegasi POJK |
| Pasal 16 ayat (2)–(3) | Pengecualian bagi Negara RI; ketentuan lebih lanjut mengenai pemegang saham pengendali diatur POJK | Pengecualian & delegasi POJK |
| Pasal 17 ayat (3) | Jenis, jumlah, dan persyaratan tenaga ahli dan aktuaris diatur POJK | Delegasi POJK |
| Pasal 18 ayat (1), (4) | Perusahaan dapat bekerja sama dengan pihak lain untuk memperoleh bisnis atau melaksanakan sebagian fungsi; ketentuan kerja sama diatur POJK | Izin/kewenangan & delegasi POJK; kewajiban terkait ada di ayat (2)–(3) yang bersanksi administratif |
| Pasal 19 ayat (4) | Ketentuan lebih lanjut mengenai kesehatan keuangan dan metode mitigasi risiko diatur POJK | Delegasi POJK |
| Pasal 20 ayat (5) | Ketentuan lebih lanjut mengenai Dana Jaminan diatur POJK | Delegasi POJK; lihat Pasal 53 ayat (3) mengenai tidak berlakunya Pasal 8 ayat (2) huruf d dan Pasal 20 setelah program penjaminan polis berlaku bagi Perusahaan Asuransi dan Perusahaan Asuransi Syariah |
| Pasal 21 ayat (4) | Ketentuan lebih lanjut mengenai pemisahan kekayaan/kewajiban dan investasi kekayaan pemegang polis diatur POJK | Delegasi POJK |
| Pasal 22 ayat (2), (6) | Penyampaian laporan dapat melalui sistem data elektronik; ketentuan tentang laporan dan pengumuman diatur POJK | Fasilitas & delegasi POJK |
| Pasal 23 | Laporan tertentu dan hasil analisisnya tidak dapat dibuka OJK kepada pihak lain, kecuali polisi/jaksa, hakim, pejabat pajak, Bank Indonesia, atau pihak lain berdasarkan UU; syarat & tata cara diatur POJK | Kewajiban kerahasiaan OJK; terkait Pasal 22 ayat (1); tidak ada sanksi langsung (bandingkan Pasal 67 & 80 untuk pihak yang ditunjuk OJK) |
| Pasal 24 | Penutupan asuransi harus berdasarkan asas kebebasan memilih perusahaan; harus memperhatikan daya tampung dalam negeri; ketentuan lebih lanjut diatur POJK | Asas & delegasi POJK; terkait Pasal 25 dan Pasal 36 |
| Pasal 25 | Objek Asuransi di Indonesia hanya dapat diasuransikan pada perusahaan berizin, kecuali tidak ada perusahaan yang mampu menahan risiko atau tidak ada yang bersedia | Tidak dirinci dalam Pasal 71/73; ketentuan pengawasan pasar; secara umum dapat masuk payung Pasal 70 |
| Pasal 26 ayat (2), 27 ayat (3) | Ketentuan lebih lanjut mengenai standar perilaku usaha dan pendaftaran pialang/agen diatur POJK | Delegasi POJK |
| Pasal 28 ayat (1), (3) | Premi dapat dibayar langsung atau melalui agen; pertanggungan mulai berlaku dan mengikat sejak premi diterima agen | Pilihan pembayaran & akibat hukum; tidak ada sanksi langsung |
| Pasal 29 ayat (1)–(2), (7) | Pembayaran premi dapat langsung atau melalui pialang; pialang memperoleh imbalan jasa dari pemegang polis | Pilihan pembayaran & hubungan keperantaraan; tidak ada sanksi langsung |
| Pasal 30 ayat (3) | Perusahaan pialang bertanggung jawab atas tindakan pialang yang memberikan rekomendasi | Tanggung jawab perusahaan; tidak dirinci dalam Pasal 71 |
| Pasal 31 ayat (5), 32 ayat (3) | Ketentuan lebih lanjut mengenai penanganan klaim/keluhan dan kebijakan anti-pencucian uang diatur POJK | Delegasi POJK |
| Pasal 35 ayat (3)–(5) | Keanggotaan koperasi/usaha bersama berakhir; anggota berhak atas seluruh keuntungan dan menanggung seluruh kerugian; persyaratan keuangan & pemanfaatan keuntungan diatur POJK | Akibat hukum, hak/kewajiban anggota, dan delegasi POJK |
| Pasal 37–38 | Pemerintah/OJK mendorong peningkatan kapasitas asuransi/reasuransi dalam negeri; Pemerintah dapat memberikan fasilitas fiskal | Mandat & insentif kebijakan; tidak ada sanksi langsung |
| Pasal 39 ayat (1)–(4) | Program Asuransi Wajib diselenggarakan kompetitif; pengaturan memuat cakupan, hak/kewajiban, premi, manfaat, klaim, kriteria penyelenggara, keterbukaan informasi; penyelenggara memenuhi syarat OJK dan dapat menawarkan manfaat tambahan | Desain program & syarat OJK; sanksi administratif hanya diarahkan pada pelanggaran ayat (5) (larangan memaksa) |
| Pasal 40 ayat (2), (4)–(6) | Syarat pihak asing; pengecualian perubahan kepemilikan melalui bursa efek yang tidak mengubah pengendalian; syarat persetujuan tidak mengurangi hak pemegang polis/pihak lain; tata cara diatur POJK | Kriteria persetujuan, pengecualian, dan delegasi POJK; sanksi administratif di ayat (1),(3) |
| Pasal 41 ayat (2)–(4) | Penggabungan/peleburan hanya antar perusahaan sejenis; syarat persetujuan (hak pemegang polis tidak berkurang & kondisi keuangan tetap sehat); tata cara diatur POJK | Kriteria persetujuan & delegasi POJK; sanksi administratif di ayat (1) |
| Pasal 42 ayat (3)–(4) | Setelah seluruh kewajiban diselesaikan, OJK mencabut izin usaha; ketentuan lebih lanjut diatur POJK | Tindakan OJK & delegasi POJK |
| Pasal 43 ayat (1) | Perusahaan yang dicabut izin usahanya wajib menghentikan kegiatan usaha | Akibat hukum pencabutan izin; tidak dirinci dalam Pasal 71/73; secara umum dapat masuk payung Pasal 70 |
| Pasal 44 | Paling lama 30 hari sejak pencabutan izin, perusahaan wajib menyelenggarakan RUPS untuk memutuskan pembubaran & membentuk tim likuidasi; bila gagal, OJK membubarkan, membentuk tim, mendaftarkan/mengumumkan, dan memerintahkan likuidasi; tata cara diatur POJK | Prosedur pembubaran/likuidasi & kewenangan OJK |
| Pasal 45 | Sejak terbentuknya tim likuidasi, tanggung jawab dan kepengurusan perusahaan dalam likuidasi dilaksanakan oleh tim likuidasi | Akibat hukum; terkait Pasal 44; tidak ada sanksi langsung |
| Pasal 46 ayat (1) | Sejak terbentuknya tim likuidasi, direksi dan dewan komisaris tidak memiliki kewenangan | Akibat hukum; kewajiban data & larangan menghambat ada di ayat (2)–(3) yang bersanksi administratif |
| Pasal 47–52 | Biaya likuidasi menjadi beban aset; sisa hasil likuidasi menjadi hak pemegang saham; tagihan dalam 2 tahun diajukan melalui OJK; tim likuidasi wajib adil/objektif dan mengutamakan pemegang polis; permohonan pailit hanya oleh OJK; kreditor mengajukan melalui OJK; hak pemegang polis berkedudukan lebih tinggi dan Dana Asuransi/Dana Tabarru' dilindungi | Prosedur kepailitan/likuidasi, hak prioritas, dan perlindungan pemegang polis; tidak ada sanksi langsung |
| Pasal 53 ayat (2)–(4) | Program penjaminan polis diatur dengan undang-undang; setelah berlaku, ketentuan Dana Jaminan (Pasal 8 ayat (2) huruf d dan Pasal 20) tidak berlaku bagi Perusahaan Asuransi dan Perusahaan Asuransi Syariah; UU dibentuk paling lama 3 tahun | Delegasi ke undang-undang & akibat hukum; sanksi administratif hanya di ayat (1) |
| Pasal 54 ayat (2)–(5) | Lembaga mediasi independen dan imparsial; harus mendapat persetujuan tertulis OJK; kesepakatan mediasi final dan mengikat; ketentuan lebih lanjut diatur POJK | Persyaratan kelembagaan & delegasi POJK; sanksi administratif di ayat (1) |
| Pasal 55 ayat (1), (3) | Profesi penyedia jasa terdiri atas konsultan aktuaria, akuntan publik, penilai, dan profesi lain; persyaratan & tata cara pendaftaran diatur POJK | Definisi profesi & delegasi POJK; sanksi administratif di ayat (2) |
| Pasal 56 | Pendaftaran profesi batal bila izin profesi dicabut; jasa yang telah diberikan tetap berlaku kecuali menjadi penyebab pembatalan; OJK dapat memeriksa jasa lain dan memerintahkan penunjukan penyedia jasa pengganti | Akibat hukum & prosedur pengawasan; tidak ada sanksi langsung |
| Pasal 57–60 | OJK mengatur & mengawasi usaha perasuransian; Menteri menetapkan kebijakan umum; OJK mengupayakan persaingan sehat; OJK dapat menugaskan pihak tertentu; OJK menetapkan peraturan dan memiliki kewenangan pengawasan huruf a–n, termasuk mengenakan sanksi (huruf m) | Dasar kewenangan OJK; bukan pasal yang dikenai sanksi; menjadi rujukan bagi Pasal 61–72 |
| Pasal 61 ayat (1)–(2), (5) | Pemeriksaan dilakukan berkala dan/atau sewaktu-waktu; OJK dapat menugaskan pihak lain; prosedur & tata cara pemeriksaan diatur POJK | Prosedur pengawasan & delegasi POJK |
| Pasal 61 ayat (3)–(4) & Pasal 66 ayat (3) | Pejabat, pengurus, pemegang saham, Pengendali, pihak terafiliasi, dan pihak terkait (termasuk yang pernah menjabat) wajib memberikan keterangan/data, kesempatan melihat pembukuan, catatan, dokumen, dan sarana fisik; wajib mematuhi perintah tertulis OJK | Tidak dirinci dalam Pasal 71/73; masuk payung umum Pasal 70 |
| Pasal 62 | OJK dapat menonaktifkan direksi/komisaris/DPS dan menetapkan Pengelola Statuter dalam 5 kondisi (sanksi pembatasan usaha, laporan ketidakmampuan, pertimbangan OJK tidak mampu, usaha tidak sesuai ketentuan/tidak sehat, atau fasilitasi kejahatan keuangan); mengatur tugas Pengelola Statuter, larangan mengundurkan diri, dan POJK | Mekanisme pengambilalihan kepengurusan; bukan sanksi baru; terkait Pasal 71–72 |
| Pasal 63–65 | Pengelola Statuter wajib mematuhi peraturan dan perintah tertulis OJK, memiliki wewenang direksi/komisaris/DPS serta wewenang membatalkan perjanjian dan mengalihkan portofolio; bertanggung jawab atas kerugian akibat kecurangan/ketidakjujuran/kesengajaan; pengendalian berakhir berdasarkan keputusan OJK dan wajib dipertanggungjawabkan | Tugas, kewenangan, tanggung jawab perdata, dan akuntabilitas; tidak ada sanksi khusus dalam Pasal 71/73 |
| Pasal 66 ayat (1)–(2), (4)–(6) | Perintah tertulis diberikan bila perusahaan tidak hati-hati/tidak sehat, diperkirakan gagal memenuhi kewajiban, melanggar peraturan, atau terlibat kejahatan keuangan; dapat pula kepada Pengendali; perintah tidak dapat menjadi alasan pembatalan perjanjian; pihak lawan berhak ganti kerugian; pengecualian bagi pihak terafiliasi | Mekanisme perintah tertulis; kewajiban mematuhi ada di ayat (3) yang masuk payung Pasal 70 |
| Pasal 68 ayat (2) | Asosiasi Usaha Perasuransian harus mendapat persetujuan tertulis dari OJK | Persyaratan kelembagaan; sanksi administratif di ayat (1) |
| Pasal 69 | OJK dapat menugaskan atau mendelegasikan wewenang tertentu kepada asosiasi usaha; ketentuan lebih lanjut diatur POJK | Delegasi kewenangan & POJK |
| Pasal 83–84 | Perusahaan/agen yang telah berizin diakui berdasarkan UU ini; izin/persetujuan lama tetap berlaku; konsultan aktuaria tetap dapat beroperasi dan perizinan/pengawasan dilakukan Menteri | Ketentuan peralihan; tidak ada sanksi |
| Pasal 89–92 | Peraturan yang mewajibkan asuransi disesuaikan; UU No. 2 Tahun 1992 dicabut; ketentuan permohonan pailit oleh Menteri Keuangan tidak berlaku bagi perusahaan asuransi/reasuransi; peraturan pelaksana lama tetap berlaku sepanjang tidak bertentangan; peraturan pelaksana ditetapkan paling lama 2 tahun 6 bulan; UU berlaku pada tanggal diundangkan | Harmonisasi, pencabutan, delegasi pembentukan peraturan, dan ketentuan penutup; tidak ada sanksi langsung |

## Cara Membaca Relasi

- `||--o{` berarti **satu ke banyak (opsional)**: satu entitas di kiri dapat
  berhubungan dengan nol atau lebih entitas di kanan.
- `||--o|` berarti **satu ke nol atau satu**: relasi yang hanya boleh dimiliki
  paling banyak satu entitas di kanan.
- Panah pada diagram struktur menunjukkan **arah kewenangan, kontribusi, atau
  penunjukan**, bukan urutan proses.
- Garis putus-putus pada diagram korelasi menunjukkan **hubungan lex specialis
  vs lex generalis** antara UU Asuransi dan KUHP, bukan alur proses.
- Pada Diagram 4, panah solid dari **pasal yang diatur** menuju **pasal sanksi**
  menunjukkan ancaman pidana atas pelanggaran kewajiban atau larangan tersebut;
  garis putus-putus dari subgraph sanksi pidana ke Pasal 81–82 menunjukkan
  perluasan pertanggungjawaban korporasi atas tindak pidana Pasal 73, 75, 76,
  77, 78, dan 80.
- Pada Diagram 5, panah dari blok pasal menuju **Muara Relasi** menunjukkan
  akibat hukum atau ketentuan lanjutannya: Pasal 71 ayat (1) untuk sanksi
  administratif, Pasal 73–80 untuk sanksi pidana, Pasal 85/87/88 ayat (2) untuk
  sanksi yang diatur POJK, Pasal 70 untuk payung umum, dan blok abu-abu untuk
  pasal tanpa sanksi langsung. Blok **"sisa ayat pada pasal campuran"** memuat
  ayat-ayat pendukung yang tidak masuk daftar sanksi eksplisit.
- Sanksi administratif (Pasal 70–72) dijatuhkan oleh OJK di luar jalur pidana:
  Pasal 70 adalah payung umum, Pasal 71 ayat (1) merinci pasal yang dikenai
  sanksi administratif, ayat (2) merinci jenis sanksinya, ayat (3) mengatur
  pencabutan izin langsung, ayat (4) mendelegasikan prosedur & besaran denda ke
  POJK, dan Pasal 72 mengatur tindak lanjut.
- **Pasal 8 ayat (2)–(4) bukan pasal bersanksi langsung**: ayat-ayat tersebut
  memuat syarat dan tata cara perizinan; pemenuhannya diuji dalam keputusan
  OJK menurut Pasal 9. Kewajiban administratif dalam Pasal 10–21 sebagian besar
  dirujuk ke Pasal 71 ayat (1), sedangkan ayat-ayat pendukungnya (delegasi
  POJK, hak, atau akibat hukum) tidak memiliki sanksi tersendiri.
- Pemisahan **Pemegang Polis**, **Tertanggung**, dan **Penerima Manfaat**
  mencerminkan bahwa ketiganya dapat merupakan pihak yang berbeda dalam satu
  polis.
- **Dana Jaminan** dan **Asosiasi** ditempatkan sebagai lembaga pendukung;
  keduanya tidak menggantikan kewajiban perusahaan asuransi kepada pemegang
  polis.
