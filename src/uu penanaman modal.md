# UU Penanaman Modal — Peta Relasi Investasi, Perizinan, dan Pengawasan

Dokumen ini memodelkan **hubungan antarentitas dan antarkewajiban** dalam
Undang-Undang Nomor 25 Tahun 2007 tentang Penanaman Modal, sebagaimana diubah
dengan Undang-Undang Nomor 11 Tahun 2020 dan Undang-Undang Nomor 6 Tahun 2023
tentang Cipta Kerja. Fokusnya adalah kedudukan UUPM sebagai acuan utama
penanaman modal, hubungannya dengan UU Perseroan Terbatas dan undang-undang
sektoral, alur perizinan berusaha, hak dan kewajiban penanam modal, serta
muara sanksinya.

## 1. Kedudukan UUPM dalam Sistem Hukum

Sejak UU Cipta Kerja, Pasal 2 UUPM menegaskan bahwa undang-undang ini berlaku
dan menjadi **acuan utama** bagi penanaman modal di semua sektor. Undang-undang
sektoral tetap dapat menambahkan syarat khusus, tetapi tidak boleh menggeser
kerangka umum UUPM. UUPM juga menjadi jembatan antara kebebasan berinvestasi
dan syarat badan hukum: penanaman modal asing wajib berbentuk perseroan
terbatas Indonesia (Pasal 5 ayat (2)), sehingga UUPT menjadi rujukan utama
pendirian dan tata kelolanya.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef konstitusi fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef terkait fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a,font-weight:bold
    classDef pp fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef pelaksana fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold

    UUD["UUD 1945<br/>Pasal 4(1), 5(1), 18, 20, dan 33"]:::konstitusi
    UUPM["UU No. 25 Tahun 2007<br/>Penanaman Modal<br/>jo. UU 11/2020 dan UU 6/2023<br/>Pasal 2: acuan utama"]:::induk

    UUPT["UU No. 40 Tahun 2007<br/>Perseroan Terbatas"]:::terkait
    UUAS["UU No. 40 Tahun 2014<br/>Perasuransian"]:::terkait
    UUPA["UU No. 5 Tahun 1960<br/>UUPA"]:::terkait
    UUNK["UU di bidang ketenagakerjaan"]:::terkait
    UMPASAR["UU No. 8 Tahun 1995<br/>Pasar Modal"]:::terkait

    PERPRES["Perpres No. 10 Tahun 2021<br/>jo. Perpres No. 49 Tahun 2021<br/>Bidang Usaha Penanaman Modal"]:::pp
    PP5["PP No. 5 Tahun 2021<br/>Perizinan Berusaha Berbasis Risiko"]:::pp
    PP8["PP No. 8 Tahun 2021<br/>Modal dasar dan PT Usaha Mikro dan Kecil"]:::pp
    BKPM["Peraturan BKPM<br/>tata cara perizinan, fasilitas,<br/>dan pelaporan LKPM"]:::pelaksana

    UUD -->|"dasar konstitusional"| UUPM
    UUPM -->|"PMA wajib berbentuk PT"| UUPT
    UUPM -->|"kepemilikan asing dan izin usaha"| UUAS
    UUPM -->|"hak atas tanah dan jangka waktu"| UUPA
    UUPM -->|"tenaga kerja dan alih teknologi"| UUNK
    UUPM -->|"PT Tbk dan penawaran umum"| UMPASAR
    UUPM -->|"daftar bidang usaha"| PERPRES
    UUPM -->|"Perizinan Berusaha"| PP5
    UUPT -->|"modal dasar PT"| PP8
    PP5 -->|"pelaksanaan OSS"| BKPM
```

### Ringkasan Kedudukan dan Fokus

| Dasar hukum | Kedudukan | Pokok yang direlasikan |
|---|---|---|
| UUD 1945 | Norma konstitusional | Dasar kewenangan negara mengatur perekonomian dan penanaman modal |
| UU No. 25 Tahun 2007 | Undang-undang induk penanaman modal | Asas, bentuk badan usaha, bidang usaha, hak, kewajiban, fasilitas, perizinan, sanksi |
| UU No. 11 Tahun 2020 dan UU No. 6 Tahun 2023 | Undang-undang perubahan | Bidang usaha, perizinan berusaha, fasilitas, dan penguatan pemerintah pusat |
| UU No. 40 Tahun 2007 | Undang-undang terkait | Pendirian PT, modal, organ, dan aksi korporasi bagi PMA |
| UU No. 40 Tahun 2014 | Undang-undang sektoral | Kepemilikan asing dan izin usaha perusahaan asuransi |
| UU No. 5 Tahun 1960 | Undang-undang sektoral | Hak atas tanah yang dapat diberikan kepada perusahaan penanaman modal |
| UU di bidang ketenagakerjaan | Undang-undang sektoral | Penggunaan tenaga kerja, alih teknologi, dan penyelesaian perselisihan |
| UU No. 8 Tahun 1995 | Undang-undang sektoral | Penawaran umum dan kewajiban Perseroan Terbuka |
| Perpres No. 10 Tahun 2021 jo. Perpres No. 49 Tahun 2021 | Peraturan pelaksana | Daftar bidang usaha tertutup, terbuka dengan persyaratan, dan prioritas |
| PP No. 5 Tahun 2021 | Peraturan pelaksana | Perizinan Berusaha berbasis risiko melalui Sistem OSS |
| PP No. 8 Tahun 2021 | Peraturan pelaksana | Modal dasar PT dan pendaftaran PT Usaha Mikro dan Kecil |
| Peraturan BKPM | Peraturan teknis | Tata cara perizinan, fasilitas, dan pelaporan LKPM |

## 2. Alur Penanaman Modal dan Perizinan Berusaha

Penanaman modal dimulai dari penentuan bentuk badan usaha, pengesahan
legalitas, dan bidang usaha, lalu bermuara pada Perizinan Berusaha. Sejak UU
Cipta Kerja, izin tidak lagi berbentuk izin usaha tunggal, melainkan
**Perizinan Berusaha berbasis risiko** yang diperoleh melalui Sistem OSS
(Pasal 25 ayat (4) dan Pasal 26).

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef input fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef filter fill:#f3e8ff,stroke:#9333ea,color:#581c87
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef sanksi fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold

    PM["Penanam modal<br/>Pasal 1 angka 4-6<br/>PMDN atau PMA"]:::input
    BENTUK["Bentuk badan usaha<br/>Pasal 5(1): PMDN dapat badan hukum,<br/>tidak berbadan hukum, atau perseorangan<br/>Pasal 5(2): PMA wajib PT Indonesia"]:::proses
    LEGAL["Pengesahan pendirian dan legalitas<br/>Pasal 25(2)-(3)<br/>PT mengikuti UUPT"]:::proses
    BIDANG["Bidang usaha<br/>Pasal 12: terbuka kecuali 6 bidang tertutup<br/>rincian dalam Perpres"]:::filter
    IZIN["Perizinan Berusaha<br/>Pasal 25(4) dan Pasal 26<br/>diterbitkan Pemerintah Pusat atau Daerah<br/>melalui Sistem OSS"]:::hasil
    NOMINEE["Larangan nominee<br/>Pasal 33(1)-(2)<br/>perjanjian batal demi hukum"]:::sanksi

    PM --> BENTUK --> LEGAL --> BIDANG --> IZIN
    BENTUK -.->|"kepemilikan untuk orang lain"| NOMINEE
```

### Ringkasan Tahapan Penentuan dan Perizinan

| Tahap | Pokok ketentuan | Dasar pasal |
|---|---|---|
| Penentuan bentuk badan usaha | PMDN dapat berbentuk badan hukum, tidak berbadan hukum, atau usaha perseorangan; PMA wajib berbentuk PT Indonesia | 5 |
| Pengesahan dan legalitas | Pengesahan pendirian mengikuti peraturan perundang-undangan; PT mengikuti UUPT | 25 ayat (2)-(3) |
| Penentuan bidang usaha | Semua bidang terbuka, kecuali bidang yang dinyatakan tertutup atau kegiatan yang hanya dapat dilakukan Pemerintah Pusat | 12 |
| Perizinan Berusaha | Wajib memenuhi Perizinan Berusaha dari Pemerintah Pusat atau Daerah melalui OSS | 25 ayat (4), 26 |

### Pelaksanaan Kewajiban dan Pengawasan

Setelah memperoleh Perizinan Berusaha, penanam modal memperoleh fasilitas
(Pasal 18-24) sekaligus terikat kewajiban (Pasal 15) dan tanggung jawab
(Pasal 16-17). Pelaksanaannya dilaporkan melalui LKPM dan diawasi oleh
Pemerintah; pelanggaran kewajiban bermuara pada sanksi administratif
(Pasal 34).

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef kewajiban fill:#ffedd5,stroke:#ea580c,color:#7c2d12
    classDef sanksi fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold

    FAS["Fasilitas penanaman modal<br/>Pasal 18-24<br/>fiskal, tanah, keimigrasian, impor"]:::hasil
    KEW["Kewajiban penanam modal<br/>Pasal 15 huruf a-e<br/>tata kelola, CSR, LKPM, budaya, patuh hukum"]:::kewajiban
    TANGGUNG["Tanggung jawab penanam modal<br/>Pasal 16-17<br/>modal sah, kewajiban, lingkungan,<br/>keselamatan kerja, dana pemulihan"]:::kewajiban
    LKPM["Laporan kegiatan penanaman modal<br/>Pasal 15 huruf c<br/>disampaikan kepada BKPM"]:::kewajiban
    AWAS["Pengawasan dan sanksi administratif<br/>Pasal 34(1) huruf a-d<br/>peringatan, pembatasan, pembekuan, pencabutan"]:::sanksi
    KORPORASI["Kejahatan korporasi dalam kontrak<br/>Pasal 33(3)<br/>Pemerintah mengakhiri perjanjian<br/>atau kontrak kerja sama"]:::sanksi

    FAS --> KEW --> TANGGUNG --> LKPM --> AWAS
    TANGGUNG -.->|"tindak pidana perpajakan atau<br/>penggelembungan biaya"| KORPORASI
```

### Ringkasan Pelaksanaan dan Pengawasan

| Tahap | Pokok ketentuan | Dasar pasal |
|---|---|---|
| Fasilitas | Fasilitas fiskal, kemudahan hak atas tanah, keimigrasian, dan perizinan impor | 18-24 |
| Kewajiban | Tata kelola, CSR, LKPM, penghormatan budaya, dan kepatuhan hukum | 15 |
| Tanggung jawab | Modal dari sumber sah, penyelesaian kewajiban, persaingan sehat, lingkungan, dan K3 | 16-17 |
| Pelaporan | LKPM disampaikan kepada BKPM | 15 huruf c |
| Pengawasan dan sanksi | Sanksi administratif atas pelanggaran kewajiban Pasal 15 | 34 |

## 3. Relasi Entitas Penanaman Modal

Diagram ER ini menghubungkan penanam modal, badan usaha, bidang usaha,
Perizinan Berusaha, fasilitas, kepemilikan saham, LKPM, dan sanksi. Relasi ini
memperlihatkan bahwa satu badan usaha dapat memiliki beberapa perizinan dan
fasilitas, tetapi semuanya terikat pada bidang usaha dan kewajiban pelaporan
yang sama.

```mermaid
erDiagram
    PENANAM_MODAL ||--o{ BADAN_USAHA : mendirikan
    BADAN_USAHA ||--o{ PERIZINAN_BERUSAHA : memiliki
    BIDANG_USAHA ||--o{ PERIZINAN_BERUSAHA : menjadi_dasar
    PERIZINAN_BERUSAHA ||--o{ FASILITAS : memperoleh
    BADAN_USAHA ||--o{ LKPM : menyampaikan
    BADAN_USAHA ||--o{ SANKSI : dikenai
    PENANAM_MODAL ||--o{ KEPEMILIKAN_SAHAM : memiliki
    BADAN_USAHA ||--o{ KEPEMILIKAN_SAHAM : menerbitkan

    PENANAM_MODAL {
        string id
        string nama
        string jenis
        string kewarganegaraan
    }

    BADAN_USAHA {
        string id
        string nama
        string bentuk
        string status_badan_hukum
        string domisili
    }

    BIDANG_USAHA {
        string kode
        string nama
        string status
        string dasar_hukum
    }

    PERIZINAN_BERUSAHA {
        string id
        string nomor
        string tingkat_risiko
        date tanggal_terbit
        string status
    }

    FASILITAS {
        string id
        string jenis
        string dasar_hukum
        date mulai
        date berakhir
    }

    KEPEMILIKAN_SAHAM {
        string id
        decimal persentase
        string jenis_pemegang
        date tanggal
    }

    LKPM {
        string id
        string periode
        date tanggal_lapor
        string status
    }

    SANKSI {
        string id
        string jenis
        string dasar_hukum
        date tanggal
    }
```

### Ringkasan Entitas

| Entitas | Makna | Relasi utama |
|---|---|---|
| Penanam modal | Perseorangan atau badan usaha, baik dalam negeri maupun asing | Mendirikan badan usaha dan memiliki saham |
| Badan usaha | Wadah hukum kegiatan penanaman modal; PMA wajib PT | Memiliki perizinan, menyampaikan LKPM, dan dapat dikenai sanksi |
| Bidang usaha | Bidang yang terbuka, tertutup, atau terbuka dengan persyaratan | Menjadi dasar penerbitan Perizinan Berusaha |
| Perizinan Berusaha | Izin berbasis risiko yang diterbitkan melalui OSS | Menjadi syarat memperoleh fasilitas |
| Fasilitas | Fasilitas fiskal, hak atas tanah, keimigrasian, dan impor | Diberikan kepada penanaman modal yang memenuhi kriteria |
| Kepemilikan saham | Struktur pemegang saham dan persentasenya | Menentukan kendali dan kepatuhan terhadap batas asing |
| LKPM | Laporan kegiatan penanaman modal | Disampaikan kepada BKPM secara berkala |
| Sanksi | Sanksi administratif atau akibat hukum lain | Dikenakan atas pelanggaran kewajiban dan larangan |

## 4. Peta Hak, Kewajiban, Larangan, dan Sanksi

UUPM memberi hak kepada penanam modal, tetapi sekaligus membebankan kewajiban
dan tanggung jawab. Pelanggaran kewajiban Pasal 15 bermuara pada sanksi
administratif Pasal 34, sedangkan perjanjian nominee batal demi hukum
(Pasal 33 ayat (2)) dan kejahatan korporasi dalam kontrak kerja sama
mengakibatkan pengakhiran perjanjian oleh Pemerintah (Pasal 33 ayat (3)).
UUPM sendiri tidak memuat ancaman pidana khusus; tindak pidana mengikuti
undang-undang sektoral dan KUHP.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef hak fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef kewajiban fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef larangan fill:#f3e8ff,stroke:#9333ea,color:#581c87
    classDef sanksi fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold

    subgraph HAK["<span style='font-size:16px;font-weight:bold;color:#1e3a8a'>Hak penanam modal</span>"]
        direction TB
        H1["Kepastian hak, hukum,<br/>dan perlindungan<br/>Pasal 14 huruf a"]:::hak
        H2["Informasi terbuka tentang<br/>bidang usaha<br/>Pasal 14 huruf b"]:::hak
        H3["Hak pelayanan dan fasilitas<br/>Pasal 14 huruf c-d"]:::hak
        H4["Tidak dinasionalisasi kecuali<br/>dengan undang-undang<br/>Pasal 7"]:::hak
        H5["Transfer dan repatriasi<br/>dalam valuta asing<br/>Pasal 8"]:::hak
    end

    subgraph KEW["<span style='font-size:16px;font-weight:bold;color:#78350f'>Kewajiban dan tanggung jawab</span>"]
        direction TB
        K1["Tata kelola perusahaan yang baik<br/>Pasal 15 huruf a"]:::kewajiban
        K2["Tanggung jawab sosial perusahaan<br/>Pasal 15 huruf b"]:::kewajiban
        K3["Menyampaikan LKPM kepada BKPM<br/>Pasal 15 huruf c"]:::kewajiban
        K4["Menghormati budaya masyarakat<br/>dan mematuhi hukum<br/>Pasal 15 huruf d-e"]:::kewajiban
        K5["Menjamin modal dari sumber sah<br/>dan menyelesaikan kewajiban<br/>Pasal 16 huruf a-b"]:::kewajiban
        K6["Menjaga lingkungan, K3,<br/>dan persaingan sehat<br/>Pasal 16 huruf c-e"]:::kewajiban
        K7["Dana pemulihan lingkungan<br/>Pasal 17"]:::kewajiban
    end

    subgraph LAR["<span style='font-size:16px;font-weight:bold;color:#581c87'>Larangan</span>"]
        direction TB
        L1["Perjanjian nominee<br/>Pasal 33(1)"]:::larangan
        L2["Kejahatan korporasi dalam<br/>kontrak kerja sama Pemerintah<br/>Pasal 33(3)"]:::larangan
    end

    subgraph SNK["<span style='font-size:16px;font-weight:bold;color:#7f1d1d'>Akibat hukum</span>"]
        direction TB
        S1["Sanksi administratif<br/>Pasal 34(1) huruf a-d"]:::sanksi
        S2["Batal demi hukum<br/>Pasal 33(2)"]:::sanksi
        S3["Pengakhiran perjanjian<br/>atau kontrak kerja sama<br/>Pasal 33(3)"]:::sanksi
        S4["Sanksi pidana dari UU sektoral<br/>atau KUHP"]:::sanksi
    end

    K1 --> S1
    K2 --> S1
    K3 --> S1
    K4 --> S1
    K5 --> S1
    K6 --> S1
    K7 --> S1
    L1 --> S2
    L2 --> S3
    S1 -.->|"pelanggaran berat"| S4
```

### Ringkasan Hak, Kewajiban, dan Sanksi

| Kelompok | Pokok ketentuan | Pasal |
|---|---|---|
| Hak | Kepastian hak, hukum, dan perlindungan; informasi terbuka; pelayanan; fasilitas | 14 |
| Hak | Tidak dinasionalisasi kecuali dengan undang-undang; kompensasi berdasarkan harga pasar | 7 |
| Hak | Transfer dan repatriasi dalam valuta asing untuk modal, keuntungan, dividen, dan hasil likuidasi | 8 |
| Kewajiban | Tata kelola perusahaan yang baik; tanggung jawab sosial; LKPM; menghormati budaya; mematuhi hukum | 15 |
| Tanggung jawab | Modal dari sumber sah; menyelesaikan kewajiban bila menghentikan usaha; persaingan sehat; lingkungan; K3 | 16 |
| Tanggung jawab | Mengalokasikan dana pemulihan lingkungan bagi pengusahaan sumber daya alam tidak terbarukan | 17 |
| Larangan | Perjanjian atau pernyataan nominee atas kepemilikan saham | 33 ayat (1)-(2) |
| Larangan | Kejahatan korporasi berupa tindak pidana perpajakan atau penggelembungan biaya dalam kontrak kerja sama | 33 ayat (3) |
| Sanksi administratif | Peringatan tertulis, pembatasan kegiatan usaha, pembekuan kegiatan usaha atau fasilitas, pencabutan kegiatan usaha atau fasilitas | 34 ayat (1) |
| Sanksi lain | Sanksi lain sesuai ketentuan peraturan perundang-undangan, termasuk pidana dari UU sektoral | 34 ayat (3) |

## 5. Titik Temu dengan UUPT dan UU Asuransi

UUPM tidak berdiri sendiri. Ketika penanaman modal asing masuk ke sektor
perasuransian, tiga lapis aturan bertemu: UUPM menentukan kewajiban berbentuk
PT dan bidang usaha, UUPT menentukan pendirian dan tata kelola PT, sedangkan
UU Asuransi menentukan batas kepemilikan dan syarat izin usaha yang diawasi
OJK. Hak atas tanah bagi perusahaan penanaman modal mengikuti UUPA dan
ketentuan Pasal 22 UUPM.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef aturan fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef entitas fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold

    UUPM["UU Penanaman Modal<br/>Pasal 5: PMA wajib PT<br/>Pasal 12: bidang usaha<br/>Pasal 25: Perizinan Berusaha"]:::induk
    UUPT["UU Perseroan Terbatas<br/>pendirian, modal, organ,<br/>aksi korporasi"]:::aturan
    PT["PT PMA<br/>badan hukum Indonesia"]:::entitas
    UUAS["UU Asuransi<br/>Pasal 7: kepemilikan<br/>Pasal 8: izin usaha"]:::aturan
    OJK["OJK<br/>izin dan pengawasan<br/>perusahaan asuransi"]:::hasil
    UUPA["UUPA<br/>hak atas tanah"]:::aturan
    TANAH["HGU, HGB, atau Hak Pakai<br/>Pasal 22 UUPM"]:::hasil
    OSS["Perizinan Berusaha<br/>melalui OSS"]:::hasil

    UUPM -->|"wajib PT"| UUPT
    UUPT -->|"mendirikan"| PT
    UUPM -->|"Perizinan Berusaha"| OSS
    PT -->|"mengajukan"| OSS
    PT -->|"kepemilikan asing dalam batas"| UUAS
    UUAS -->|"izin usaha"| OJK
    UUPM -->|"hak atas tanah"| UUPA
    UUPA -->|"jangka waktu dan syarat"| TANAH
```

### Ringkasan Titik Temu

| Titik temu | UUPM | UUPT | UU Asuransi |
|---|---|---|---|
| Bentuk badan hukum | PMA wajib PT Indonesia (Pasal 5 ayat (2)) | Pendirian, modal, dan organ PT | Perusahaan asuransi berbentuk PT, koperasi, atau usaha bersama (Pasal 6) |
| Kepemilikan asing | Bidang usaha dan persyaratan investasi (Pasal 12) | Saham dan pengendalian (Pasal 48-55, 125) | Kepemilikan WNI atau badan hukum Indonesia, dengan batas pihak asing (Pasal 7) |
| Perizinan | Perizinan Berusaha melalui OSS (Pasal 25-26) | Legalitas badan hukum | Izin usaha dari OJK (Pasal 8-9) |
| Tanah | HGU 95 tahun, HGB 80 tahun, Hak Pakai 70 tahun (Pasal 22) | Badan hukum sebagai pemegang hak | Objek asuransi dan kepentingan yang diasuransikan |
| Pengawasan | Sanksi administratif Pasal 34 | Tanggung jawab organ dan pemegang saham | Sanksi administratif Pasal 71 dan pidana Pasal 73-80 |

## Cara Membaca Relasi

- **UUPM sebagai acuan utama** tidak menghapus undang-undang sektoral. Ia
  menetapkan kerangka umum, sedangkan UUPT, UU Asuransi, UUPA, dan UU
  Ketenagakerjaan mengisi syarat khusus sesuai sektor.
- **PMA → PT → UUPT** adalah rantai utama penanaman modal asing. Tanpa PT
  Indonesia, PMA tidak dapat memperoleh legalitas dan Perizinan Berusaha.
- **Bidang usaha → Perizinan Berusaha → fasilitas → LKPM → sanksi** adalah
  siklus kepatuhan: bidang usaha menentukan izin, izin membuka akses fasilitas,
  fasilitas menimbulkan kewajiban pelaporan, dan pelanggaran berujung sanksi.
- **Pasal 33** memiliki dua jalur akibat hukum: perjanjian nominee **batal demi
  hukum**, sedangkan kejahatan korporasi dalam kontrak kerja sama Pemerintah
  mengakibatkan **pengakhiran perjanjian atau kontrak**.
- **Sanksi UUPM bersifat administratif**. Sanksi pidana tidak diatur dalam UUPM,
  tetapi mengikuti undang-undang sektoral dan KUHP sebagaimana ditegaskan
  Pasal 34 ayat (3).
