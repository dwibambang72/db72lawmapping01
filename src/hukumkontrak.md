# Hukum Kontrak — Peta Relasi Perikatan, Wanprestasi, dan Penyelesaian Sengketa

Dokumen ini memodelkan **kedudukan dan hubungan antarentitas** dalam hukum
kontrak Indonesia. Fokusnya adalah sumber-sumber hukum perikatan, syarat sah
perjanjian dan akibat cacat kehendak, prestasi dan wanprestasi, sebab-sebab
hapusnya perikatan, serta pengamanan kontrak melalui kontrak elektronik,
pengawasan klausula baku, jaminan, dan penyelesaian sengketa. Rujukan utamanya
adalah KUHPerdata Buku III yang dilengkapi KUHD dan undang-undang khusus.

## 1. Kedudukan dan Sumber Hukum Kontrak

KUHPerdata Buku III merupakan **hukum umum perikatan dan perjanjian**. Pasal
1233 menegaskan bahwa perikatan lahir dari perjanjian atau undang-undang;
Pasal 1313 merumuskan perjanjian sebagai perbuatan hukum yang melahirkan
akibat hukum bagi pihak yang melakukannya; Pasal 1338 menegaskan kekuatan
mengikat perjanjian dan kewajiban itikad baik. KUHD dan undang-undang khusus
berlaku sebagai **lex specialis** sepanjang mengatur hal tertentu, misalnya
perlindungan konsumen, kontrak elektronik, jaminan fidusia, kepailitan, dan
arbitrase.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef konstitusi fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef terkait fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a,font-weight:bold
    classDef pelaksana fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold

    UUD["UUD 1945<br/>Pasal 28D dan Pasal 33<br/>dasar kepastian hukum dan perekonomian"]:::konstitusi
    KUH["KUHPerdata Buku III<br/>Pasal 1233, 1313, 1320, 1338<br/>hukum umum perikatan dan perjanjian"]:::induk

    KUHD["KUHD<br/>lex specialis perjanjian dagang"]:::terkait
    UUPK["UU No. 8 Tahun 1999<br/>Perlindungan Konsumen<br/>Pasal 18 dan 62"]:::terkait
    ITE["UU ITE jo. UU No. 1 Tahun 2024<br/>dan PP No. 71 Tahun 2019<br/>kontrak dan transaksi elektronik"]:::terkait
    FID["UU No. 42 Tahun 1999<br/>Jaminan Fidusia<br/>Pasal 5, 11-15, 20, 23"]:::terkait
    KEP["UU No. 37 Tahun 2004<br/>Kepailitan dan PKPU<br/>Pasal 2, 8, 15, 24, 55-57"]:::terkait
    ARB["UU No. 30 Tahun 1999<br/>Arbitrase dan Alternatif<br/>Penyelesaian Sengketa"]:::pelaksana

    UUD -->|"dasar konstitusional"| KUH
    KUH -->|"perjanjian dagang khusus"| KUHD
    KUH -->|"perlindungan konsumen"| UUPK
    KUH -->|"kontrak elektronik"| ITE
    KUH -->|"jaminan kebendaan accesoir"| FID
    KUH -->|"akibat pailit atas perikatan"| KEP
    KUH -->|"sengketa di luar pengadilan"| ARB
```

### Ringkasan Kedudukan dan Fokus

| Dasar hukum | Kedudukan | Pokok yang direlasikan |
|---|---|---|
| UUD 1945 Pasal 28D dan Pasal 33 | Norma konstitusional | Kepastian hukum dan kerangka perekonomian |
| KUHPerdata Buku III | Hukum umum perikatan dan perjanjian | Perikatan, perjanjian, syarat sah, akibat, wanprestasi, hapusnya perikatan |
| KUHD | Hukum khusus perniagaan | Perjanjian dagang dan transaksi komersial khusus |
| UU No. 8 Tahun 1999 | Undang-undang perlindungan konsumen | Klausula baku, larangan klausula tertentu, dan sanksi pidana |
| UU ITE jo. UU No. 1 Tahun 2024 dan PP No. 71 Tahun 2019 | Undang-undang dan peraturan pelaksana transaksi elektronik | Pengakuan kontrak elektronik, tanda tangan elektronik, dan sistem elektronik |
| UU No. 42 Tahun 1999 | Undang-undang jaminan fidusia | Perjanjian jaminan fidusia, pendaftaran, sertifikat, dan eksekusi |
| UU No. 37 Tahun 2004 | Undang-undang kepailitan dan PKPU | Perikatan debitur pailit, harta pailit, dan kedudukan kreditor |
| UU No. 30 Tahun 1999 | Undang-undang arbitrase dan APS | Kesepakatan arbitrase, putusan arbitrase, pembatalan, dan pelaksanaan |

## 2. Syarat Sah Perjanjian dan Akibat Cacat Kehendak

Pasal 1320 KUHPerdata mensyaratkan: **sepakat** para pihak, **kecakapan**
hukum, **objek tertentu**, dan **sebab yang halal**. Dua syarat pertama disebut
syarat subjektif; dua syarat terakhir disebut syarat objektif. Cacat kehendak
menurut Pasal 1321 berupa paksaan, kekhilafan, atau penipuan. Pelanggaran
syarat subjektif melahirkan perjanjian yang **dapat dibatalkan**, sedangkan
pelanggaran syarat objektif melahirkan perjanjian yang **batal demi hukum**.
Perjanjian yang telah sah mengikat para pihak dan wajib dilaksanakan dengan
itikad baik (Pasal 1338).

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef input fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef risiko fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold
    classDef khusus fill:#f3e8ff,stroke:#9333ea,color:#581c87

    P["Perjanjian<br/>Pasal 1313 KUHPerdata"]:::input
    S["Syarat sah perjanjian<br/>Pasal 1320 KUHPerdata"]:::proses
    A["Syarat subjektif<br/>angka 1-2: sepakat dan cakap"]:::proses
    B["Syarat objektif<br/>angka 3-4: objek tertentu<br/>dan sebab yang halal"]:::proses
    CACAT["Cacat kehendak<br/>Pasal 1321: paksaan,<br/>kekhilafan, atau penipuan"]:::risiko
    D1["Tidak terpenuhi atau cacat<br/>Dapat dibatalkan"]:::risiko
    D2["Tidak terpenuhi<br/>Batal demi hukum"]:::risiko
    SAH["Semua syarat terpenuhi<br/>Perjanjian sah dan mengikat<br/>Pasal 1338: pacta sunt servanda<br/>dan kewajiban itikad baik"]:::hasil

    P --> S
    S --> A
    S --> B
    A -->|"tidak terpenuhi"| D1
    B -->|"tidak terpenuhi"| D2
    S -->|"terpenuhi"| SAH
    CACAT -.->|"menggugurkan sepakat"| A
```

### Ringkasan Syarat Sah dan Akibatnya

| Syarat atau keadaan | Pokok ketentuan | Dasar pasal | Akibat hukum |
|---|---|---|---|
| Sepakat | Pertemuan kehendak para pihak tanpa paksaan, kekhilafan, atau penipuan | 1320 angka 1, 1321 | Tidak terpenuhi atau cacat: dapat dibatalkan |
| Kecakapan | Pihak mampu melakukan perbuatan hukum; orang belum dewasa atau di bawah pengampuan dalam hal tertentu wajib memenuhi syarat | 1320 angka 2, 1329-1331 | Tidak terpenuhi: dapat dibatalkan |
| Objek tertentu | Prestasi dapat ditentukan dan merupakan barang atau perbuatan yang tertentu | 1320 angka 3 | Tidak terpenuhi: batal demi hukum |
| Sebab yang halal | Kausa tidak terlarang, tidak bertentangan dengan kesusilaan, atau ketertiban umum | 1320 angka 4, 1335-1337 | Tidak terpenuhi: batal demi hukum |
| Perjanjian sah | Mengikat sebagai undang-undang bagi para pihak dan harus dilaksanakan dengan itikad baik | 1338 | Lahirnya hak dan kewajiban kontraktual |
| Pembatalan | Diajukan kepada pengadilan oleh pihak yang berkepentingan | 1446 dan berikutnya | Perjanjian batal dan para pihak dikembalikan pada keadaan semula sepanjang dapat dilakukan |

## 3. Prestasi, Wanprestasi, dan Keadaan Memaksa

Pasal 1234 membedakan prestasi untuk **memberikan sesuatu**, **berbuat
sesuatu**, dan **tidak berbuat sesuatu**. Debitur dikatakan wanprestasi apabila
tidak memenuhi prestasi, terlambat memenuhi, atau memenuhi tetapi tidak
sebagaimana mestinya. Lalai umumnya didahului somasi (Pasal 1238). Akibatnya
debitur dapat dituntut ganti rugi berupa biaya, rugi, dan bunga (Pasal 1243
dan berikutnya), serta perjanjian dapat diputus (Pasal 1266-1267). Debitur
dibebaskan bila prestasi tidak mungkin dipenuhi karena keadaan memaksa di luar
kesalahannya (Pasal 1244-1245).

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef risiko fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold
    classDef khusus fill:#f3e8ff,stroke:#9333ea,color:#581c87

    K["Kontrak sebagai perikatan<br/>Pasal 1313, 1233, dan 1338"]:::induk
    P["Kewajiban berprestasi<br/>Pasal 1234: memberi, berbuat,<br/>atau tidak berbuat"]:::proses
    T["Prestasi terpenuhi<br/>Perikatan hapus karena pemenuhan"]:::hasil
    W["Wanprestasi<br/>Tidak memenuhi, terlambat,<br/>atau tidak sebagaimana mestinya<br/>Pasal 1239 dan 1243"]:::risiko
    SM["Somasi atau peringatan<br/>Pasal 1238"]:::proses
    F["Keadaan memaksa (force majeure)<br/>Pasal 1244-1245"]:::khusus
    B["Debitur dibebaskan<br/>atau perikatan gugur"]:::hasil
    G["Ganti rugi<br/>biaya, rugi, dan bunga<br/>Pasal 1243-1246"]:::risiko
    R["Resisi atau pemutusan perjanjian<br/>Pasal 1266-1267"]:::risiko

    K --> P
    P --> T
    P --> W
    P --> F
    SM -.->|"dasar ketentuan lalai"| W
    F --> B
    W --> G
    W --> R
```

### Ringkasan Prestasi dan Wanprestasi

| Keadaan | Pokok ketentuan | Dasar pasal | Akibat hukum |
|---|---|---|---|
| Prestasi | Memberikan sesuatu, berbuat sesuatu, atau tidak berbuat sesuatu | 1234 | Debitur wajib memenuhi sesuai isi perjanjian |
| Pemenuhan | Prestasi dipenuhi secara utuh sesuai kesepakatan | 1234, 1382 | Perikatan hapus |
| Wanprestasi | Tidak berprestasi, terlambat, atau berprestasi tidak sebagaimana mestinya | 1239, 1243 | Timbul tanggung jawab ganti rugi |
| Somasi | Peringatan tertulis atau lisan agar debitur memenuhi prestasi | 1238 | Menentukan saat debitur dinyatakan lalai |
| Ganti rugi | Biaya, rugi, dan bunga yang timbul akibat wanprestasi | 1243-1246 | Debitur membayar kerugian yang dapat diperkirakan |
| Resisi | Pemutusan perjanjian oleh pengadilan atau berdasarkan klausul | 1266-1267 | Perjanjian berakhir dan para pihak dipulihkan |
| Keadaan memaksa | Peristiwa di luar kesalahan debitur yang membuat prestasi tidak mungkin | 1244-1245 | Debitur dibebaskan atau perikatan gugur |

## 4. Hapusnya Perikatan

Pasal 1381 KUHPerdata menyebut sebab-sebab hapusnya perikatan, yaitu
pembayaran, penawaran pembayaran tunai diikuti penitipan, pembaharuan utang,
perjumpaan utang, percampuran utang, pembebasan utang, musnahnya barang,
kebatalan atau pembatalan, berlakunya syarat batal, dan lewatnya waktu.
Sebab-sebab tersebut dapat dikelompokkan menjadi pemenuhan, perubahan atau
pelepasan utang, hilangnya objek atau dasar, dan daluwarsa.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef khusus fill:#f3e8ff,stroke:#9333ea,color:#581c87

    P["Hapusnya perikatan<br/>Pasal 1381 KUHPerdata"]:::induk
    BAYAR["Pembayaran dan penitipan<br/>Pasal 1382-1409"]:::proses
    UBAH["Perubahan atau pelepasan utang<br/>novasi, kompensasi, percampuran,<br/>pembebasan utang<br/>Pasal 1413-1443"]:::proses
    HILANG["Hilangnya objek atau dasar<br/>musnahnya barang, kebatalan,<br/>syarat batal<br/>Pasal 1444-1456 dan 1253"]:::proses
    WAKTU["Daluwarsa atau lewat waktu<br/>Pasal 1946-1987"]:::proses
    L1["Prestasi terpenuhi<br/>dan utang lunas"]:::hasil
    L2["Utang beralih, berkurang,<br/>atau hapus"]:::hasil
    L3["Perikatan gugur<br/>atau tidak dapat dituntut"]:::hasil
    L4["Hak tagih tidak dapat<br/>dipaksakan di pengadilan"]:::khusus

    P --> BAYAR --> L1
    P --> UBAH --> L2
    P --> HILANG --> L3
    P --> WAKTU --> L4
```

### Ringkasan Sebab Hapusnya Perikatan

| Sebab | Pokok ketentuan | Dasar pasal | Akibat hukum |
|---|---|---|---|
| Pembayaran | Pemenuhan prestasi secara utuh kepada kreditur | 1382-1403 | Utang lunas dan perikatan hapus |
| Penawaran pembayaran tunai dan penitipan | Kreditur menolak pembayaran lalu debitur menitipkan prestasi | 1404-1409 | Pembayaran sah dan utang hapus |
| Pembaharuan utang | Perikatan lama diganti dengan perikatan baru | 1413-1424 | Perikatan lama hapus |
| Perjumpaan utang | Dua pihak saling berutang dan utang saling diperhitungkan | 1425-1435 | Utang saling hapus sampai jumlah yang sama |
| Percampuran utang | Kreditur dan debitur melebur dalam satu orang | 1436-1437 | Perikatan hapus |
| Pembebasan utang | Kreditur melepaskan hak tagihnya kepada debitur | 1438-1443 | Perikatan hapus |
| Musnahnya barang | Barang yang menjadi objek musnah atau hilang di luar kesalahan debitur | 1444-1445 | Perikatan gugur |
| Kebatalan atau pembatalan | Perjanjian dibatalkan berdasarkan permintaan pihak yang berhak | 1446-1456 | Perikatan hapus dan akibatnya dipulihkan |
| Syarat batal | Syarat batal terpenuhi | 1253, 1265-1267 | Perjanjian dipulihkan pada keadaan semula |
| Daluwarsa | Lewatnya waktu yang ditentukan undang-undang | 1946-1987 | Hak tagih tidak dapat dipaksakan |

## 5. Kontrak Elektronik, Klausula Baku, Jaminan, dan Penyelesaian Sengketa

Kontrak yang sah dapat lahir melalui media elektronik. UU ITE mengakui
informasi, dokumen, dan tanda tangan elektronik sebagai alat bukti serta
menegaskan daya mengikat kontrak elektronik (Pasal 1 angka 17, 5, 9, 11,
18-19; PP No. 71 Tahun 2019 mengatur penyelenggaraan transaksi elektronik).
Dalam kontrak konsumen, UUPK Pasal 18 melarang klausula baku yang mengalihkan
tanggung jawab pelaku usaha dan menegaskan klausula terlarang itu **batal
demi hukum**; Pasal 62 mengancam pidana. Jaminan pelaksanaan dapat dibentuk
melalui fidusia (UU No. 42 Tahun 1999), sedangkan sengketa diselesaikan melalui
peradilan, arbitrase (UU No. 30 Tahun 1999), atau kepailitan dan PKPU.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef risiko fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold
    classDef khusus fill:#f3e8ff,stroke:#9333ea,color:#581c87

    K["Kontrak<br/>Pasal 1313, 1320, 1338"]:::induk
    E["Kontrak elektronik<br/>UU ITE Pasal 1 angka 17, 5, 9, 11, 18-19<br/>PP No. 71 Tahun 2019 Pasal 46-50"]:::proses
    B["Klausula baku<br/>UU No. 8 Tahun 1999 Pasal 18<br/>dilarang dan batal demi hukum<br/>Pasal 62: pidana max 5 tahun<br/>atau denda max Rp2 miliar"]:::risiko
    J["Jaminan pelaksanaan<br/>UU No. 42 Tahun 1999 Fidusia<br/>Pasal 5, 11-15, 20, 23"]:::proses
    S["Penyelesaian sengketa<br/>UU No. 30 Tahun 1999 Arbitrase<br/>Pasal 5, 9, 11, 54, 60<br/>litigasi dan kepailitan UU 37/2004"]:::khusus

    K --> E
    K --> B
    K --> J
    K --> S
```

### Ringkasan Instrumen Pengamanan Kontrak

| Instrumen | Pokok ketentuan | Dasar hukum | Akibat hukum |
|---|---|---|---|
| Kontrak elektronik | Informasi dan dokumen elektronik sah sebagai alat bukti; kontrak elektronik mengikat para pihak; penyelenggaraan transaksi elektronik wajib memenuhi syarat | UU ITE Pasal 1 angka 17, 5, 9, 11, 18-19; PP No. 71 Tahun 2019 Pasal 46-50 | Kontrak elektronik mempunyai daya mengikat dan dapat dibuktikan di pengadilan |
| Klausula baku | Dilarang mencantumkan klausula pengalihan tanggung jawab, pembatasan hak konsumen, dan klausula lain yang dilarang Pasal 18 UUPK | UU No. 8 Tahun 1999 Pasal 18 | Klausula terlarang batal demi hukum |
| Sanksi klausula baku | Pelaku usaha yang melanggar Pasal 18 dipidana | UU No. 8 Tahun 1999 Pasal 62 | Pidana penjara paling lama 5 tahun atau denda paling banyak Rp2 miliar |
| Jaminan fidusia | Perjanjian jaminan fidusia dibuat dengan akta notaris, didaftarkan, dan lahir sertifikat jaminan fidusia | UU No. 42 Tahun 1999 Pasal 5, 11-15, 20, 23 | Kreditor memperoleh hak didahulukan dan kemudahan eksekusi |
| Arbitrase | Sengketa perdata tertentu dapat diselesaikan berdasarkan kesepakatan arbitrase; putusan final dan mengikat | UU No. 30 Tahun 1999 Pasal 5, 9, 11, 54, 60 | Putusan arbitrase mengikat dan dapat dilaksanakan |
| Pembatalan putusan arbitrase | Permohonan pembatalan diajukan ke pengadilan dalam tenggat 30 hari sejak putusan didaftarkan | UU No. 30 Tahun 1999 Pasal 70-72 | Pembatalan hanya atas alasan yang ditentukan undang-undang |
| Kepailitan dan PKPU | Debitur yang mempunyai dua kreditor atau lebih dapat dinyatakan pailit atau memperoleh penundaan kewajiban pembayaran utang | UU No. 37 Tahun 2004 Pasal 2, 8, 15, 24, 55-57 | Harta pailit disita dan kreditor memperoleh pembayaran menurut peringkat |

## Cara Membaca Relasi

- **UUD → KUHPerdata → undang-undang khusus** menunjukkan susunan sumber
  hukum kontrak: KUHPerdata Buku III adalah hukum umum, sedangkan KUHD, UUPK,
  UU ITE, UU Fidusia, UU Kepailitan, dan UU Arbitrase mengatur bidang khusus.
- **Pasal 1320 → syarat subjektif dan objektif** membedakan akibat hukum:
  syarat subjektif yang tidak terpenuhi melahirkan perjanjian yang **dapat
  dibatalkan**, sedangkan syarat objektif yang tidak terpenuhi melahirkan
  perjanjian yang **batal demi hukum**. Cacat kehendak Pasal 1321 menggugurkan
  unsur sepakat.
- **Prestasi → wanprestasi atau keadaan memaksa** memisahkan dua jalur: debitur
  yang wanprestasi menghadapi ganti rugi dan resisi, sedangkan debitur yang
  terhalang keadaan memaksa dibebaskan atau perikatannya gugur.
- **Pasal 1381** menghubungkan sebab-sebab hapusnya perikatan dengan akibat
  yang berbeda: pemenuhan melunasi utang, perubahan atau pelepasan utang
  mengubah atau menghapus utang, hilangnya objek menggugurkan perikatan, dan
  daluwarsa menghilangkan kemampuan memaksa tagihan di pengadilan.
- **Kontrak elektronik, klausula baku, jaminan, dan arbitrase** adalah empat
  instrumen pengamanan kontrak: mengakui bentuk elektronik, membatasi klausula
  baku yang merugikan konsumen, memperkuat posisi kreditor melalui jaminan,
  dan menyediakan forum penyelesaian sengketa yang final.
