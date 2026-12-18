# Hukum Pajak dan Bea Meterai — Peta Relasi Kewenangan, Kepatuhan, dan Sanksi

Dokumen ini memodelkan **hubungan antarentitas dan antarkewajiban** dalam hukum
pajak dan Bea Meterai di Indonesia. Fokusnya adalah dasar konstitusional dan
hierarki peraturan, alur administrasi KUP, pembagian pajak pusat dan pajak
daerah beserta opsen, rezim Bea Meterai, serta peta sanksi administratif dan
pidana. Rujukannya meliputi UU KUP sebagaimana diubah UU HPP, UU PPh, UU PPN,
UU HKPD, dan UU Bea Meterai.

## 1. Dasar Konstitusional dan Hierarki Peraturan Perpajakan

Pasal 23A UUD 1945 menegaskan bahwa **pajak dan pungutan lain yang bersifat
memaksa** untuk keperluan negara diatur dengan undang-undang. Asas legalitas
ini melahirkan hierarki: undang-undang mengatur jenis pajak, subjek, objek,
tarif, dan sanksi, sedangkan peraturan pemerintah dan peraturan menteri
mengatur pelaksanaan teknis. UU KUP menjadi hukum administrasi umum, UU PPh
dan UU PPN mengatur pajak pusat utama (keduanya telah diubah oleh UU HPP),
UU HKPD mengatur pajak daerah, dan UU Bea Meterai mengatur dokumen perdata.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef konstitusi fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef terkait fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a,font-weight:bold
    classDef pelaksana fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold

    UUD["UUD 1945<br/>Pasal 23A<br/>pajak dan pungutan lain diatur<br/>dengan undang-undang"]:::konstitusi

    KUP["UU KUP<br/>UU No. 6 Tahun 1983<br/>jo. UU No. 7 Tahun 2021 (HPP)<br/>administrasi dan sanksi pajak"]:::induk
    PPH["UU PPh<br/>UU No. 7 Tahun 1983<br/>jo. UU No. 7 Tahun 2021 (HPP)<br/>pajak penghasilan"]:::terkait
    PPN["UU PPN<br/>UU No. 8 Tahun 1983<br/>jo. UU No. 7 Tahun 2021 (HPP)<br/>PPN dan PPnBM"]:::terkait
    HKPD["UU No. 1 Tahun 2022<br/>Hubungan Keuangan antara<br/>Pemerintah Pusat dan Daerah<br/>pajak daerah dan retribusi"]:::terkait
    BM["UU No. 10 Tahun 2020<br/>Bea Meterai<br/>berlaku 1 Januari 2021"]:::pelaksana

    UUD -->|"asas legalitas pajak"| KUP
    UUD -->|"asas legalitas pajak"| PPH
    UUD -->|"asas legalitas pajak"| PPN
    UUD -->|"asas legalitas pungutan daerah"| HKPD
    UUD -->|"asas legalitas Bea Meterai"| BM
```

### Ringkasan Kedudukan dan Fokus

| Dasar hukum | Kedudukan | Pokok yang direlasikan |
|---|---|---|
| UUD 1945 Pasal 23A | Norma konstitusional | Pajak dan pungutan memaksa harus diatur dengan undang-undang |
| UU KUP jo. UU No. 7 Tahun 2021 | Undang-undang administrasi umum | Pendaftaran, pelaporan, pembayaran, pemeriksaan, ketetapan, keberatan, banding, penagihan, sanksi |
| UU PPh jo. UU No. 7 Tahun 2021 | Undang-undang pajak pusat | Subjek, objek, tarif, dan pemotongan pajak penghasilan |
| UU PPN jo. UU No. 7 Tahun 2021 | Undang-undang pajak pusat | PPN, PPnBM, faktur pajak, dan mekanisme kredit pajak |
| UU No. 1 Tahun 2022 (HKPD) | Undang-undang pajak daerah dan retribusi | Jenis pajak daerah, opsen, bagi hasil, retribusi, dan KUP daerah |
| UU No. 10 Tahun 2020 | Undang-undang Bea Meterai | Objek, tarif, saat terutang, pemungutan, pemeteraian kemudian, dan sanksi |
| PP dan PMK | Peraturan pelaksana | Tarif teknis, tata cara pemungutan, penilaian, dan pelaporan |

## 2. Alur Administrasi KUP: Pendaftaran sampai Banding

UU KUP mengatur siklus kepatuhan wajib pajak: pendaftaran diri untuk memperoleh
NPWP (sejak UU HPP, NIK bagi orang pribadi penduduk berfungsi sebagai NPWP),
penyampaian SPT, pembayaran pajak, pemeriksaan, penerbitan surat ketetapan,
keberatan, dan banding. Keterlambatan atau ketidakpatuhan melahirkan sanksi
administratif. Sengketa keberatan diperiksa Direktur Jenderal Pajak, sedangkan
banding diperiksa Pengadilan Pajak.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef input fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef sanksi fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold

    WAJIB["Wajib Pajak<br/>pendaftaran NPWP atau NIK<br/>Pasal 2 UU KUP jo. UU HPP"]:::input
    SPT["Pelaporan SPT<br/>Pasal 3 UU KUP"]:::proses
    BAYAR["Pembayaran pajak<br/>sesuai jatuh tempo"]:::proses
    PERIKSA["Pemeriksaan pajak<br/>Pasal 29 UU KUP<br/>untuk menguji kepatuhan"]:::proses
    SKP["Penerbitan surat ketetapan<br/>Pasal 13 SKPKB<br/>Pasal 14 STP<br/>Pasal 15 SKPKBT"]:::proses
    SANKSI["Sanksi administrasi<br/>Pasal 7 denda SPT<br/>Pasal 13 dan 15 bunga atau kenaikan<br/>Pasal 19 bunga max 24 bulan"]:::sanksi
    LUNAS["Pelunasan atau penagihan<br/>Pasal 20 Surat Paksa"]:::hasil
    KEBERATAN["Keberatan<br/>Pasal 25<br/>diajukan dalam 3 bulan"]:::proses
    BANDING["Banding ke Pengadilan Pajak<br/>Pasal 27<br/>diajukan dalam 3 bulan"]:::hasil

    WAJIB --> SPT
    SPT --> BAYAR
    SPT -.->|"terlambat atau tidak lapor"| SANKSI
    SPT -->|"dipilih untuk diperiksa"| PERIKSA
    PERIKSA --> SKP
    SKP --> LUNAS
    SKP -.->|"tidak setuju"| KEBERATAN
    KEBERATAN --> BANDING
```

### Ringkasan Alur Administrasi KUP

| Tahap | Pokok ketentuan | Dasar pasal | Akibat atau sanksi |
|---|---|---|---|
| Pendaftaran | Wajib pajak mendaftarkan diri; NIK orang pribadi penduduk berfungsi sebagai NPWP | 2 jo. UU HPP | Wajib pajak memperoleh identitas perpajakan |
| Pelaporan SPT | SPT disampaikan dalam jangka waktu yang ditentukan | 3 | Terlambat: denda Pasal 7 sebesar Rp100.000 sampai Rp1.000.000 tergantung jenis SPT |
| Pembayaran | Pajak yang terutang dibayar sebelum jatuh tempo | 9 dan berikutnya | Kurang bayar menimbulkan bunga atau ketetapan |
| Pemeriksaan | Pemeriksaan untuk menguji kepatuhan atau tujuan lain | 29 dan berikutnya | Menjadi dasar penerbitan ketetapan |
| SKPKB, STP, SKPKBT | Diterbitkan dalam jangka waktu 5 tahun; SKPKBT dikenai kenaikan 100 persen kecuali kondisi tertentu | 13, 14, 15 | Timbul kewajiban membayar kekurangan pajak dan sanksi |
| Bunga | Dihitung sejak jatuh tempo sampai pembayaran atau penerbitan STP, maksimum 24 bulan | 19 | Menambah jumlah pajak yang masih harus dibayar |
| Keberatan | Diajukan tertulis kepada Direktur Jenderal Pajak dalam 3 bulan | 25 | Diputus melalui Surat Keputusan Keberatan |
| Banding | Diajukan ke Pengadilan Pajak dalam 3 bulan sejak keputusan keberatan diterima | 27 | Putusan Pengadilan Pajak bersifat final |
| Penagihan | Surat Paksa diterbitkan bila utang pajak tidak dibayar sesuai jangka waktu | 20 | Dilakukan penagihan aktif |

## 3. Pajak Pusat, Pajak Daerah, dan Opsen

UU No. 1 Tahun 2022 tentang HKPD menggantikan UU PDRD. Pasal 4 ayat (1)
menetapkan tujuh jenis **pajak provinsi**, sedangkan Pasal 4 ayat (2)
menetapkan sembilan jenis **pajak kabupaten/kota**. Pasal 5 membedakan
pemungutan berdasarkan penetapan kepala daerah dan perhitungan sendiri wajib
pajak. Pasal 6 melarang daerah memungut jenis pajak di luar daftar tersebut.
Opsen dikenakan atas pajak terutang PKB, BBNKB, dan Pajak MBLB dengan tarif
masing-masing 66 persen, 66 persen, dan 25 persen (Pasal 81-84).

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef konstitusi fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef induk fill:#1e3a8a,stroke:#1e3a8a,color:#ffffff,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef terkait fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef khusus fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold

    ROOT["Sistem pajak nasional<br/>UUD 1945 Pasal 23A"]:::konstitusi
    PUSAT["Pajak pusat<br/>PPh, PPN dan PPnBM, Bea Meterai<br/>dipungut pemerintah pusat"]:::terkait
    DAERAH["Pajak daerah<br/>Pasal 4-6 UU HKPD<br/>jenis tertutup dan diatur Perda"]:::induk
    PROV["7 pajak provinsi<br/>PKB, BBNKB, PAB, PBBKB,<br/>PAP, Pajak Rokok, Opsen MBLB"]:::proses
    KOTA["9 pajak kabupaten/kota<br/>PBB-P2, BPHTB, PBJT, Reklame,<br/>PAT, MBLB, Sarang Burung Walet,<br/>Opsen PKB, Opsen BBNKB"]:::proses
    OPSEN["Opsen Pasal 81-84<br/>Opsen PKB 66 persen<br/>Opsen BBNKB 66 persen<br/>Opsen MBLB 25 persen<br/>dipungut bersamaan pajak pokoknya"]:::khusus

    ROOT --> PUSAT
    ROOT --> DAERAH
    DAERAH --> PROV
    DAERAH --> KOTA
    PROV -.->|"pajak pokok"| OPSEN
    KOTA -.->|"pajak pokok"| OPSEN
```

### Ringkasan Pembagian Pajak Pusat dan Daerah

| Kelompok | Jenis atau pokok ketentuan | Dasar hukum |
|---|---|---|
| Pajak pusat | PPh, PPN dan PPnBM, Bea Meterai, serta pungutan pusat lain | UU PPh, UU PPN, UU Bea Meterai |
| Pajak provinsi | PKB, BBNKB, PAB, PBBKB, PAP, Pajak Rokok, Opsen Pajak MBLB | UU HKPD Pasal 4 ayat (1) |
| Pajak kabupaten/kota | PBB-P2, BPHTB, PBJT, Pajak Reklame, PAT, Pajak MBLB, Pajak Sarang Burung Walet, Opsen PKB, Opsen BBNKB | UU HKPD Pasal 4 ayat (2) |
| Cara pemungutan | Penetapan kepala daerah untuk PKB, BBNKB, PAB, PAP, PBB-P2, Reklame, PAT, Opsen PKB, Opsen BBNKB; perhitungan sendiri wajib pajak untuk PBBKB, Pajak Rokok, Opsen MBLB, BPHTB, PBJT, Pajak MBLB, Sarang Burung Walet | UU HKPD Pasal 5 |
| Larangan | Daerah dilarang memungut pajak selain jenis yang ditetapkan Pasal 4 | UU HKPD Pasal 6 |
| Opsen | Dikenakan atas PKB, BBNKB, dan Pajak MBLB; tarif Opsen PKB 66 persen, Opsen BBNKB 66 persen, Opsen MBLB 25 persen; dipungut bersamaan dengan pajak pokok | UU HKPD Pasal 81-84 |
| Bagi hasil | Pemerintah pusat dan daerah membagi hasil penerimaan pajak tertentu | UU HKPD Pasal 85 |
| Retribusi dan KUP daerah | Retribusi diatur Pasal 87-93; Perda, KUP daerah, serta keringanan, pengurangan, dan pembebasan diatur Pasal 94-96 | UU HKPD Pasal 87-96 |

## 4. Bea Meterai: Objek, Tarif, Pemungutan, dan Pelunasan

UU No. 10 Tahun 2020 mengatur Bea Meterai atas dokumen perdata dan dokumen
yang digunakan sebagai alat bukti di pengadilan (Pasal 3). Bea Meterai dikenakan
satu kali untuk setiap dokumen dengan tarif tetap Rp10.000 (Pasal 4-5). Saat
terutang ditentukan berdasarkan jenis dokumen (Pasal 8), dan pihak yang
terutang adalah pihak yang menerima atau mengajukan dokumen sesuai Pasal 9.
Pemungutan dapat dilakukan pemungut Bea Meterai (Pasal 10-11), sedangkan
dokumen yang belum dipenuhi dapat dipenuhi melalui pemeteraian kemudian
(Pasal 17-19).

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart TB
    classDef input fill:#fef3c7,stroke:#d97706,color:#78350f,font-weight:bold
    classDef proses fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    classDef hasil fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef risiko fill:#fee2e2,stroke:#ef4444,color:#7f1d1d,font-weight:bold
    classDef khusus fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold

    OBJEK["Objek Bea Meterai<br/>Pasal 3: dokumen perdata<br/>dan alat bukti pengadilan"]:::input
    PENGECUALIAN["Pengecualian<br/>Pasal 7"]:::hasil
    TARIF["Pengenaan dan tarif<br/>Pasal 4-5: satu kali per dokumen<br/>tarif tetap Rp10.000"]:::proses
    TERUTANG["Saat terutang<br/>Pasal 8"]:::proses
    PIHAK["Pihak terutang<br/>Pasal 9"]:::proses
    BAYAR["Pembayaran dan pemungutan<br/>Pasal 10-12"]:::proses
    KEMUDIAN["Pemeteraian kemudian<br/>Pasal 17-19<br/>sanksi 100 persen Pasal 18 ayat (2)"]:::risiko
    KEDALUWARSA["Kedaluwarsa penetapan<br/>Pasal 23: 5 tahun"]:::khusus

    OBJEK --> TARIF --> TERUTANG --> PIHAK --> BAYAR
    OBJEK -.-> PENGECUALIAN
    BAYAR -.->|"belum dipenuhi"| KEMUDIAN
    KEMUDIAN -.->|"batas waktu"| KEDALUWARSA
```

### Ringkasan Rezim Bea Meterai

| Pokok | Ketentuan | Dasar pasal |
|---|---|---|
| Objek | Dokumen perdata berupa surat perjanjian, keterangan, atau pernyataan beserta rangkap; akta notaris beserta grosse, salinan, dan kutipan; akta PPAT beserta salinan dan kutipan; surat berharga; dokumen transaksi surat berharga; dokumen lelang; dokumen nominal di atas Rp5 juta yang menyatakan penerimaan uang atau pelunasan utang; dokumen lain per PP; serta dokumen alat bukti pengadilan | 3 |
| Pengecualian | Dokumen-dokumen yang dikecualikan sebagaimana diatur Pasal 7 | 7 |
| Pengenaan | Dikenakan satu kali untuk setiap dokumen | 4 |
| Tarif | Tarif tetap Rp10.000 per dokumen | 5 |
| Saat terutang | Dokumen ditandatangani, selesai dibuat, diserahkan, diajukan ke pengadilan, atau digunakan di luar negeri sesuai jenisnya | 8 |
| Pihak terutang | Dokumen sepihak oleh penerima; dokumen dua pihak atau lebih oleh masing-masing pihak; surat berharga oleh penerbit; alat bukti pengadilan oleh pihak yang mengajukan; dokumen luar negeri oleh pihak yang menerima manfaat | 9 |
| Pemungut | Pemungut wajib memungut, menyetor, dan melapor; kekurangan dikenai sanksi 100 persen | 10-11 |
| Pembayaran | Dibayar melalui meterai atau cara lain yang ditentukan | 12 |
| Pemeteraian kemudian | Untuk dokumen yang belum atau kurang dibayar dan alat bukti pengadilan; dokumen belum dibayar dikenai sanksi 100 persen; penetapan melalui surat ketetapan pajak | 17-19 |
| Larangan pejabat | Pejabat dilarang menerima, mempertimbangkan, atau menyimpan dokumen yang tidak memenuhi ketentuan | 21 |
| Kedaluwarsa | Penetapan Bea Meterai yang terutang kedaluwarsa setelah 5 tahun | 23 |
| Mulai berlaku | Berlaku sejak 1 Januari 2021 | 32 |

## 5. Peta Sanksi dan Akibat Hukum

Pelanggaran kewajiban perpajakan dan Bea Meterai melahirkan dua jalur sanksi:
**administratif** yang dijatuhkan melalui surat ketetapan atau surat tagihan,
dan **pidana** yang dijatuhkan melalui putusan pengadilan. Sanksi administrasi
KUP meliputi denda SPT, bunga, dan kenaikan; sanksi pidana dibedakan menurut
unsur kealpaan, kesengajaan, penerbitan faktur fiktif, dan perbuatan
menghalangi penyidikan. Bea Meterai mengenal sanksi administratif 100 persen
dan pidana terhadap pelanggaran pengenaan serta pemungutan.

```mermaid
%%{init: {"layout": "elk"}}%%
flowchart LR
    classDef sumber fill:#f8fafc,stroke:#64748b,color:#0f172a,font-weight:bold
    classDef adm fill:#dcfce7,stroke:#16a34a,color:#14532d,font-weight:bold
    classDef pidana fill:#f3e8ff,stroke:#9333ea,color:#581c87,font-weight:bold

    PELANGGARAN["Pelanggaran kewajiban<br/>perpajakan dan Bea Meterai"]:::sumber
    ADM_KUP["Sanksi administrasi KUP<br/>Pasal 7: denda SPT Rp100.000-Rp1.000.000<br/>Pasal 13-15: SKPKB, STP, SKPKBT,<br/>bunga, dan kenaikan 100 persen<br/>Pasal 19: bunga max 24 bulan"]:::adm
    PID_KUP["Sanksi pidana KUP<br/>Pasal 38: kealpaan, denda 1-2 kali atau<br/>kurungan 3 bulan-1 tahun<br/>Pasal 39: sengaja, penjara 6 bulan-6 tahun,<br/>denda 2-4 kali<br/>Pasal 39A: faktur fiktif, penjara 2-6 tahun,<br/>denda 2-6 kali<br/>Pasal 41A-41B: pidana ringan dan<br/>menghalangi penyidikan"]:::pidana
    ADM_BM["Sanksi administrasi Bea Meterai<br/>Pasal 11 ayat (3): pemungut tidak memungut<br/>atau menyetor, sanksi 100 persen<br/>Pasal 18 ayat (2): pemeteraian kemudian,<br/>sanksi 100 persen<br/>Pasal 19 dan 23: penetapan dan kedaluwarsa 5 tahun"]:::adm
    PID_BM["Sanksi pidana Bea Meterai<br/>Pasal 24-25: penjara max 7 tahun,<br/>denda max Rp500 juta<br/>Pasal 26: penjara max 3 tahun,<br/>denda max Rp200 juta"]:::pidana

    PELANGGARAN --> ADM_KUP
    PELANGGARAN --> PID_KUP
    PELANGGARAN --> ADM_BM
    PELANGGARAN --> PID_BM
```

### Ringkasan Sanksi dan Akibat Hukum

| Regime | Jenis sanksi | Pokok ketentuan | Dasar pasal |
|---|---|---|---|
| KUP | Administrasi | Denda SPT Masa PPN Rp500.000, SPT Masa lainnya Rp100.000, SPT Tahunan badan Rp1.000.000, SPT Tahunan orang pribadi Rp100.000 | 7 |
| KUP | Administrasi | SKPKB dan SKPKBT disertai bunga atau kenaikan; SKPKBT dikenai kenaikan 100 persen kecuali terdapat keterangan tertulis sebelum pemeriksaan | 13, 15 |
| KUP | Administrasi | Bunga atas kekurangan pembayaran, maksimum 24 bulan | 19 |
| KUP | Administrasi | Pemeriksaan bukti permulaan dan penyidikan oleh PPNS Direktorat Jenderal Pajak | 43A, 44 |
| KUP | Pidana | Kealpaan: denda 1 sampai 2 kali pajak terutang atau kurungan 3 bulan sampai 1 tahun | 38 |
| KUP | Pidana | Kesengajaan: penjara 6 bulan sampai 6 tahun dan denda 2 sampai 4 kali pajak terutang | 39 |
| KUP | Pidana | Penerbitan faktur pajak fiktif: penjara 2 sampai 6 tahun dan denda 2 sampai 6 kali | 39A |
| KUP | Pidana | Tidak memberi keterangan atau bukti: kurungan maksimum 1 tahun dan denda maksimum Rp25 juta | 41A |
| KUP | Pidana | Menghalangi penyidikan: penjara maksimum 3 tahun dan denda maksimum Rp75 juta | 41B |
| Bea Meterai | Administrasi | Pemungut yang tidak memungut atau tidak menyetor dikenai kekurangan ditambah sanksi 100 persen | 11 ayat (3) |
| Bea Meterai | Administrasi | Pemeteraian kemudian atas dokumen belum dibayar dikenai sanksi 100 persen; penetapan melalui surat ketetapan pajak | 18 ayat (2), 19 |
| Bea Meterai | Pidana | Pelanggaran ketentuan pengenaan dan pemungutan: penjara maksimum 7 tahun dan denda maksimum Rp500 juta | 24-25 |
| Bea Meterai | Pidana | Pelanggaran tertentu lainnya: penjara maksimum 3 tahun dan denda maksimum Rp200 juta | 26 |

## Cara Membaca Relasi

- **UUD 1945 Pasal 23A → undang-undang pajak** menunjukkan asas legalitas:
  tidak ada pajak tanpa undang-undang. UU KUP menjadi hukum administrasi umum,
  sedangkan UU PPh, UU PPN, UU HKPD, dan UU Bea Meterai mengatur objek
  pungutan masing-masing.
- **Alur KUP** memperlihatkan bahwa kepatuhan dimulai dari pendaftaran dan
  pelaporan, berlanjut ke pembayaran. Ketidakpatuhan dapat melahirkan sanksi
  administratif, pemeriksaan, surat ketetapan, keberatan, hingga banding.
- **Pajak pusat dan pajak daerah** dipisahkan oleh jenis dan kewenangan
  pemungutnya. UU HKPD membatasi jenis pajak daerah secara tertutup; opsen
  bukan pajak baru yang berdiri sendiri, melainkan pungutan tambahan atas
  pajak pokok tertentu yang dipungut bersamaan.
- **Bea Meterai** melekat pada dokumen, bukan pada peristiwa ekonomi semata.
  Pengenaannya satu kali per dokumen dengan tarif tetap, sedangkan saat
  terutang dan pihak yang terutang bergantung pada jenis dokumen.
- **Jalur sanksi** dibedakan antara administratif dan pidana. Sanksi
  administratif dimaksudkan memulihkan penerimaan negara, sedangkan sanksi
  pidana menandai pelanggaran berat, terutama kesengajaan, faktur fiktif, dan
  penghalangan penyidikan.
