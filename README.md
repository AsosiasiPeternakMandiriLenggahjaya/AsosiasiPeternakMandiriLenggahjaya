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
