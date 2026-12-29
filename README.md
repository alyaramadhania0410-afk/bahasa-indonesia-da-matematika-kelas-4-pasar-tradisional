# 🏪 Petualangan Pasar Nusantara

**Game Edukasi Interaktif Bahasa Indonesia & Matematika Kelas 4 SD** bertema **Pasar Tradisional Indonesia**.

Dibangun menggunakan HTML, CSS, dan JavaScript murni (tanpa *build step* atau aset gambar eksternal) sehingga ringan, responsif, dan langsung siap dimainkan di komputer, tablet, HP, maupun proyektor kelas.

## ✨ Fitur Utama

- **3 Mode Bermain**
  - **Petualangan Pasar (Campuran):** 12 misi terintegrasi (6 Bahasa Indonesia + 6 Matematika) di 4 kios pasar.
  - **Mode Bahasa Indonesia:** 12 misi khusus literasi Kelas 4 SD.
  - **Mode Matematika:** 12 misi khusus numerasi Kelas 4 SD.
- **3 Jenis Tantangan Interaktif**
  - **💬 Kuis Pilihan Ganda** dilengkapi dialog pedagang, bacaan singkat, petunjuk (*hint*), dan pembahasan edukatif.
  - **💰 Tantangan Belanja & Hitung Uang (Rupiah)** dengan mesin kasir interaktif (`Rp1.000`–`Rp50.000`) untuk membayar belanjaan pas, menghitung kembalian, dan menghitung diskon.
  - **🧩 Susun Urutan** untuk merangkai kalimat aktif/efektif, konjungsi, teks prosedur, serta mengurutkan harga dan pecahan.
- **4 Kios Pasar Tradisional**
  1. **Kios Buah & Sayur (Bu Sari)** — *Level 1: Mudah*
  2. **Kios Sembako (Pak Budi)** — *Level 2: Sedang*
  3. **Kios Jajanan Pasar (Mbak Rina)** — *Level 3: Menantang*
  4. **Kios Rempah & Lauk (Pak Joko)** — *Level 4: Jagoan Pasar*
- **Sistem Permainan Seru:** Pilih avatar, keranjang belanja, bonus *streak/combo*, efek suara Web Audio API (bisa *mute*), konfeti, rapor nilai per mata pelajaran, panduan ringkasan materi Kelas 4 SD, dan papan skor lokal (`localStorage`).

## 📚 Materi Kelas 4 SD yang Dicakup

### Bahasa Indonesia
- Tanda baca (`.`, `,`, `?`, `!`) dan kalimat tanya
- Sinonim dan kosa kata kehidupan sehari-hari di pasar
- Kalimat aktif transitif (`S-P-O-K`) dan kalimat efektif
- Gagasan pokok / ide utama paragraf
- Kata baku menurut KBBI
- Watak tokoh dan amanat cerita
- Konjungsi (*tetapi*, *karena*)
- Ungkapan / kiasan (*banting tulang*)
- Teks prosedur singkat
- Kalimat langsung

### Matematika
- Penjumlahan dan pengurangan harga (ribuan)
- Mengurutkan nilai uang dari termurah ke termahal
- Menghitung uang kembalian dan potongan diskon
- Pecahan sederhana (`1/4`, `1/2`, `3/4`, `1`) dan konversi berat (`kg` ↔ `gram`)
- Perkalian dan pembagian harga satuan (soal cerita)
- Keliling persegi panjang
- Pola bilangan
- Menghitung durasi / lama waktu (jam & menit)

## 🚀 Cara Menjalankan

### Lokal
Cukup buka file `index.html` langsung di browser modern (Chrome, Edge, Firefox, atau Safari).

### GitHub Pages
1. Buka tab **Settings** → **Pages** pada repositori ini.
2. Pada bagian **Source**, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Tunggu beberapa saat, lalu game bisa langsung diakses melalui link GitHub Pages yang muncul.

## 🗂️ Struktur Proyek

```text
├── index.html      # Halaman utama dan tampilan 4 layar game + modal
├── css/
│   └── style.css   # Tema visual pasar tradisional & layout responsif
├── js/
│   ├── audio.js    # Efek suara sintetis Web Audio API (toggleable)
│   ├── data.js     # Bank 24 misi terkurasi, panduan materi, & ilustrasi SVG
│   └── game.js     # Logika permainan, kasir belanja, susun kata, & papan skor
└── README.md
```
