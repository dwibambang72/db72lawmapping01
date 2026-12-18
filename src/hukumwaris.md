# Hukum Waris — Peta Relasi Sumber Hukum, Ahli Waris, Wasiat, dan Sengketa

Dokumen ini memodelkan **hubungan antarentitas dan antarkewajiban** dalam hukum
waris Indonesia. Fokusnya adalah keragaman sumber hukum dan yurisdiksi,
terbukanya waris dan golongan ahli waris menurut KUHPerdata, wasiat, hibah, dan
legitieme portie, hukum waris Islam dalam Kompilasi Hukum Islam, serta sengketa
dan akibat hukum pembagian. Rujukannya meliputi KUHPerdata Buku II, UU
Perkawinan, KHI, UU Peradilan Agama, dan hukum adat.

## 1. Sumber Hukum dan Yurisdiksi Perkara Waris

Hukum waris di Indonesia bersifat **plural**. Bagi orang yang tunduk pada
KUHPerdata, berlaku Buku II KUHPerdata, dengan UU Perkawinan sebagai rujukan
bagi harta bersama dan kedudukan anak. Bagi orang beragama Islam, berlaku
Kompilasi Hukum Islam (KHI) dan sengketa warisnya menjadi kewenangan Pengadilan
Agama (Pasal 49 huruf b UU No. 3 Tahun 2006 jo. UU No. 50 Tahun 2009). Masyarakat
hukum adat dapat merujuk pada hukum adat, sedangkan sengketa waris bagi
non-Muslim diperiksa Pengadilan Negeri.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef terkait fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a,font-weight:bold
    classDef pelaksana fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold
    classDef konstitusi fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold

    KUH["KUHPerdata Buku II<br/>Pasal 830-1130<br/>waris perdata Barat"]:::induk
    KHI["Kompilasi Hukum Islam<br/>Inpres No. 1 Tahun 1991<br/>Pasal 171-214<br/>waris Islam"]:::induk
    UUK["UU No. 1 Tahun 1974<br/>jo. UU No. 16 Tahun 2019<br/>Perkawinan<br/>harta bersama dan kedudukan anak"]:::terkait
    ADAT["Hukum adat<br/>sistem kekerabatan<br/>dan musyawarah keluarga"]:::terkait
    PN["Pengadilan Negeri<br/>sengketa waris non-Muslim<br/>dan hukum adat"]:::pelaksana
    PA["Pengadilan Agama<br/>Pasal 49 huruf b<br/>UU No. 3 Tahun 2006 jo. UU 50/2009<br/>sengketa waris orang Islam"]:::pelaksana
    UUD["UUD 1945<br/>Pasal 28D dan Pasal 28I<br/>kepastian hukum dan perlindungan"]:::konstitusi

    UUD -->|"dasar konstitusional"| KUH
    UUD -->|"kebebasan beragama"| KHI
    KUH -->|"hukum umum waris"| PN
    KHI -->|"hukum waris Islam"| PA
    UUK -.->|"harta bersama dan anak"| KHI
    ADAT -.->|"rujukan pengadilan"| PN
```

### Ringkasan Sumber Hukum dan Yurisdiksi

| Sumber hukum | Kedudukan | Pokok yang direlasikan |
|---|---|---|
| UUD 1945 Pasal 28D dan Pasal 28I | Norma konstitusional | Kepastian hukum dan kebebasan beragama |
| KUHPerdata Buku II | Hukum umum waris perdata Barat | Waris karena kematian, golongan ahli waris, wasiat, hibah, legitieme portie |
| UU No. 1 Tahun 1974 jo. UU No. 16 Tahun 2019 | Undang-undang perkawinan | Harta bersama, kedudukan anak, dan hubungan keluarga |
| Kompilasi Hukum Islam | Hukum waris bagi orang Islam | Definisi, ahli waris, bagian, wasiat, hibah, wasiat wajibah |
| UU No. 3 Tahun 2006 jo. UU No. 50 Tahun 2009 | Undang-undang Peradilan Agama | Kewenangan Pengadilan Agama atas sengketa waris orang Islam |
| Hukum adat | Hukum tidak tertulis masyarakat hukum adat | Sistem kekerabatan, musyawarah, dan pembagian menurut adat |
| Pengadilan Negeri | Peradilan umum | Sengketa waris non-Muslim dan sengketa yang merujuk hukum adat |
| Pengadilan Agama | Peradilan agama | Sengketa waris bagi orang beragama Islam |

## 2. Terbukanya Waris, Syarat, dan Golongan Ahli Waris

Waris terbuka karena **kematian** pewaris (Pasal 830 KUHPerdata). Ahli waris
adalah keluarga sedarah sah dan suami atau istri yang hidup terlama (Pasal 832),
harus ada pada saat waris terbuka (Pasal 836), dan tidak dinyatakan tidak pantas
mewaris (Pasal 838). KUHPerdata membedakan empat golongan ahli waris. Golongan I
meliputi anak dan keturunan beserta suami atau istri; golongan II meliputi orang
tua dan saudara; golongan III meliputi keluarga sedarah garis lurus ke atas
(kakek dan nenek); golongan IV meliputi keluarga sedarah garis menyamping.
Golongan yang lebih dekat menyingkirkan golongan yang lebih jauh. Bila tidak ada
ahli waris sama sekali, sisa harta jatuh ke negara (Pasal 873).

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef input fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef khusus fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold

    WARIS["Waris terbuka<br/>Pasal 830: kematian pewaris"]:::input
    SYARAT["Syarat menjadi ahli waris<br/>Pasal 832 dan 836<br/>hubungan darah atau perkawinan<br/>dan ada saat waris terbuka"]:::proses
    TIDAK["Tidak pantas mewaris<br/>Pasal 838<br/>kehilangan hak mewaris"]:::khusus
    G1["Golongan I<br/>anak dan keturunan<br/>serta suami atau istri<br/>Pasal 852 dan 852a"]:::hasil
    GANTI["Penggantian ahli waris<br/>Pasal 841<br/>oleh keturunan"]:::proses
    G2["Golongan II<br/>orang tua dan saudara<br/>Pasal 854-857"]:::hasil
    G3["Golongan III<br/>kakek dan nenek garis ke atas<br/>Pasal 853"]:::hasil
    G4["Golongan IV<br/>keluarga sedarah garis menyamping<br/>Pasal 858 dan berikutnya"]:::hasil
    NEGARA["Negara<br/>sisa harta tanpa ahli waris<br/>Pasal 873"]:::khusus

    WARIS --> SYARAT --> G1
    SYARAT -.->|"gugur"| TIDAK
    G1 -.->|"ahli waris meninggal<br/>lebih dahulu"| GANTI
    G1 -.->|"tidak ada golongan I"| G2
    G2 -.->|"tidak ada golongan II"| G3
    G3 -.->|"tidak ada golongan III"| G4
    G4 -.->|"tidak ada golongan IV"| NEGARA
```

### Ringkasan Golongan Ahli Waris

| Golongan atau syarat | Pokok ketentuan | Dasar pasal |
|---|---|---|
| Waris terbuka | Waris hanya terjadi karena kematian pewaris | 830 |
| Ahli waris | Keluarga sedarah yang sah dan suami atau istri yang hidup terlama | 832 |
| Syarat keberadaan | Ahli waris harus ada pada saat waris terbuka | 836 |
| Tidak pantas mewaris | Orang yang dinyatakan tidak pantas berdasarkan Pasal 838, antara lain karena membunuh atau mencoba membunuh pewaris | 838 |
| Penggantian | Keturunan menggantikan ahli waris yang meninggal lebih dahulu atau tidak pantas mewaris dalam garis dan bagian yang ditentukan | 841 dan berikutnya |
| Golongan I | Anak dan keturunan beserta suami atau istri yang hidup terlama; suami atau istri disamakan dengan anak sah | 852, 852a |
| Golongan II | Orang tua dan saudara pewaris beserta keturunannya | 854-857 |
| Golongan III | Keluarga sedarah dalam garis lurus ke atas, yaitu kakek dan nenek dari garis ayah maupun ibu | 853 |
| Golongan IV | Keluarga sedarah dalam garis menyamping yang lebih jauh | 858 dan berikutnya |
| Negara | Bila tidak ada ahli waris sama sekali, harta peninggalan jatuh ke negara | 873 |

## 3. Wasiat, Hibah, dan Legitieme Portie

Wasiat atau testamen adalah perbuatan hukum yang berlaku setelah pewaris
meninggal (Pasal 875 KUHPerdata). Bentuk dan syarat wasiat diatur dalam Pasal
931-940, meliputi wasiat umum, wasiat olografis, dan wasiat tertutup. Pewaris
tidak bebas sepenuhnya: **legitieme portie** adalah bagian mutlak ahli waris
garis lurus yang tidak dapat diwasiatkan (Pasal 913-914). Untuk anak, besarnya
1/2 bila hanya ada satu anak, 2/3 bila ada dua anak, dan 3/4 bila ada tiga anak
atau lebih. Wasiat atau hibah yang mengurangi legitieme portie dapat dikurangi
melalui inkorting (Pasal 920). Hibah diatur dalam Pasal 1666 dan berikutnya serta
harus dibuat dengan akta notaris (Pasal 1682). Bagi umat Islam, KHI menetapkan
batas wasiat maksimum 1/3 harta warisan (Pasal 195) dan hibah maksimum 1/3 harta
benda (Pasal 210).

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef khusus fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold
    classDef sanksi fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold

    PEWARIS["Pewaris dan harta peninggalan"]:::induk
    WAS["Wasiat atau testamen<br/>Pasal 875 KUHPerdata<br/>KHI Pasal 195: wasiat max 1/3<br/>kecuali semua ahli waris setuju"]:::proses
    BENTUK["Bentuk wasiat<br/>umum, olografis, dan tertutup<br/>Pasal 931-940"]:::proses
    HIBAH["Hibah<br/>Pasal 1666 dan berikutnya<br/>akta notaris Pasal 1682<br/>KHI Pasal 210: hibah max 1/3 harta"]:::proses
    LP["Legitime portie<br/>Pasal 913-914<br/>bagian mutlak ahli waris garis lurus<br/>1 anak 1/2, 2 anak 2/3,<br/>3 anak atau lebih 3/4"]:::khusus
    INK["Inkorting<br/>Pasal 920<br/>pengurangan wasiat atau hibah<br/>yang melanggar legitieme portie"]:::sanksi

    PEWARIS --> WAS
    PEWARIS --> HIBAH
    WAS --> BENTUK
    WAS -.->|"dibatasi"| LP
    HIBAH -.->|"dibatasi"| LP
    LP -.->|"dilanggar"| INK
```

### Ringkasan Wasiat, Hibah, dan Legitieme Portie

| Pokok | Ketentuan | Dasar pasal |
|---|---|---|
| Wasiat | Perbuatan hukum yang berlaku setelah pewaris meninggal | KUHPerdata Pasal 875 |
| Bentuk wasiat | Wasiat umum, olografis, dan tertutup dengan formalitas masing-masing | KUHPerdata Pasal 931-940 |
| Legitieme portie | Bagian mutlak ahli waris garis lurus yang tidak dapat diwasiatkan | KUHPerdata Pasal 913 |
| Besaran untuk anak | 1/2 dari bagian waris bila satu anak, 2/3 bila dua anak, 3/4 bila tiga anak atau lebih | KUHPerdata Pasal 914 |
| Inkorting | Wasiat atau hibah yang mengurangi legitieme portie dapat dikurangi berdasarkan tuntutan ahli waris | KUHPerdata Pasal 920 |
| Hibah | Perjanjian hibah diatur Pasal 1666 dan berikutnya; hibah harus dibuat dengan akta notaris | KUHPerdata Pasal 1666, 1682 |
| Wasiat menurut KHI | Wasiat dilakukan lisan atau tertulis di hadapan dua saksi atau notaris; maksimum 1/3 harta warisan kecuali semua ahli waris menyetujui; wasiat kepada ahli waris berlaku bila disetujui semua ahli waris | KHI Pasal 194-195 |
| Wasiat wajibah | Diberikan kepada anak angkat atau orang tua angkat yang tidak menerima wasiat, maksimum 1/3 | KHI Pasal 209 |
| Hibah menurut KHI | Maksimum 1/3 harta benda, dilakukan di hadapan dua saksi; hibah orang tua kepada anak dapat diperhitungkan sebagai warisan; hibah tidak dapat ditarik kembali kecuali hibah orang tua kepada anaknya; hibah saat sakit dekat kematian memerlukan persetujuan ahli waris | KHI Pasal 210-213 |

## 4. Hukum Waris Islam dalam Kompilasi Hukum Islam

KHI mengatur hukum kewarisan Islam dalam Pasal 171-214. Pewaris adalah orang
yang pada saat meninggalnya beragama Islam dan meninggalkan ahli waris serta
harta peninggalan (Pasal 171). Sebelum harta dibagi, diselesaikan biaya
pemakaman, utang, dan wasiat maksimum 1/3 (Pasal 195). Ahli waris terdiri atas
hubungan darah dan hubungan perkawinan; bagian mereka diatur dalam Pasal
176-182. Bila pembilang lebih besar daripada penyebut dilakukan **aul** (Pasal
192), sedangkan bila pembilang lebih kecil dan tidak ada asabah dilakukan
**radd** (Pasal 193). Ahli waris pengganti diatur Pasal 185, sedangkan wasiat
wajibah untuk anak angkat atau orang tua angkat diatur Pasal 209.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef input fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef khusus fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold

    PEWARIS_M["Pewaris muslim meninggal<br/>KHI Pasal 171"]:::input
    KEW["Kewajiban sebelum pembagian<br/>biaya pemakaman, utang,<br/>dan wasiat max 1/3<br/>Pasal 195"]:::proses
    HAK["Ahli waris dan bagian<br/>Pasal 174-182<br/>anak, orang tua, pasangan,<br/>dan saudara"]:::proses
    WAJIB["Wasiat wajibah<br/>Pasal 209: max 1/3<br/>untuk anak angkat atau orang tua angkat"]:::khusus
    GANTI["Ahli waris pengganti<br/>Pasal 185<br/>tidak melebihi bagian yang diganti"]:::proses
    AUL["Penyesuaian bagian<br/>Pasal 192 aul dan Pasal 193 radd"]:::proses
    BAGI["Pembagian harta warisan<br/>Pasal 183 perdamaian<br/>Pasal 188 gugatan ke Pengadilan Agama"]:::hasil

    PEWARIS_M --> KEW --> HAK --> AUL --> BAGI
    KEW -.->|"anak angkat atau orang tua angkat"| WAJIB
    HAK -.->|"ahli waris meninggal lebih dahulu"| GANTI
```

### Ringkasan Hukum Waris Islam dalam KHI

| Pokok | Ketentuan | Dasar pasal |
|---|---|---|
| Definisi | Hukum kewarisan mengatur pemindahan hak milik harta peninggalan, penentuan ahli waris, dan bagian masing-masing | 171 |
| Penghalang mewaris | Dihukum karena membunuh, mencoba membunuh, atau menganiaya berat pewaris; atau memfitnah pewaris melakukan kejahatan berat | 173 |
| Anak | Anak laki-laki dan perempuan mewaris dengan perbandingan 2:1; anak perempuan tunggal 1/2; dua anak perempuan atau lebih 2/3 | 176 |
| Ayah dan ibu | Ayah 1/3 bila tidak ada anak dan 1/6 bila ada anak; ibu 1/6 bila ada anak atau dua saudara atau lebih, dan 1/3 bila tidak ada | 177-178 |
| Duda dan janda | Duda 1/2 tanpa anak dan 1/4 dengan anak; janda 1/4 tanpa anak dan 1/8 dengan anak | 179-180 |
| Saudara seibu | Seorang saudara seibu 1/6; dua orang atau lebih bersama-sama 1/3 | 181 |
| Saudara kandung atau seayah | Saudara perempuan tunggal 1/2; dua atau lebih 2/3; saudara laki-laki dan perempuan 2:1 | 182 |
| Perdamaian | Para ahli waris dapat bersepakat melakukan perdamaian setelah menyadari bagiannya | 183 |
| Ahli waris pengganti | Ahli waris yang meninggal lebih dahulu dapat digantikan oleh anaknya; bagian pengganti tidak melebihi bagian yang diganti | 185 |
| Anak luar kawin | Mempunyai hubungan saling mewaris dengan ibunya dan keluarga pihak ibunya | 186 |
| Gugatan pembagian | Ahli waris dapat meminta pembagian; bila tidak disetujui, diajukan gugatan ke Pengadilan Agama | 188 |
| Lahan pertanian kecil | Lahan kurang dari 2 hektar dipertahankan kesatuannya untuk kepentingan bersama; bila tidak memungkinkan dapat dimiliki seorang atau lebih ahli waris dengan membayar harga kepada yang lain | 189 |
| Aul dan radd | Aul menaikkan penyebut bila pembilang lebih besar; radd membagi sisa kepada ahli waris menurut haknya bila tidak ada asabah | 192-193 |
| Wasiat wajibah | Anak angkat atau orang tua angkat yang tidak menerima wasiat diberi wasiat wajibah maksimum 1/3 | 209 |

## 5. Sengketa, Pembagian, dan Akibat Hukum

Pembagian warisan dapat dilakukan secara damai melalui musyawarah para ahli
waris (Pasal 183 KHI). Bila timbul sengketa, ahli waris dapat mengajukan
gugatan pembagian ke Pengadilan Agama bagi orang Islam (Pasal 188 KHI dan UU
Peradilan Agama) atau ke Pengadilan Negeri bagi non-Muslim. Putusan pengadilan
menetapkan ahli waris dan bagian masing-masing, lalu pembagian dilaksanakan.
Akibat hukum lain meliputi tersingkirnya ahli waris yang tidak pantas (Pasal 838
KUHPerdata; Pasal 173 KHI), pengurangan wasiat atau hibah yang melanggar
legitieme portie (Pasal 920 KUHPerdata), serta pembatasan wasiat dan hibah
menurut KHI.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef input fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold

    SENGKETA["Sengketa waris"]:::input
    DAMAI["Perdamaian dan musyawarah<br/>Pasal 183 KHI<br/>kesepakatan para ahli waris"]:::proses
    LITIGASI["Litigasi<br/>Pengadilan Agama bagi orang Islam<br/>Pasal 188 KHI dan UU Peradilan Agama<br/>Pengadilan Negeri bagi non-Muslim"]:::proses
    PUTUSAN["Putusan pengadilan<br/>menetapkan ahli waris<br/>dan bagian masing-masing"]:::proses
    BAGI["Pembagian dan penyerahan harta<br/>sesuai kesepakatan atau putusan"]:::hasil
    KEPASTIAN["Kepastian hukum<br/>pembagian mengikat para pihak<br/>dan dapat dimintakan pelaksanaan"]:::hasil

    SENGKETA --> DAMAI
    SENGKETA --> LITIGASI
    LITIGASI --> PUTUSAN --> BAGI
    DAMAI --> BAGI
    BAGI --> KEPASTIAN
```

### Ringkasan Sengketa, Pembagian, dan Akibat Hukum

| Pokok | Ketentuan | Dasar hukum |
|---|---|---|
| Perdamaian | Para ahli waris dapat bersepakat melakukan perdamaian dalam pembagian setelah menyadari bagiannya | KHI Pasal 183 |
| Gugatan pembagian | Ahli waris dapat meminta pembagian; bila salah satu tidak menyetujui, dapat mengajukan gugatan ke Pengadilan Agama | KHI Pasal 188 |
| Peradilan | Sengketa waris orang Islam diperiksa Pengadilan Agama; sengketa waris non-Muslim diperiksa Pengadilan Negeri | UU No. 3 Tahun 2006 jo. UU No. 50 Tahun 2009 Pasal 49 huruf b |
| Penghalang mewaris | Ahli waris yang tidak pantas kehilangan hak mewaris | KUHPerdata Pasal 838; KHI Pasal 173 |
| Pengurangan hibah dan wasiat | Hibah atau wasiat yang mengurangi legitieme portie dapat dikurangi melalui inkorting; wasiat dan hibah menurut KHI dibatasi maksimum 1/3 | KUHPerdata Pasal 920; KHI Pasal 195, 209, 210 |
| Penggantian | Ahli waris pengganti tidak boleh melebihi bagian ahli waris yang sederajat dengan yang diganti | KHI Pasal 185 |
| Lahan pertanian kecil | Lahan kurang dari 2 hektar dipertahankan kesatuannya; bila terpaksa dijual kepada salah seorang ahli waris, pemilik baru membayar harga sesuai bagian ahli waris lain | KHI Pasal 189 |
| Pelaksanaan putusan | Putusan yang berkekuatan hukum tetap menjadi dasar pembagian dan penyerahan harta | Hukum acara peradilan yang berlaku |

## Cara Membaca Relasi

- **Pluralisme hukum waris** terlihat dari sumber hukum dan yurisdiksinya:
  KUHPerdata Buku II menjadi rujukan umum, KHI berlaku bagi orang Islam dan
  menjadi dasar kewenangan Pengadilan Agama, sedangkan hukum adat dan Pengadilan
  Negeri menangani perkara di luar kewenangan Pengadilan Agama.
- **Pasal 830 → syarat ahli waris → golongan I sampai IV → negara** menunjukkan
  urutan prioritas. Golongan yang lebih dekat menyingkirkan golongan yang lebih
  jauh; bila tidak ada ahli waris, harta jatuh ke negara (Pasal 873).
- **Wasiat dan hibah dibatasi oleh legitieme portie**. Wasiat atau hibah yang
  melanggar bagian mutlak dapat dikurangi melalui inkorting (Pasal 920). Bagi
  umat Islam, KHI menambahkan batas maksimum 1/3 untuk wasiat, wasiat wajibah,
  dan hibah.
- **Alur KHI** menghubungkan kewajiban sebelum pembagian, penentuan bagian,
  aul dan radd, penggantian ahli waris, wasiat wajibah, serta penyelesaian
  melalui perdamaian atau gugatan ke Pengadilan Agama.
- **Sengketa waris** dapat diselesaikan secara damai atau melalui litigasi.
  Litigasi menghasilkan putusan yang menetapkan ahli waris dan bagiannya,
  sedangkan akibat hukum lain seperti penghalang mewaris dan inkorting bekerja
  sebagai koreksi terhadap pembagian yang tidak memenuhi ketentuan hukum.
