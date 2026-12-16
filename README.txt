MEMORY.exe — Digital Archive 2025–2026

FOLDER PENTING:
- assets/fonts/Northwell.otf : font Northwell
- assets/images/events/      : foto seluruh kegiatan (.webp)
- assets/images/team/        : foto anggota dan foto utama
- js/script.js               : data anggota dan kegiatan
- css/style.css              : desain dan animasi
- index.html                  : teks statis dan struktur halaman

PENAMAAN FOTO KEGIATAN:
Pola nama = 4 karakter pertama kode kegiatan + nomor foto dua digit.
Contoh:
TPB000 -> TPB001.webp, TPB002.webp, ...
RAD100 -> RAD101.webp, RAD102.webp, ...
SMP200 -> SMP201.webp, SMP202.webp, ...

Letakkan foto kegiatan di assets/images/events/.
Di array ACTIVITIES pada js/script.js, sesuaikan photoCount.
Contoh: { name: "Radiv Pertama", month: "Feb", code: "RAD100", photoCount: 5 }
Akan memuat RAD101.webp sampai RAD105.webp.

Saat ini semua photoCount diset 1 karena jumlah foto tiap kegiatan belum ditentukan.
Jika suatu kegiatan punya 7 foto, ubah photoCount menjadi 7.

EDIT:
- Nama/jabatan/foto anggota: PEOPLE di js/script.js
- Kegiatan/bulan/kode/jumlah foto: ACTIVITIES di js/script.js
- Pesan perpisahan: index.html bagian FINAL TRANSMISSION
- Foto utama: index.html, cari foto-bersama.jpg
- Warna dan layout: css/style.css

Jalankan index.html menggunakan Live Server di VS Code.
