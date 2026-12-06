# Riset sebelum build — Indonesia in One Line

Tanggal riset: 6 Desember 2026. Dokumen ini ditulis sebelum `line.txt`,
`LINE.md`, dan `main.ts`. Semua bahan riset berasal dari snapshot lokal
`../indonesia-in-one-line-20261206-work/`.

## 1. Sumber, rank yang tersedia, dan batas bukti

File yang dibaca: `sol-prompt.md`, `requirements.json`, `competition.json`,
`rules-full.txt`, `rival-lines.txt`, dan `summary.txt`.

- Kompetisi: `u-rainaaprilia-indonesia-in-one-line-13ce195d`, status `open`,
  hadiah $2 untuk satu juara, tanpa biaya entri.
- Ada **1.785 submission dari 1.750 hunter unik**, bukan 1.785 orang berbeda.
  Status snapshot: 1.784 `passed`, 1 `pending`.
- `competition.json` mencatat `blindRounds.judged = 0`, `board = "hidden"`,
  `ranked = [null, null, null]`, `leaderboard.metricsWithheld = true`,
  `resultsOut = false`, dan `winner = null`. Objek submission tidak memiliki
  field rank, rate, atau verdict. **Tidak ada pemenang atau urutan rank aktual
  yang dapat dipelajari dari berkas ini.** Urutan daftar adalah urutan receipt,
  bukan leaderboard. `passed` juga bukan bukti menang di juri.
- Ketiga cutoff pada requirements dan competition cocok: 6 Des 15:00 WIB,
  7 Des 07:00 WIB, dan 7 Des 23:00 WIB (final).
- Seluruh 1.785 submission memiliki `sourceWithheld = true`. `rival-lines.txt`
  berisi hunter dan **judul publik**, bukan dump terverifikasi `entry.txt`.
  Ada **346 judul >=40 karakter** dan **1.439 judul <40 karakter**. Banyak judul
  panjang merupakan kalimat travel utuh; sebagian tetap judul teknis atau
  terpotong. Batas >=40 hanya pemisah analisis, bukan jaminan isi entri.
- Sesuai kebutuhan membaca isi, bagian 4 menyalin teks kalimat rival yang
  benar-benar tersedia secara lengkap, bukan mengandalkan nama singkat seperti
  “Bromo Dawn”. Tidak diklaim bahwa judul tersebut identik dengan artefak
  tersembunyi. Rank empiris dan isi artefak yang tidak tersedia tidak direka.

Istilah “pola pemenang” di bawah berarti **hipotesis editorial dari brief juri
dan pembacaan kalimat rival**, bukan hasil kemenangan yang sudah diamati.

## 2. Aturan yang memengaruhi pilihan

`rules-full.txt` menyatakan bahwa program menulis `/output/entry.txt`, UTF-8,
1–280 karakter dan bukan hanya spasi. Penilaian berurutan:

1. **K1:** jelas mempromosikan Indonesia melalui alam, makanan, budaya, atau orang.
2. **K2:** satu hal konkret yang bisa dilihat, dicicipi, didengar, atau dipijak.
3. **K3:** membuat perjalanan terasa dekat, mungkin, dan layak dipesan sekarang.
4. **K4:** hemat kata; setiap kata membawa informasi.
5. **K5:** suara segar dan berpengalaman, bukan slogan iklan generik.

Pasangan dimainkan dalam dua urutan, margin 1–5, tiga anchor, Swiss dan playoff.
Lebih pendek dalam byte hanya pemecah seri setelah aturan playoff; panjang
tidak menggantikan kualitas. Teks kepada juri diizinkan, tetapi tidak dipakai
karena akan mengurangi ruang untuk adegan dan pembaca wisata.

Snapshot blind-round menjelaskan bahwa penilaian menunggu ronde; hal itu lebih
spesifik daripada keterangan umum dev grading langsung di rules. Tidak ada
evaluasi juri daring atau angka win-rate yang dijalankan dalam riset ini.

## 3. Peta kepadatan sudut: seluruh 1.785 judul

Penghitungan direproduksi dengan
`python3 ../indonesia-in-one-line-20261206-work/analyze-rivals.py`.
Script mem-parsing kedua berkas lokal, memastikan semua pasangan hunter/judul
dan urutannya sama persis, lalu menghitung regex case-insensitive pada **judul
saja**. Satu judul dapat masuk beberapa kategori. Ini hitungan penyebutan
teramati, bukan estimasi isi tersembunyi atau banyaknya pesaing independen.

`L` = subset 346 judul >=40 karakter. Kategori gabungan mensyaratkan kedua
unsur hadir pada judul yang sama. Ejaan dipadankan sebagai berikut: Bromo dan
nama tempat dengan batas kata; Padang atau `Bukittinggi`/`Bukit Tinggi`;
`black-sand`/`black sand`; `satay`/`sate`; `Yogyakarta`/`Jogja`; kopi joss atau
charcoal dan coffee/cup pada judul yang sama. Regex lengkap ada di script.

| Sudut yang tampak | Semua judul | L |
| --- | ---: | ---: |
| Bromo, semua | **199** | **101** |
| Bromo + dawn/sunrise/first light/fajar/jam awal | 183 | 91 |
| Rendang, semua | **91** | **60** |
| Rendang + Padang/Bukittinggi | 37 | 24 |
| Yogyakarta/Jogja, semua | 55 | 37 |
| Komodo/Rinca/dragon | 51 | 28 |
| Satay/sate | 50 | 31 |
| Borobudur | 41 | 19 |
| Raja Ampat | 37 | 23 |
| Nasi goreng | 35 | 26 |
| Pasir hitam, semua | 33 | 23 |
| Ijen/blue fire/blue flame(s) | 32 | 9 |
| Ubud | 21 | 12 |
| Komodo/Rinca/dragon + pink/rose | 21 | 11 |
| Uluwatu | 19 | 14 |
| Lombok + pasir hitam | 10 | 7 |
| Bali + pasir hitam | 7 | 6 |
| Whale shark | 7 | 3 |
| Kelimutu | 5 | 2 |
| Lake Toba/Samosir | 4 | 4 |
| Saleh Bay | 4 | 2 |
| **Kopi joss / arang dalam kopi** | **4** | **2** |
| Banda/nutmeg/Run Island | 4 | 1 |
| Gudeg, semua | 4 | 1 |
| Yogyakarta/Jogja + klepon/gudeg | 4 | 2 |
| Toraja/tongkonan | 3 | 2 |
| Rawon | 3 | 1 |
| Dieng | 3 | 1 |
| Batur | 3 | 1 |
| Bukit Lawang | 3 | 0 |
| Klepon, semua | 2 | 1 |
| Babi guling, semua | 2 | 1 |
| Ubud + babi guling | 1 | 1 |
| Kakaban/jellyfish | 1 | 1 |
| Banjarmasin | 1 | 1 |
| Wae Rebo | 1 | 1 |
| Wakatobi | 1 | 1 |
| Belitung | 1 | 1 |
| Makassar | 1 | 0 |
| Bunaken | 1 | 0 |
| Kei Island | 1 | 0 |

Motif retoris ikut berulang: **312** judul menyebut dawn/sunrise (162 pada L),
**44** menyebut 17,000/17.000/17,508/seventeen thousand (28 L), **18** memuat
kata dare/dares (10 L), **16** return flight/ticket atau flight home/back
(13 L), **13** family/adopt (6 L), dan **7** plastic stool/chair (5 L).
Regex ini sengaja eksplisit; variasi lain di luar ejaan itu tidak dihitung.

**Kesimpulan:** Bromo paling padat dalam kategori yang dihitung; rendang,
Komodo/pasir pink, dan itinerari sunrise–makan–pantai juga memiliki banyak
contoh terbaca. Lombok pasir hitam memang berulang, tetapi tidak sepadat Bromo.
Klepon/gudeg dan babi guling ternyata relatif jarang pada snapshot ini; contoh
di brief tidak otomatis berarti sudut tersebut ramai. Kopi joss hanya 4
penyebutan teramati, meskipun kota Yogyakarta secara umum cukup ramai.

## 4. Kalimat rival yang benar-benar dibaca

Berikut **19 kutipan utuh sebagaimana tercatat di `rival-lines.txt`**, masing-
masing dengan hunter dan nomor baris sumber. Harga, waktu tempuh, jumlah,
sejarah, atau janji dalam kutipan adalah klaim pesaing, bukan fakta wisata yang
telah diverifikasi. Detail-detail tersebut tidak diwarisi ke baris final.

### A. Kalimat kuat untuk dipelajari

39:
> muhammad-adnan-zafran | The first time you taste rendang in Padang, you'll understand: Indonesia doesn't need a slogan, it needs a plane ticket and an empty stomach.

111:
> rchmn7 | A three-metre Komodo dragon lifts its head close enough to hear its tongue flick — only in Indonesia, before lunch

134:
> yoga-mertayasa | The sand on Komodo's Pink Beach really is pink, and the reef starts at your ankles — fly in before the rest of the world finds out.

344:
> galihsimanja | Indonesia serves rendang that simmers for hours in coconut milk and spice until the beef gives up — one spoonful in Padang, and you'll be checking flights before the plate is empty.

498:
> faisalridhomp | Rp5.000 kopi joss in Yogyakarta: charcoal hisses in the cup, a stranger pulls up a stool, and you are already doing the math on staying another week.

583:
> not-ironmannn | A bowl of rawon in Surabaya tastes like nowhere else on earth — black broth, slow beef, lime on the side — and the flight home is the only part of Indonesia you'll want to skip.

1034:
> wnloy | At dawn in Indonesia's Saleh Bay, you roll off the boat and a whale shark the size of a bus glides past your mask. Book the flight: the ocean doesn't do encores.

1503:
> hadi1182 | Book the flight: at 2 a.m. in Jakarta, a warung cook slides you nasi goreng still hissing off the wok.

### B. Kalimat pembanding: kuat tetapi bertumpuk atau memiliki tradeoff

48:
> newzyroo | Stand on a black-sand beach in Lombok at sunrise, salt on your skin, grilled ikan bakar smoking on the shore — Indonesia is the one flight you'll never regret booking.

55:
> tidy-heron-54 | On Rinca, a three-metre Komodo dragon crosses the trail ten steps ahead of you — $15 in, an hour by boat from Labuan Bajo, and suddenly the flight from Bali feels worth every cent.

65:
> enzootzy | Stand barefoot on a black-sand Lombok beach at sunrise while a fisherman grills the catch over coconut husks and the volcano steams behind him — that is Indonesia, and your flight leaves tomorrow.

101:
> kite | In Yogyakarta, dawn smells of gudeg from 200 street carts, and by your third plate you have already missed your flight home on purpose.

206:
> avenir-guild | Dawn in Raja Ampat — cold salt on your lips, a boatman's oar dripping silver, and a coral reef glowing forty metres below your feet.

698:
> keen-robin-54-5862 | Wake up on a boat in Raja Ampat, slip into water so clear the reef looks Photoshopped, then eat grilled fish on a beach no map bothers to name — Indonesia is the trip your group chat keeps postponing.

977:
> conglanha9 | In Tana Toraja, 1,000 metres up in Sulawesi, buffalo with horns wider than your shoulders graze beneath tongkonan roofs curved like boats

987:
> ryuxyz | At 2 a.m. on Mount Ijen, blue fire crawls out of the crater while sulfur miners pass you in the dark — by sunrise the lake below is turquoise, and the flight from Bali costs less than one night out.

1409:
> zii214 | One plate of nasi goreng eaten cross-legged on a plastic stool at 2 a.m. in Jakarta, rain hammering the warteg awning above you, will ruin every midnight snack you ever have again.

1472:
> gondartzy | Sit on a plastic stool in Yogyakarta at midnight, smoke from the sate grill in your hair, and eat skewers that cost less than the taxi that brought you.

1607:
> coral-ibis-18 | At five in the morning in Yogyakarta the street smells of fried shallots and wet stone, and by six Merapi is pink and somebody's grandmother is already selling you breakfast for a dollar.

## 5. Hipotesis pola pemenang dari pembacaan konkret

Ini penilaian editorial terhadap teks, bukan urutan rank tersembunyi:

| Contoh | Yang paling bekerja | Bagian yang dapat dikalahkan |
| --- | --- | --- |
| rchmn7, 111 | Satu hewan, satu gerakan, jarak dekat, bunyi lidah: K2 sangat langsung. | “Before lunch” membantu terasa mungkin; tindakan memesan perjalanan masih implisit. |
| yoga-mertayasa, 134 | “Reef starts at your ankles” membuat laut terasa mudah dijangkau. | “Before the rest of the world finds out” adalah pola kelangkaan iklan. |
| galihsimanja, 344 | Satu proses makanan; “beef gives up” memberi suara segar dan bayangan tekstur. | Topik rendang padat; kalimat cukup panjang dan menutup dengan formula checking flights. |
| faisalridhomp, 498 | Satu cangkir berbunyi dan interaksi manusia yang bisa dibayangkan. | Harga dan stranger/stool menambah klaim serta motif hospitality yang sudah berulang. |
| wnloy, 1034 | Satu pengalaman dengan skala jelas, posisi pembaca di air, CTA eksplisit. | Dawn dan “ocean doesn't do encores” menambah bahasa iklan; pengalaman terasa lebih menuntut daripada memesan minuman. |
| hadi1182, 1503 | Flight + kota + cook + nasi goreng berbunyi; semua bergerak dalam adegan tunggal. | Indonesia tidak disebut langsung; bergantung pada pembaca mengenal Jakarta. |

Pola yang ditiru **sebagai teknik, bukan kata-katanya**:

1. Adegan mengalahkan katalog: objek spesifik melakukan sesuatu di hadapan
   pembaca. Kata kerja seperti lifts/slides/hisses membawa gambaran lebih
   kuat daripada emerald, turquoise, paradise, dan unforgettable.
2. Keterlibatan pembaca memakai ukuran tubuh atau tindakan sederhana: ankles,
   mask, order, sip. Itu mengubah “negara jauh” menjadi satu pengalaman yang
   bisa dilakukan.
3. Tempat dan benda diterangkan untuk pengunjung pertama. Nama lokal boleh
   dipakai apabila adegannya sekaligus menjelaskan apa yang akan diterima.
4. Ajakan penerbangan bekerja setelah/bersama alasan spesifik untuk datang.
   Harga murah yang tidak dapat diverifikasi tidak diperlukan.
5. Suara segar berasal dari satu pengamatan kecil. “Your flight home is a
   mistake”, “dares you to leave”, “stay as family”, dan “17,000 islands”
   memiliki contoh berulang; mengulangnya saja bukan diferensiasi.

Sudut yang rawan tenggelam: Bromo dawn dengan valley turns gold/fog lifts,
rendang + booking return flight, dan rangkaian beberapa pulau sebelum makan
siang. Riset ini tidak memastikan jadwal perjalanan rival; cukup jelas bahwa
katalog beberapa destinasi memberi lebih dari satu pusat perhatian, sementara
K2 juri meminta satu hal konkret.

## 6. Pilihan satu sudut dan dasar lokalnya

**Sudut: memesan kopi joss di Yogyakarta, Indonesia; satu cangkir yang menjawab
dengan desis ketika arang masuk.** Objek utamanya hanya kopi, bukan rangkaian
wisata. Bunyi adalah pemicu rasa ingin hadir, dan makanan/minuman serta penjual
memenuhi promosi budaya kuliner/orang.

Keempat jejak kopi joss/arang dalam kopi yang ditemukan:

- Baris 90, `cordeliashin21`: “Midnight Kopi Joss — Indonesia Stops Being Far Away”.
- Baris 498, `faisalridhomp`: kalimat lengkap telah dikutip di bagian 4.
- Baris 906, `velt89`: “Charcoal in the Coffee”.
- Baris 984, `ikball55`: “Indonesia in one line: kopi joss”.

Baris 498 memberi dasar lokal untuk tiga detail spesifik: kopi joss,
Yogyakarta, dan arang yang mendesis di cangkir. Judul 906 menguatkan hubungan
arang–kopi sebagai tema yang benar-benar muncul. Ini bukti atas motif dalam
snapshot, bukan verifikasi lapangan. Baris final menyusun ulang adegan tersebut
dengan kata-kata sendiri, tidak mengaku sebagai kesaksian perjalanan pribadi,
dan tidak menambahkan harga, rute, durasi, nama penjual, resep, atau sejarah.

Alternatif jarang yang dipertimbangkan: Kakaban (1), Banjarmasin (1), Makassar
(1), Toraja (3), dan Banda/nutmeg/Run Island (4). Pada bahan yang tersedia,
beberapa hanya memiliki judul pendek; Toraja memiliki gambaran penuh, tetapi
perlu konteks tambahan untuk menjadi tindakan kunjungan pertama yang jelas.
Kopi joss memberi bukti kalimat lebih lengkap dan aksi sederhana “order”.
Kelangkaan sendiri bukan alasan cukup untuk memilih sudut.

## 7. Delapan kandidat, jumlah karakter, dan penilaian

Skala editorial 1–5, lebih besar lebih baik. K1–K5 mengikuti urutan brief di
bagian 2. Total /25 hanya alat ringkas; keputusan tetap mengutamakan K1 lalu
K2 lalu K3, bukan menjumlah tanpa prioritas. Skor bukan keluaran GLM/juri.
Karakter dihitung pada teks, tanpa LF akhir; semua kandidat ASCII valid UTF-8.
Data kandidat juga disimpan di `../indonesia-in-one-line-20261206-work/candidate-lines.json`.

| Kandidat | Karakter teks | K1 | K2 | K3 | K4 | K5 | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| C1 | 110 | 5 | 5 | 4 | 5 | 4 | 23 |
| C2 | 136 | 5 | 4 | 5 | 4 | 4 | 22 |
| C3 | 140 | 5 | 5 | 4 | 4 | 3 | 21 |
| C4 | 141 | 5 | 5 | 4 | 3 | 3 | 20 |
| C5 | 139 | 5 | 5 | 3 | 4 | 3 | 20 |
| C6 | 145 | 5 | 5 | 4 | 3 | 4 | 21 |
| **C7** | **128** | **5** | **5** | **5** | **5** | **4** | **24** |
| C8 | 131 | 5 | 5 | 4 | 4 | 4 | 22 |

**C1**
> Fly to Indonesia for kopi joss: in Yogyakarta, charcoal goes into your coffee and the cup answers with a hiss.

Ringkas dan terdengar; belum memberi pembaca tindakan pemesanan sejelas C7.

**C2**
> In Yogyakarta, Indonesia, a vendor drops charcoal into your coffee. You hear it before you taste it. Book the flight; ask for kopi joss.

Ada tindakan dan ajakan; “hear it” tidak menjelaskan bunyi dan kalimat tengah
bisa dipadatkan.

**C3**
> Book the flight to Indonesia. In Yogyakarta, order kopi joss: coffee with charcoal in the cup, hissing like your ordinary coffee never will.

Detail kuat, tetapi perbandingan dengan kopi biasa terasa sebagai copy iklan.

**C4**
> Indonesia's best wake-up call comes from a Yogyakarta coffee cup: a piece of charcoal goes in, a hiss comes out. Fly over; ask for kopi joss.

“Best wake-up call” menambah superlatif/klise, dan goes in/comes out bertele-tele.

**C5**
> In Yogyakarta, Indonesia, even the coffee has a soundtrack: charcoal hisses in your kopi joss. Some things deserve more than a saved photo.

Soundtrack cukup hidup, tetapi foto bukan medium untuk bunyi dan ajakan
penerbangannya terlalu implisit. Frasa charcoal hisses juga terlalu dekat
dengan kalimat sumber 498.

**C6**
> Your next coffee break could be in Indonesia: in Yogyakarta, charcoal goes into kopi joss with a hiss. Book a flight; let the office kettle wait.

Dekat dengan rutinitas pembaca; office kettle mengasumsikan jenis pekerjaan
dan menyita kata.

**C7 — dipilih**
> Book a flight to Indonesia. In Yogyakarta, order kopi joss: the vendor drops charcoal into your coffee, and the cup hisses back.

Satu tindakan manusia, satu benda, satu bunyi; instruksi perjalanan dan
pemesanan konkret, dengan personifikasi pendek “the cup hisses back”.

**C8**
> In Yogyakarta, Indonesia, charcoal lands in your coffee with a hiss. Book the flight; your next coffee break has a name: kopi joss.

Adegan jelas, tetapi “has a name” menunda instruksi memesan dan terasa lebih
sebagai slogan.

Kedelapan kandidat dibandingkan dengan seluruh 1.785 judul secara exact match;
tidak ada yang identik. Itu bukan pemeriksaan isi artefak tersembunyi.

## 8. Mengapa C7 dipilih terhadap lima kriteria

1. **Promosi jelas:** kata Indonesia eksplisit, Yogyakarta memberi tempat,
   kopi joss dan vendor memberi kuliner serta orang. Tidak bergantung pada
   pengetahuan geografi pembaca.
2. **Satu hal konkret:** arang masuk ke kopi dan cangkir mendesis. Tidak ada
   perpindahan pulau, sunrise, pantai, atau makanan lain. Pembaca mendengar
   akhir adegan, bukan hanya membaca kata “vivid”.
3. **Dekat dan dapat dilakukan:** “Book a flight” langsung menuju perjalanan;
   “order kopi joss” memberi kalimat praktis untuk kunjungan pertama. Tidak
   mensyaratkan menyelam, mendaki sebelum subuh, atau itinerary buatan.
4. **Hemat:** 128 karakter teks, **129 karakter/byte dengan satu LF akhir**.
   Dua kalimat tetap satu baris fisik. Tidak ada harga, daftar pulau,
   superlatif, atau slogan tentang pulang.
5. **Segar tetapi jujur:** “the cup hisses back” mengubah detail yang dapat
   didengar menjadi penutup kecil; tidak mengaku pernah ke sana. K5 diberi
   4/5 karena kopi joss sudah memiliki rival kuat, bukan penemuan tanpa pesaing.

C7 lebih baik daripada C1/C8 pada K3: pembaca langsung tahu apa yang dipesan.
Lebih baik daripada C2 pada K2: bunyi disebut, bukan hanya “hear it”. Terhadap
rival 498, hipotesis keunggulannya ialah negara yang eksplisit, CTA perjalanan
dan pemesanan, serta penghilangan harga dan trope stranger/stool/stay another
week. Kehangatan sosial rival itu tetap pesaing nyata; kemenangan tidak
dipastikan oleh analisis ini.

## 9. Spesifikasi build yang akan diterapkan setelah riset ini

- `line.txt` dan `LINE.md`: tepat teks C7 dan satu LF, byte-identical.
- `main.ts` dibuat sendiri, lalu direvisi dalam pesan assistant terpisah.
- Baca hanya `line.txt` di sebelah entrypoint melalui `import.meta.url`.
  Tulis Buffer yang sama ke `$MAKEFUN_OUTPUT_DIR/entry.txt`, fallback
  `./entry.txt`, dan set permission output 0644 secara eksplisit.
- Interpretasi dua instruksi output: pemeriksaan lokal meminta **stdout dan
  file** sama dengan `line.txt`; karena itu stdout hanya menyalin baris final,
  tanpa log tambahan. Stderr harus kosong.
- Uji dua proses independen dari cwd `/`, direktori output terpisah, runtime
  Node 22 lokal yang sudah tersedia, serta fallback tanpa environment variable.
- `README.md` menempatkan badge kompetisi sebagai badge pertama, kemudian
  repo/rank dan hadiah. Requirements mewajibkan badge live milik owner/repo.
  Owner tidak tercantum di bahan tugas; sesudah riset, metadata build diperiksa
  pada field `user` konfigurasi CLI GitHub lokal (tanpa membaca token atau
  menghubungi jaringan): akun terkonfigurasi `katsumitasachiko-afk`. Badge akan
  menargetkan akun itu dan nama repo `indonesia-in-one-line-20261206`.
  Ini metadata build, bukan sumber riset wisata atau pengamatan rank.
- `LICENSE` MIT dan `.makefun/owner.json` memakai wallet yang diberikan.
- Inisialisasi dan commit hanya di repo lokal setelah pemeriksaan.
