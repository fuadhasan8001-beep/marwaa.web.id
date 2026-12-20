# Sannziee Studio — Elegant Multipage Portfolio

Website portofolio multipage dengan nuansa **plum gelap + kartu krem**, tipografi serif editorial, dan animasi halus. Dibangun dengan HTML, CSS, dan JavaScript murni — tanpa build step, tanpa framework.

## Halaman

| Halaman | File | Isi |
| --- | --- | --- |
| Beranda | `index.html` | Hero, statistik, karya terpilih, CTA |
| Tentang Saya | `tentang.html` | Profil, filosofi, pendekatan kerja, nilai |
| Keahlian | `keahlian.html` | Skill card + progress bar, alat kerja |
| Karya | `karya.html` | Filter kategori + grid studi kasus |
| Layanan | `layanan.html` | Paket layanan, alur kerja, FAQ |
| Perjalanan | `perjalanan.html` | Timeline 2021–2026 |
| Kontak | `kontak.html` | Info kontak, formulir, FAQ |

## Fitur

- Desain responsif (desktop, tablet, mobile)
- Navigasi sticky + menu mobile dengan CTA
- Animasi reveal saat scroll (dengan fallback aman)
- Filter karya berdasarkan kategori
- Accordion FAQ
- Validasi formulir kontak + pengiriman nyata ke email via Web3Forms
- Progress bar keahlian beranimasi
- Semua gambar tersimpan lokal di `assets/img/`
- Menghormati `prefers-reduced-motion`

## Menjalankan

Cukup buka `index.html` di browser. Untuk hasil terbaik (dan agar path relatif bekerja konsisten), jalankan server statis:

```bash
# Python
python3 -m http.server 8080

# atau Node.js
npx serve .
```

Lalu buka `http://localhost:8080`.

## Struktur

```
portof-1/
├── index.html
├── tentang.html
├── keahlian.html
├── karya.html
├── layanan.html
├── perjalanan.html
├── kontak.html
├── send.php              # (opsional) endpoint SMTP Gmail, tidak dipakai form saat ini
├── mail-config.example.php
├── assets/
│   ├── css/style.css     # design system + seluruh komponen
│   ├── js/main.js        # header/footer, menu, reveal, filter, FAQ, form
│   └── img/              # foto lokal
└── README.md
```

## Kustomisasi cepat

- **Warna & tipografi** — ubah CSS custom properties di bagian `:root` pada `assets/css/style.css` (`--bg`, `--plum`, `--cream`, `--gold`, `--font-display`, `--font-sans`).
- **Navigasi & footer** — keduanya dirender dari `assets/js/main.js` (array `NAV` dan template footer), jadi cukup diubah di satu tempat.
- **Konten** — setiap halaman berupa HTML statis; teks, harga, dan studi kasus dapat langsung diedit.
- **Gambar** — ganti file di `assets/img/` dengan nama yang sama, atau perbarui atribut `src`.
- **Formulir** — mengirim ke `sannziee.studio@gmail.com` lewat Web3Forms (`https://api.web3forms.com/submit`). Isi `access_key` Web3Forms pada input tersembunyi di `kontak.html`.

## Catatan

- Foto berasal dari [Unsplash](https://unsplash.com) dan disimpan lokal untuk keperluan demo.
- Nama, kontak, dan studi kasus bersifat fiktif — silakan ganti dengan informasi Anda.
- Formulir kontak memerlukan Access Key Web3Forms yang dikirim ke email tujuan saat pendaftaran.
