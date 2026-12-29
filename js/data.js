/* ==========================================================
   Petualangan Pasar Nusantara — Data Kurikulum & SVG
   Bahasa Indonesia & Matematika Kelas 4 SD
   ========================================================== */

const PASAR_DATA = {
  avatars: [
    { id: "ayla", name: "Ayla", skin: "#f4c29f", hair: "#2b1d16", shirt: "#e05a47", accent: "#ffd166", isGirl: true },
    { id: "bima", name: "Bima", skin: "#e5a97c", hair: "#211610", shirt: "#2c7da0", accent: "#ffca3a", isGirl: false },
    { id: "dewi", name: "Dewi", skin: "#f1be98", hair: "#36241b", shirt: "#238c5b", accent: "#f4a261", isGirl: true },
    { id: "raka", name: "Raka", skin: "#dfa073", hair: "#1f1510", shirt: "#d97706", accent: "#a8dadc", isGirl: false }
  ],

  denominations: [
    { value: 1000, label: "Rp1.000", sub: "Seribu", cls: "denom-1000" },
    { value: 2000, label: "Rp2.000", sub: "Dua ribu", cls: "denom-2000" },
    { value: 5000, label: "Rp5.000", sub: "Lima ribu", cls: "denom-5000" },
    { value: 10000, label: "Rp10.000", sub: "Sepuluh ribu", cls: "denom-10000" },
    { value: 20000, label: "Rp20.000", sub: "Dua puluh ribu", cls: "denom-20000" },
    { value: 50000, label: "Rp50.000", sub: "Lima puluh ribu", cls: "denom-50000" }
  ],

  stalls: [
    {
      id: "buah",
      name: "Kios Buah & Sayur",
      merchant: "Bu Sari",
      level: "Level 1 • Mudah",
      color: "#238c5b",
      goods: "🥬 Bayam • 🍊 Jeruk • 🥭 Mangga • 🍎 Apel",
      avatar: { skin: "#ecc09d", hair: "#2c1d16", shirt: "#238c5b", accent: "#f5a623", apron: "#fff4d9", scarf: "#f5a623" }
    },
    {
      id: "sembako",
      name: "Kios Sembako",
      merchant: "Pak Budi",
      level: "Level 2 • Sedang",
      color: "#1f6fb2",
      goods: "🍚 Beras • 🛢️ Minyak • 🧂 Gula • 🥚 Telur",
      avatar: { skin: "#dda277", hair: "#2c221d", shirt: "#1f6fb2", accent: "#ffd166", apron: "#eef6ff", hat: "#8b5a2b" }
    },
    {
      id: "jajanan",
      name: "Kios Jajanan Pasar",
      merchant: "Mbak Rina",
      level: "Level 3 • Menantang",
      color: "#d94e34",
      goods: "🍡 Klepon • 🍙 Lemper • 🧋 Es Cendol • 🧁 Kue Lumpur",
      avatar: { skin: "#f4c7a3", hair: "#362016", shirt: "#d94e34", accent: "#ffe08a", apron: "#fff5ee", scarf: "#ffe08a" }
    },
    {
      id: "rempah",
      name: "Kios Rempah & Lauk",
      merchant: "Pak Joko",
      level: "Level 4 • Jagoan Pasar",
      color: "#b06514",
      goods: "🐟 Ikan Nila • 🫚 Jahe • 🧄 Bawang • 🌶️ Bumbu Dapur",
      avatar: { skin: "#d99d72", hair: "#3b302a", shirt: "#b06514", accent: "#ffdd99", apron: "#fff6e5", hat: "#5c3a21" }
    }
  ],

  /* ----------------------------------------------------------------
     24 MISI TERKURASI (12 Bahasa Indonesia + 12 Matematika)
     Mode 'mixed' menampilkan 12 misi dengan flag featured: true
       -> tepat 6 Bahasa Indonesia + 6 Matematika (3 misi per kios)
     Mode 'bi' menampilkan seluruh 12 misi Bahasa Indonesia (3 per kios)
     Mode 'mtk' menampilkan seluruh 12 misi Matematika (3 per kios)
     ---------------------------------------------------------------- */
  missions: [
    // ==================== KIOS 1: BU SARI (BUAH & SAYUR) ====================
    {
      id: "bi-1-1",
      stallId: "buah",
      subject: "bi",
      type: "quiz",
      featured: true,
      dialogue: "Selamat pagi! Pembeli baru saja bertanya tentang harga bayam. Bantu saya melengkapi kalimatnya ya!",
      question: "Tanda baca yang paling tepat untuk akhir kalimat berikut adalah:\n\"Berapa harga satu ikat bayam ini, Bu___\"",
      hint: "Kalimat yang diawali kata 'Berapa' bertujuan untuk menanyakan sesuatu.",
      options: [". (titik)", ", (koma)", "? (tanda tanya)", "! (tanda seru)"],
      answer: 2,
      explanation: "Kalimat tanya selalu diakhiri dengan tanda tanya (?). Kata tanya seperti 'berapa', 'apa', 'siapa', dan 'di mana' digunakan untuk menanyakan informasi.",
      rewardItem: "🥬 1 Ikat Bayam Segar"
    },
    {
      id: "bi-1-2",
      stallId: "buah",
      subject: "bi",
      type: "quiz",
      featured: false,
      dialogue: "Hari ini buah jeruk di kiosku baru datang dari kebun!",
      passage: "\"Jeruk di kios Bu Sari rasanya manis dan kondisinya masih sangat segar.\"",
      question: "Apa arti atau persamaan kata (sinonim) dari kata \"segar\" pada kalimat tersebut?",
      hint: "Lawan kata 'segar' adalah layu atau busuk. Pilih kata yang maknanya paling dekat!",
      options: ["Layu", "Baru dan sehat", "Pahit", "Kering"],
      answer: 1,
      explanation: "Sinonim adalah kata yang memiliki makna sama atau mirip. Kata 'segar' untuk buah dan sayur bermakna baru dipetik dan masih baik/sehat.",
      rewardItem: "🍊 2 Buah Jeruk Manis"
    },
    {
      id: "bi-1-3",
      stallId: "buah",
      subject: "bi",
      type: "arrange",
      featured: true,
      dialogue: "Kartu kalimat di papan kiosku tertukar semua! Yuk susun menjadi kalimat aktif yang rapi.",
      question: "Susun potongan kata berikut menjadi kalimat aktif (S-P-O-K) yang benar:",
      hint: "Mulailah dari subjek (pelaku), lalu kata kerja berawalan me-, objek, dan keterangan tempat.",
      tokens: ["Bu Sari", "menjual", "mangga manis", "di pasar."],
      explanation: "Susunan yang benar adalah: \"Bu Sari (S) menjual (P) mangga manis (O) di pasar (K).\" Awalan me- pada 'menjual' menandakan kalimat aktif.",
      rewardItem: "🥭 1 Buah Mangga Harum"
    },
    {
      id: "mtk-1-1",
      stallId: "buah",
      subject: "mtk",
      type: "shopping",
      featured: true,
      dialogue: "Ini belanjaan pilihanmu hari ini. Yuk hitung totalnya lalu tekan uang Rupiah yang pas untuk membayar!",
      question: "Bayarlah total belanjaan berikut dengan uang yang PAS:",
      hint: "Hitung dulu 2 × Rp3.000 = Rp6.000, lalu tambahkan dengan Rp14.000.",
      items: [
        { emoji: "🥬", name: "2 ikat bayam (@Rp3.000)", price: 6000 },
        { emoji: "🍊", name: "1 kg jeruk manis", price: 14000 }
      ],
      targetAmount: 20000,
      actionLabel: "Bayar Sekarang",
      explanation: "2 ikat bayam = 2 × Rp3.000 = Rp6.000. Ditambah 1 kg jeruk Rp14.000, totalnya adalah Rp6.000 + Rp14.000 = Rp20.000.",
      rewardItem: "🛍️ Paket Sayur & Jeruk"
    },
    {
      id: "mtk-1-2",
      stallId: "buah",
      subject: "mtk",
      type: "quiz",
      featured: false,
      dialogue: "Ada pembeli yang ingin membeli apel sekaligus pisang. Tolong bantu hitung total harganya!",
      question: "Harga 1 kg apel adalah Rp28.000 dan harga 1 kg pisang adalah Rp15.000. Berapa total harga keduanya?",
      hint: "Jumlahkan ribuannya: 28 + 15 = ?",
      options: ["Rp33.000", "Rp42.000", "Rp43.000", "Rp45.000"],
      answer: 2,
      explanation: "Rp28.000 + Rp15.000 = Rp43.000. (28 + 10 = 38, lalu 38 + 5 = 43).",
      rewardItem: "🍎 1 kg Apel & Pisang"
    },
    {
      id: "mtk-1-3",
      stallId: "buah",
      subject: "mtk",
      type: "arrange",
      featured: false,
      dialogue: "Yuk rapikan label harga di rak buah dari harga yang paling murah sampai paling mahal!",
      question: "Urutkan harga buah berikut dari yang TERMURAH ke TERMAHAL:",
      hint: "Bandingkan angka ribuan di depan tanda titik: 8, 12, 15, dan 22.",
      tokens: ["Rp8.000", "Rp12.500", "Rp15.000", "Rp22.000"],
      explanation: "Urutan dari yang terkecil ke terbesar adalah Rp8.000 < Rp12.500 < Rp15.000 < Rp22.000.",
      rewardItem: "🍌 1 Sisir Pisang Kepok"
    },

    // ==================== KIOS 2: PAK BUDI (SEMBAKO) ====================
    {
      id: "bi-2-1",
      stallId: "sembako",
      subject: "bi",
      type: "quiz",
      featured: true,
      dialogue: "Baca catatan singkat tentang kios sembako saya, lalu temukan gagasan pokoknya ya!",
      passage: "Setiap pagi, Kios Pak Budi ramai dikunjungi warga. Pak Budi menjual beras pulen, minyak goreng, gula pasir, dan telur ayam. Semua barang ditata rapi di rak kayu agar mudah dicari pembeli.",
      question: "Apa gagasan pokok (ide utama) dari paragraf tersebut?",
      hint: "Gagasan pokok biasanya terdapat di kalimat utama (awal paragraf) yang menjelaskan inti seluruh cerita.",
      options: [
        "Kios Pak Budi ramai dikunjungi warga setiap pagi.",
        "Telur ayam dijual dengan harga murah.",
        "Rak kayu di pasar berwarna cokelat.",
        "Warga hanya membeli gula pasir saja."
      ],
      answer: 0,
      explanation: "Kalimat pertama adalah kalimat utama yang mencakup isi paragraf, yaitu keramaian Kios Pak Budi setiap pagi. Kalimat selanjutnya adalah kalimat penjelas.",
      rewardItem: "🍚 1 kg Beras Pulen"
    },
    {
      id: "bi-2-2",
      stallId: "sembako",
      subject: "bi",
      type: "quiz",
      featured: false,
      dialogue: "Saya ingin mencetak spanduk daftar harga menggunakan bahasa Indonesia yang baku.",
      question: "Manakah penulisan KATA BAKU yang benar di bawah ini?",
      hint: "Ingat penulisan resmi dalam KBBI: bukan 'cabe', 'telor', atau 'goring'.",
      options: ["cabe", "cabai", "telor", "minyak goring"],
      answer: 1,
      explanation: "Bentuk baku yang benar menurut KBBI adalah 'cabai' (bukan cabe), 'telur' (bukan telor), dan 'minyak goreng' (bukan goring).",
      rewardItem: "🌶️ 1 Kantong Cabai Merah"
    },
    {
      id: "bi-2-3",
      stallId: "sembako",
      subject: "bi",
      type: "arrange",
      featured: false,
      dialogue: "Susun catatan belanja ini supaya menjadi kalimat efektif yang mudah dipahami!",
      question: "Susun potongan kata berikut menjadi kalimat efektif yang benar:",
      hint: "Subjek (pelaku) + kata kerja + benda yang dibeli + keterangan tempat.",
      tokens: ["Ibu membeli", "dua kilogram beras", "di kios", "Pak Budi."],
      explanation: "Kalimat efektif yang padu adalah: \"Ibu membeli dua kilogram beras di kios Pak Budi.\"",
      rewardItem: "🧂 1 Bungkus Garam Beryodium"
    },
    {
      id: "mtk-2-1",
      stallId: "sembako",
      subject: "mtk",
      type: "shopping",
      featured: true,
      dialogue: "Seorang ibu membeli gula dan minyak, lalu membayar pakai uang Rp50.000. Bantu hitung KEMBALIANNYA ya!",
      question: "Susun uang KEMBALIAN yang tepat untuk Ibu:",
      hint: "Total belanja = Rp16.000 + Rp18.000 = Rp34.000. Lalu hitung Rp50.000 − Rp34.000.",
      items: [
        { emoji: "🧂", name: "1 kg gula pasir", price: 16000 },
        { emoji: "🛢️", name: "1 liter minyak goreng", price: 18000 }
      ],
      extraNote: "Uang dibayar Ibu: Rp50.000 • Hitung kembaliannya!",
      extraType: "info",
      targetAmount: 16000,
      actionLabel: "Berikan Kembalian",
      explanation: "Total belanja = Rp16.000 + Rp18.000 = Rp34.000. Kembalian = Rp50.000 − Rp34.000 = Rp16.000 (misalnya Rp10.000 + Rp5.000 + Rp1.000).",
      rewardItem: "🛢️ Gula & Minyak Goreng"
    },
    {
      id: "mtk-2-2",
      stallId: "sembako",
      subject: "mtk",
      type: "quiz",
      featured: true,
      dialogue: "Saya punya persediaan 1 kilogram tepung terigu. Sebagian baru saja dibeli Rina.",
      question: "Pak Budi memiliki 1 kg tepung terigu. Sebanyak 1/4 kg dibeli Rina. Berapa GRAM tepung yang tersisa?",
      hint: "1 kg = 1.000 gram. Maka 1/4 kg = 1.000 ÷ 4 = 250 gram.",
      options: ["250 gram", "500 gram", "750 gram", "800 gram"],
      answer: 2,
      explanation: "1 kg = 1.000 gram. Sebanyak 1/4 kg = 250 gram sudah terjual. Sisa tepung = 1.000 − 250 = 750 gram.",
      rewardItem: "🌾 1 Bungkus Tepung Terigu"
    },
    {
      id: "mtk-2-3",
      stallId: "sembako",
      subject: "mtk",
      type: "quiz",
      featured: false,
      dialogue: "Pembeli berikutnya ingin membeli 5 bungkus mi instan dengan harga satuan sama.",
      question: "Jika harga 3 bungkus mi instan adalah Rp12.000, berapa harga 5 bungkus mi instan?",
      hint: "Cari dulu harga 1 bungkus: Rp12.000 ÷ 3 = Rp4.000.",
      options: ["Rp16.000", "Rp18.000", "Rp20.000", "Rp24.000"],
      answer: 2,
      explanation: "Harga 1 bungkus = Rp12.000 ÷ 3 = Rp4.000. Maka harga 5 bungkus = 5 × Rp4.000 = Rp20.000.",
      rewardItem: "🍜 5 Bungkus Mi Instan"
    },

    // ==================== KIOS 3: MBAK RINA (JAJANAN PASAR) ====================
    {
      id: "bi-3-1",
      stallId: "jajanan",
      subject: "bi",
      type: "quiz",
      featured: true,
      dialogue: "Kemarin terjadi kejadian menarik di dekat kios kue saya. Yuk baca ceritanya!",
      passage: "Bima menemukan dompet terjatuh di dekat kios kue. Tanpa ragu, ia menyerahkannya kepada Mbak Rina untuk diumumkan. Pemilik dompet sangat lega dan berterima kasih.",
      question: "Apa watak Bima dan amanat (pesan moral) dari cerita tersebut?",
      hint: "Perhatikan perbuatan baik Bima saat menemukan barang yang bukan miliknya.",
      options: [
        "Ceroboh; kita harus hati-hati berjalan di pasar.",
        "Jujur; kita harus mengembalikan barang milik orang lain.",
        "Pemalu; kita tidak boleh berbicara dengan pedagang.",
        "Sombong; kita harus meminta hadiah jika menolong."
      ],
      answer: 1,
      explanation: "Bima berwatak jujur karena tidak mengambil dompet itu. Amanatnya adalah kita harus selalu jujur dan mengembalikan barang milik orang lain.",
      rewardItem: "🧁 2 Kue Lumpur Hangat"
    },
    {
      id: "bi-3-2",
      stallId: "jajanan",
      subject: "bi",
      type: "arrange",
      featured: true,
      dialogue: "Raka dan Ayla punya selera jajanan yang berbeda! Yuk susun kalimat dengan kata hubung yang tepat.",
      question: "Susun menjadi kalimat majemuk yang menggunakan konjungsi 'tetapi':",
      hint: "Kata hubung 'tetapi' dipakai untuk membandingkan dua hal yang berbeda/berlawanan.",
      tokens: ["Raka suka onde-onde,", "tetapi", "Ayla lebih suka", "klepon pandan."],
      explanation: "Konjungsi pertentangan 'tetapi' diletakkan setelah tanda koma untuk menghubungkan dua pilihan berbeda: \"Raka suka onde-onde, tetapi Ayla lebih suka klepon pandan.\"",
      rewardItem: "🍡 1 Kotak Onde-Onde"
    },
    {
      id: "bi-3-3",
      stallId: "jajanan",
      subject: "bi",
      type: "quiz",
      featured: false,
      dialogue: "Kata hubung 'karena' dipakai untuk menyatakan alasan atau sebab.",
      question: "Kalimat manakah yang menggunakan kata hubung \"karena\" secara tepat?",
      hint: "Setelah kata 'karena' harus muncul alasannya (penyebabnya).",
      options: [
        "Kue lumpur itu cepat habis karena rasanya sangat lembut.",
        "Ibu membeli lemper karena warnanya hijau dan cokelat.",
        "Adik makan klepon karena duduk di kursi kayu.",
        "Pasar itu ramai karena menjual meja lalu kursi."
      ],
      answer: 0,
      explanation: "Kalimat A menunjukkan hubungan sebab-akibat yang logis: akibatnya kue cepat habis, sebabnya rasanya sangat lembut.",
      rewardItem: "🍮 1 Cup Serabi Manis"
    },
    {
      id: "mtk-3-1",
      stallId: "jajanan",
      subject: "mtk",
      type: "shopping",
      featured: true,
      dialogue: "Pesanan paket jajanan pasar untuk kerja kelompok! Yuk hitung totalnya lalu bayar dengan uang pas.",
      question: "Bayarlah paket jajanan pasar berikut dengan nominal yang PAS:",
      hint: "4×1.500 = 6.000, 3×3.000 = 9.000, dan 2×5.000 = 10.000. Jumlahkan semuanya!",
      items: [
        { emoji: "🍡", name: "4 klepon (@Rp1.500)", price: 6000 },
        { emoji: "🍙", name: "3 lemper (@Rp3.000)", price: 9000 },
        { emoji: "🧋", name: "2 es cendol (@Rp5.000)", price: 10000 }
      ],
      targetAmount: 25000,
      actionLabel: "Bayar Jajanan",
      explanation: "Rp6.000 + Rp9.000 = Rp15.000. Kemudian Rp15.000 + Rp10.000 = Rp25.000.",
      rewardItem: "🍱 Paket Jajanan Nusantara"
    },
    {
      id: "mtk-3-2",
      stallId: "jajanan",
      subject: "mtk",
      type: "quiz",
      featured: false,
      dialogue: "Saya ingin menghias pinggiran nampan kue dengan pita pandan. Bantu ukur panjang pitanya ya!",
      question: "Sebuah nampan berbentuk persegi panjang memiliki panjang 40 cm dan lebar 25 cm. Berapa KELILING nampan tersebut?",
      hint: "Rumus keliling persegi panjang = 2 × (panjang + lebar).",
      options: ["65 cm", "105 cm", "130 cm", "1.000 cm"],
      answer: 2,
      explanation: "Keliling = 2 × (40 cm + 25 cm) = 2 × 65 cm = 130 cm.",
      rewardItem: "🎀 Nampan Kue Hias"
    },
    {
      id: "mtk-3-3",
      stallId: "jajanan",
      subject: "mtk",
      type: "quiz",
      featured: false,
      dialogue: "Lihat susunan kue di etalaseku: setiap baris bertambah dengan pola yang teratur!",
      question: "Jumlah kue pada tiap baris membentuk pola: 4, 8, 12, 16, ... Berapa jumlah kue pada BARIS KE-6?",
      hint: "Setiap pindah ke baris berikutnya selalu bertambah 4 kue (+4).",
      options: ["20 kue", "22 kue", "24 kue", "28 kue"],
      answer: 2,
      explanation: "Pola bertambah +4: baris ke-4 = 16, baris ke-5 = 20, dan baris ke-6 = 20 + 4 = 24 kue.",
      rewardItem: "🍪 1 Kotak Kue Bolu"
    },

    // ==================== KIOS 4: PAK JOKO (REMPAH & LAUK) ====================
    {
      id: "bi-4-1",
      stallId: "rempah",
      subject: "bi",
      type: "quiz",
      featured: true,
      dialogue: "Di pasar kita sering mendengar ungkapan atau kiasan bahasa Indonesia. Yuk tebak artinya!",
      passage: "\"Pak Joko selalu banting tulang sejak subuh agar kebutuhan keluarganya tercukupi.\"",
      question: "Apa arti ungkapan \"banting tulang\" pada kalimat tersebut?",
      hint: "Ungkapan tidak diartikan secara sebenarnya, melainkan memiliki makna kiasan.",
      options: [
        "Menjatuhkan tulang ikan",
        "Bekerja sangat keras",
        "Beristirahat di rumah",
        "Berbicara dengan cepat"
      ],
      answer: 1,
      explanation: "Ungkapan 'banting tulang' artinya bekerja keras dengan sungguh-sungguh untuk mencari nafkah.",
      rewardItem: "🫚 1 Ikat Jahe Merah"
    },
    {
      id: "bi-4-2",
      stallId: "rempah",
      subject: "bi",
      type: "arrange",
      featured: false,
      dialogue: "Musim hujan enak minum wedang jahe hangat! Yuk urutkan langkah pembuatannya.",
      question: "Susun langkah TEKS PROSEDUR membuat wedang jahe dari awal sampai akhir:",
      hint: "Bahan harus dicuci dulu sebelum diolah, lalu direbus, diberi pemanis, dan terakhir disajikan.",
      tokens: [
        "Cuci jahe sampai bersih,",
        "geprek lalu rebus jahe,",
        "tambahkan gula aren,",
        "sajikan selagi hangat."
      ],
      explanation: "Teks prosedur selalu disusun berurutan: mencuci bahan → mengolah & merebus → menambah bumbu/gula → menyajikan.",
      rewardItem: "🍵 1 Paket Wedang Jahe"
    },
    {
      id: "bi-4-3",
      stallId: "rempah",
      subject: "bi",
      type: "quiz",
      featured: false,
      dialogue: "Coba perhatikan tanda kutip ganda saat menuliskan kalimat langsung!",
      question: "Manakah penulisan KALIMAT LANGSUNG yang benar?",
      hint: "Setelah kata 'berkata', gunakan koma (,) lalu apit ucapan dengan tanda kutip (\"...\").",
      options: [
        "Pak Joko berkata Ikan nila ini baru datang pagi ini!",
        "Pak Joko berkata, \"Ikan nila ini baru datang pagi ini!\"",
        "Pak Joko berkata; 'Ikan nila ini baru datang pagi ini.'",
        "\"Pak Joko berkata\" Ikan nila ini baru datang pagi ini!"
      ],
      answer: 1,
      explanation: "Kalimat langsung menggunakan tanda koma (,) sebelum tanda kutip pembuka (\") dan ditutup dengan tanda kutip penutup (\") setelah tanda baca akhir.",
      rewardItem: "🧄 1 Bungkus Bawang Putih"
    },
    {
      id: "mtk-4-1",
      stallId: "rempah",
      subject: "mtk",
      type: "shopping",
      featured: true,
      dialogue: "Wah, karena kamu sudah jago sampai kios terakhir, saya beri POTONGAN DISKON Rp4.000! Hitung total akhirnya ya!",
      question: "Bayarlah total belanjaan SETELAH DISKON Rp4.000:",
      hint: "Hitung dulu Rp26.000 + Rp8.000 = Rp34.000, lalu kurangi diskon Rp4.000!",
      items: [
        { emoji: "🐟", name: "1 ekor ikan nila segar", price: 26000 },
        { emoji: "🫚", name: "1 bungkus bumbu dapur", price: 8000 }
      ],
      extraNote: "🎉 Promo Jagoan: Diskon −Rp4.000",
      extraType: "discount",
      targetAmount: 30000,
      actionLabel: "Bayar Setelah Diskon",
      explanation: "Subtotal = Rp26.000 + Rp8.000 = Rp34.000. Setelah dikurangi diskon Rp4.000, total yang dibayar = Rp34.000 − Rp4.000 = Rp30.000.",
      rewardItem: "🐟 Ikan Nila & Bumbu Dapur"
    },
    {
      id: "mtk-4-2",
      stallId: "rempah",
      subject: "mtk",
      type: "quiz",
      featured: true,
      dialogue: "Jangan sampai lupa melihat jam saat berbelanja agar tidak terlambat pulang ke rumah!",
      question: "Dewi tiba di pasar pukul 07.20 dan selesai berbelanja pukul 08.05. Berapa LAMA Dewi berada di pasar?",
      hint: "Dari 07.20 ke 08.00 adalah 40 menit. Tambahkan menit setelah pukul 08.00!",
      options: ["35 menit", "40 menit", "45 menit", "55 menit"],
      answer: 2,
      explanation: "07.20 → 08.00 = 40 menit. Kemudian 08.00 → 08.05 = 5 menit. Jadi total lama belanja = 40 + 5 = 45 menit.",
      rewardItem: "⏰ Jam Pasar Mini"
    },
    {
      id: "mtk-4-3",
      stallId: "rempah",
      subject: "mtk",
      type: "arrange",
      featured: false,
      dialogue: "Terakhir! Bantu saya mengurutkan takaran berat rempah dalam pecahan dari terkecil sampai terbesar.",
      question: "Urutkan pecahan berikut dari yang TERKECIL ke TERBESAR:",
      hint: "Bayangkan sebuah kue yang dipotong 4 bagian: 1 bagian (1/4), 2 bagian (1/2), 3 bagian (3/4), lalu utuh (1).",
      tokens: ["1/4", "1/2", "3/4", "1"],
      explanation: "Jika disamakan penyebutnya: 1/4 < 2/4 (1/2) < 3/4 < 4/4 (1).",
      rewardItem: "🌶️ 1 Paket Rempah Pilihan"
    }
  ],

  guide: {
    bi: [
      { title: "1. Tanda Baca & Kalimat Tanya", text: "Kalimat tanya diawali kata tanya (apa, siapa, berapa, di mana, kapan, mengapa, bagaimana) dan selalu diakhiri tanda tanya (?). Kalimat berita diakhiri titik (.) dan kalimat perintah/seru diakhiri tanda seru (!)." },
      { title: "2. Kalimat Aktif (S-P-O-K) & Kalimat Efektif", text: "Kalimat aktif biasanya memiliki predikat berawalan me- (contoh: Bu Sari menjual mangga manis di pasar). Kalimat efektif disusun singkat, padat, jelas, dan tidak bertele-tele." },
      { title: "3. Gagasan Pokok & Kalimat Penjelas", text: "Gagasan pokok adalah ide utama yang dibahas dalam sebuah paragraf. Kalimat penjelas memberikan rincian atau contoh untuk mendukung gagasan pokok." },
      { title: "4. Kata Baku, Sinonim & Konjungsi", text: "Gunakan kata baku sesuai KBBI (cabai, telur, apotek, risiko). Sinonim adalah persamaan makna kata (segar = baru dan sehat). Konjungsi 'tetapi' menyatakan pertentangan, sedangkan 'karena' menyatakan sebab-akibat." },
      { title: "5. Ungkapan, Teks Prosedur & Kalimat Langsung", text: "Ungkapan memiliki arti kiasan (banting tulang = bekerja keras). Teks prosedur berisi langkah berurutan. Kalimat langsung memakai koma sebelum tanda kutip: Pak Joko berkata, \"Ikan ini segar!\"" }
    ],
    mtk: [
      { title: "1. Penjumlahan, Pengurangan & Nilai Uang", text: "Saat berbelanja, jumlahkan harga tiap barang untuk mendapat total bayar. Uang kembalian = Uang dibayar − Total belanja. Diskon mengurangi total belanja." },
      { title: "2. Perkalian & Pembagian Harga", text: "Jika harga beberapa barang diketahui, bagi total harga dengan jumlah barang untuk menemukan harga satuan, lalu kalikan dengan jumlah yang diminta." },
      { title: "3. Pecahan & Satuan Berat", text: "1 kg = 1.000 gram. Maka 1/2 kg = 500 gram, 1/4 kg = 250 gram, dan 3/4 kg = 750 gram. Semakin besar pembilang dengan penyebut sama, nilai pecahan makin besar." },
      { title: "4. Keliling Persegi Panjang", text: "Keliling persegi panjang dihitung dengan rumus: K = 2 × (panjang + lebar). Pastikan satuan panjang dan lebarnya sama (misal sama-sama cm)." },
      { title: "5. Pola Bilangan & Durasi Waktu", text: "Perhatikan selisih antarangka pada pola bilangan (misal +4). Untuk menghitung lama waktu, pecah per jam bulat (misal 07.20 ke 08.00 = 40 menit, lalu ditambah 5 menit)." }
    ]
  },

  /* ---------- SVG Builders (Zero External Dependencies) ---------- */
  renderAvatarSVG(cfg) {
    const hairBack = cfg.isGirl
      ? `<ellipse cx="40" cy="40" rx="21" ry="22" fill="${cfg.hair}" />`
      : "";
    const scarf = cfg.scarf
      ? `<path d="M18 32 Q40 12 62 32 L58 26 Q40 6 22 26 Z" fill="${cfg.scarf}" />`
      : "";
    const hat = cfg.hat
      ? `<rect x="20" y="12" width="40" height="12" rx="6" fill="${cfg.hat}" />
         <rect x="14" y="21" width="52" height="5" rx="2.5" fill="${cfg.hat}" />`
      : "";
    const apron = cfg.apron
      ? `<path d="M27 57 L53 57 L55 76 L25 76 Z" fill="${cfg.apron}" opacity="0.95" />`
      : "";

    return `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
        <circle cx="40" cy="40" r="38" fill="#fff3d6" stroke="#ead3ae" stroke-width="3" />
        ${hairBack}
        <path d="M16 74 C16 56, 64 56, 64 74 Z" fill="${cfg.shirt}" />
        ${apron}
        <rect x="34" y="47" width="12" height="12" rx="5" fill="${cfg.skin}" />
        <circle cx="40" cy="36" r="17" fill="${cfg.skin}" />
        <path d="M23 33 Q40 14 57 33 Q52 20 40 20 Q28 20 23 33 Z" fill="${cfg.hair}" />
        ${scarf}
        ${hat}
        <circle cx="34" cy="36" r="2.3" fill="#2b1d16" />
        <circle cx="46" cy="36" r="2.3" fill="#2b1d16" />
        <circle cx="30" cy="41" r="2.4" fill="#f08080" opacity="0.45" />
        <circle cx="50" cy="41" r="2.4" fill="#f08080" opacity="0.45" />
        <path d="M34 43 Q40 48 46 43" fill="none" stroke="#5c3a21" stroke-width="2.2" stroke-linecap="round" />
      </svg>
    `;
  },

  renderHeroSVG() {
    return `
      <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fff0c4" />
            <stop offset="100%" stop-color="#ffe0a6" />
          </linearGradient>
        </defs>
        <rect width="680" height="185" rx="18" fill="url(#skyGrad)" />
        <!-- Soft Sun & Hills -->
        <circle cx="595" cy="42" r="24" fill="#ffcf54" opacity="0.85" />
        <ellipse cx="140" cy="175" rx="210" ry="50" fill="#d9e8c8" />
        <ellipse cx="520" cy="178" rx="230" ry="55" fill="#cde0b8" />
        <!-- Ground path -->
        <rect x="0" y="148" width="680" height="37" fill="#e6cfa8" />
        <rect x="0" y="148" width="680" height="5" fill="#d4b483" />

        <!-- Left Stall: Buah & Sayur -->
        <g transform="translate(55, 58)">
          <rect x="10" y="34" width="128" height="60" fill="#8b5a2b" rx="4" />
          <rect x="16" y="40" width="116" height="32" fill="#fff6e5" rx="3" />
          <path d="M0 34 L14 4 L134 4 L148 34 Z" fill="#238c5b" />
          <path d="M18 34 L28 4 L48 4 L44 34 Z" fill="#fff6e5" />
          <path d="M68 34 L72 4 L92 4 L94 34 Z" fill="#fff6e5" />
          <path d="M116 34 L112 4 L128 4 L138 34 Z" fill="#fff6e5" />
          <text x="32" y="64" font-size="22">🥬</text>
          <text x="64" y="64" font-size="22">🍊</text>
          <text x="96" y="64" font-size="22">🥭</text>
          <rect x="8" y="70" width="132" height="12" rx="3" fill="#a66e38" />
          <rect x="26" y="83" width="96" height="10" rx="3" fill="#6b4320" opacity="0.6" />
        </g>

        <!-- Center Arch: Pasar Nusantara -->
        <g transform="translate(245, 22)">
          <rect x="12" y="32" width="12" height="102" fill="#7c4d25" rx="3" />
          <rect x="166" y="32" width="12" height="102" fill="#7c4d25" rx="3" />
          <path d="M0 34 Q95 -10 190 34 L182 54 Q95 16 8 54 Z" fill="#d94e34" />
          <rect x="26" y="30" width="138" height="32" rx="10" fill="#fff8eb" stroke="#f5a623" stroke-width="3" />
          <text x="95" y="51" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="14" fill="#8f2d1b">PASAR NUSANTARA</text>
          <text x="58" y="102" font-size="30">🧺</text>
          <text x="100" y="102" font-size="30">💰</text>
          <text x="79" y="130" font-size="22">📖</text>
        </g>

        <!-- Right Stall: Jajanan & Rempah -->
        <g transform="translate(476, 58)">
          <rect x="10" y="34" width="128" height="60" fill="#8b5a2b" rx="4" />
          <rect x="16" y="40" width="116" height="32" fill="#fff6e5" rx="3" />
          <path d="M0 34 L14 4 L134 4 L148 34 Z" fill="#d94e34" />
          <path d="M18 34 L28 4 L48 4 L44 34 Z" fill="#ffe08a" />
          <path d="M68 34 L72 4 L92 4 L94 34 Z" fill="#ffe08a" />
          <path d="M116 34 L112 4 L128 4 L138 34 Z" fill="#ffe08a" />
          <text x="30" y="64" font-size="22">🍡</text>
          <text x="64" y="64" font-size="22">🍚</text>
          <text x="98" y="64" font-size="22">🐟</text>
          <rect x="8" y="70" width="132" height="12" rx="3" fill="#a66e38" />
          <rect x="26" y="83" width="96" height="10" rx="3" fill="#6b4320" opacity="0.6" />
        </g>

        <!-- Hanging Pennants -->
        <path d="M22 22 Q340 52 658 22" fill="none" stroke="#8b5a2b" stroke-width="2" />
        <polygon points="80,29 94,30 87,44" fill="#d94e34" />
        <polygon points="150,35 164,35 157,49" fill="#238c5b" />
        <polygon points="215,37 229,37 222,51" fill="#1f6fb2" />
        <polygon points="455,37 469,37 462,51" fill="#1f6fb2" />
        <polygon points="520,34 534,34 527,48" fill="#238c5b" />
        <polygon points="590,28 604,27 597,42" fill="#d94e34" />
      </svg>
    `;
  }
};
