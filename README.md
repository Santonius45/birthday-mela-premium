# 🎂 Birthday Website — Mela

Website ulang tahun premium, cinematic, interaktif, responsif, dan static-hosting friendly.

## Flow

Welcome
→ Happy Birthday
→ Personal Message
→ 4 Photos
→ Make a Wish
→ Final Message
→ Gift #1
→ Gift #2
→ Gift #3
→ Gift #4
→ Music STOP
→ Indonesian Text-to-Speech
→ Ending

## Folder

```text
birthday-mela/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── birthday.js
│   ├── gift.js
│   └── voice.js
├── assets/
│   ├── images/
│   │   ├── mela-01.jpg
│   │   ├── mela-02.jpg
│   │   ├── mela-03.jpg
│   │   └── mela-04.jpg
│   ├── music/
│   │   └── birthday.mp3
│   └── icons/
├── README.md
└── .gitignore
```

## Tambahkan 4 foto

Masukkan foto kamu ke `assets/images/` dan beri nama:

```text
mela-01.jpg
mela-02.jpg
mela-03.jpg
mela-04.jpg
```

Kalau formatnya PNG/WebP, ubah nama file di `index.html` sesuai ekstensi.

## Tambahkan musik

Masukkan lagu pilihanmu sebagai:

```text
assets/music/birthday.mp3
```

Musik mulai setelah tombol **Open Your Surprise** ditekan dan dihentikan otomatis setelah kado ke-4 dibuka.

Gunakan musik yang memang kamu punya hak/izin untuk dibagikan.

## Ubah pesan Voice

Buka:

```text
js/voice.js
```

Edit isi:

```javascript
const MESSAGE = [
  "Selamat ulang tahun, Mela.",
  "...",
];
```

Website menggunakan Web Speech API. Bahasa `id-ID` diprioritaskan. Jika voice Google Indonesia tersedia pada perangkat/browser, browser dapat memilihnya; nama/voice yang tersedia dapat berbeda antar perangkat.

## Upload GitHub

```bash
git init
git add .
git commit -m "Create birthday website for Mela"
git branch -M main
git remote add origin https://github.com/USERNAME/birthday-mela.git
git push -u origin main
```

## Deploy Vercel

Import repository GitHub ke Vercel. Project ini tidak membutuhkan build command atau backend.

Setelah deploy, tes terutama:
1. Musik di HP.
2. 4 foto.
3. Kado 1–4.
4. Musik berhenti setelah kado ke-4.
5. Voice Indonesia berbicara sampai selesai.

### UI note
Tidak ada counter `Gift 1 of 4` atau indikator angka pada bagian kado. Pengunjung cukup mengikuti kejutan secara natural.
