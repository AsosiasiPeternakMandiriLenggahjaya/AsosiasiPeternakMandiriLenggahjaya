# Website Asosiasi Peternak Mandiri Lenggahjaya

Situs statis (HTML biasa), tanpa instalasi apa pun. Cocok untuk GitHub Pages.

## Isi folder

| Berkas | Fungsi |
|---|---|
| `index.html` | Tampilan situs. Biasanya tidak perlu diubah. |
| `data.js` | **Semua isi situs** (profil, anggota, kegiatan, portofolio, program kerja, kontak). Hanya ini yang Anda edit. |
| `foto/` | Folder untuk foto (buat sendiri). |

## Cara mengubah isi

1. Buka `data.js` dengan Notepad atau editor teks.
2. Ganti teks di antara tanda kutip `"..."`.
3. Tambah item: salin satu blok `{ ... }`, tempel di bawahnya, jangan lupa koma `,` di antara blok.
4. Hapus item: hapus satu blok `{ ... }` utuh.
5. Simpan, lalu buka `index.html` di browser untuk memeriksa hasilnya.

Foto: taruh di folder `foto/`, lalu tulis di data, misalnya `foto: "foto/sapi1.jpg"`.
Disarankan ukuran foto di bawah 500 KB agar situs cepat dibuka.

## Cara memasang di GitHub Pages (lewat browser, tanpa perintah)

1. Daftar atau masuk di github.com.
2. Klik **New repository**. Beri nama, misalnya `apm-lenggahjaya`. Pilih **Public**, lalu **Create repository**.
3. Klik **uploading an existing file**, seret `index.html`, `data.js`, dan folder `foto` ke halaman itu, lalu **Commit changes**.
4. Buka **Settings → Pages**. Pada *Source* pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
5. Tunggu 1–2 menit. Alamat situs: `https://NAMA-AKUN.github.io/apm-lenggahjaya/`

Nama repository `NAMA-AKUN.github.io` akan menghasilkan alamat yang lebih pendek: `https://NAMA-AKUN.github.io/`.

## Cara memperbarui situs

Cukup edit langsung di GitHub: buka `data.js` di repository, klik ikon pensil, ubah isinya, lalu **Commit changes**. Situs ikut berubah dalam 1–2 menit. Untuk foto baru: **Add file → Upload files** ke folder `foto`.

## Jika situs kosong atau rusak setelah diedit

Hampir selalu penyebabnya koma atau tanda kutip yang hilang di `data.js`. Periksa bahwa:

- setiap baris isi diakhiri koma, kecuali yang terakhir dalam satu blok,
- setiap teks diawali dan diakhiri tanda kutip `"`,
- jika teks memuat tanda kutip, tulis `\"`.

## Domain sendiri (opsional)

Di **Settings → Pages → Custom domain**, isi domain Anda (misalnya `apmlenggahjaya.or.id`), lalu atur DNS di penyedia domain sesuai petunjuk GitHub.

---

# Dashboard admin (`admin.html`)

Dengan `admin.html`, semua isi website bisa diubah lewat formulir, tanpa membuka `data.js`. Halaman ini menyimpan perubahan langsung ke repository GitHub Anda, jadi situs ikut berubah dalam 1–2 menit.

## Pemasangan

Unggah `admin.html` ke repository, di tempat yang sama dengan `index.html`. Alamatnya: `https://NAMA-AKUN.github.io/NAMA-REPO/admin.html`

## Membuat token (sekali saja)

Token adalah "kunci" agar dashboard boleh mengubah repository Anda.

1. Di github.com: klik foto profil → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. Isi nama (misalnya `admin-situs`) dan masa berlaku.
3. **Repository access**: pilih **Only select repositories**, lalu pilih repository website ini.
4. **Repository permissions** → **Contents** → **Read and write**.
5. Klik **Generate token**, lalu salin. Token hanya tampil sekali.

## Cara memakai

1. Buka `admin.html`. Nama akun dan repository terisi otomatis. Tempel token, klik **Masuk**.
2. Pilih tab (Umum, Profil, Pengurus, Anggota, Kegiatan, Portofolio, Program Kerja, Kontak) lalu ubah isinya.
3. Tombol **+ Tambah** menambah item baru. Tombol ↑ ↓ mengubah urutan, ✕ menghapus.
4. Foto: klik **Pilih foto**. Foto otomatis dikecilkan dan diunggah ke folder `foto/`. Di tab **Kegiatan**, tiap kegiatan bisa punya beberapa foto: klik **+ Tambah foto** (boleh pilih banyak sekaligus), geser urutannya dengan ← →, hapus dengan ✕. Di situs, foto kegiatan tampil sebagai kotak kecil yang bisa diklik untuk memperbesar.
   - Video: di tab **Kegiatan** dan **Program Kerja** ada bagian **Video**, begitu pula **Foto** (tab Program Kerja memakai cara yang sama dengan Kegiatan).
   - Cara memasang video: Cara terbaik untuk video besar adalah unggah ke YouTube, lalu klik **+ Tambah link video** dan tempel linknya. Untuk video pendek, klik **Unggah file video** (format MP4 atau WebM, maksimal 20 MB). File video besar membuat repository cepat penuh, jadi pakai YouTube bila memungkinkan.
5. Klik **Simpan perubahan**. Tunggu 1–2 menit, lalu muat ulang situs.

## Keamanan

- Siapa pun bisa membuka halaman `admin.html`, tetapi tanpa token tidak bisa mengubah apa pun.
- Jangan membagikan token. Jika bocor atau hilang, hapus di GitHub (Settings → Developer settings → token → Delete) dan buat yang baru.
- Jangan centang "Ingat di perangkat ini" di komputer umum.
- Untuk pengurus lain yang ikut mengelola: tambahkan sebagai Collaborator di repository (Settings → Collaborators), lalu masing-masing membuat token sendiri.
- Saat pertama kali menyimpan dari dashboard, komentar panduan di bagian atas `data.js` akan hilang. Isi situs tidak terpengaruh.

## Perlindungan media (foto dan video)

Situs sudah dipasang hambatan agar foto dan video tidak mudah diunduh: klik kanan dan tekan-lama dinonaktifkan pada media, foto tidak bisa diseret, foto kegiatan tidak punya tautan langsung, video file memakai kontrol sendiri tanpa menu bawaan browser (tidak ada tombol unduh), dan foto tidak diindeks Google Images.

Batasannya: ini hanya menghalangi pengunjung biasa. Semua yang bisa dilihat di layar tetap bisa diambil lewat tangkapan layar atau alat pengembang browser. Selain itu, repository GitHub yang publik juga menampilkan isi folder `foto/` dan `video/` kepada siapa saja yang membukanya. Jangan mengunggah media yang benar-benar rahasia ke situs ini.

---

# Menu dan bagian situs

Beranda, Profil, Organisasi, Anggota, Komoditas, Program Kerja, Kegiatan, Kemitraan, Informasi (bantuan dan berita), Portofolio, Unduhan, dan Kontak. Semuanya bisa diisi lewat dashboard admin pada tab dengan nama yang sama.

- **Organisasi:** tiap orang dikelompokkan sebagai Pembina & Penasehat, Pengurus Inti, atau Kepala Bidang.
- **Anggota:** ada kotak "Ingin bergabung?" dengan persyaratan. Tombolnya mengarah ke Google Form jika diisi, atau ke WhatsApp jika dikosongkan.
- **Komoditas:** setiap bidang usaha punya kartu sendiri. Peta potensi muncul jika kode sematan Google Maps diisi.
- **Kemitraan:** tampilkan hanya mitra yang sudah setuju namanya ditampilkan.
- **Unduhan:** dokumen (PDF, Word, Excel) bisa diunggah lewat dashboard, maksimal 15 MB, atau ditautkan dari Google Drive. Semua orang bisa mengunduhnya, karena repository bersifat publik.
- **Statistik** di bawah foto utama: jumlah anggota dan komoditas dihitung otomatis. Angka lain diisi di tab Profil.
