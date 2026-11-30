/* ==========================================================
   ISI WEBSITE — EDIT FILE INI SAJA UNTUK MENGUBAH KONTEN
   - Ubah teks di antara tanda kutip "..."
   - Untuk menambah item, salin satu blok { ... }, beri koma di akhir
   - Untuk menghapus item, hapus satu blok { ... } utuh
   - Foto: taruh di folder "foto/", lalu tulis misalnya "foto/sapi1.jpg"
     (kosongkan "" bila belum ada foto)
   Contoh di bawah adalah data CONTOH. Ganti dengan data asli.
   ========================================================== */

const SITE = {
  nama: "Asosiasi Peternak Mandiri Lenggahjaya",
  singkatan: "APM Lenggahjaya",
  tagline: "Peternak yang kuat dimulai dari kelompok yang saling menopang.",
  lokasi: "Desa Lenggahjaya",
  logo: "",               // contoh: "foto/logo.png"
  fotoUtama: "",          // foto besar di bagian atas, contoh: "foto/utama.jpg"

  profil: {
    sejarah:
      "Asosiasi Peternak Mandiri Lenggahjaya berdiri atas kebersamaan para peternak desa untuk saling berbagi pengetahuan, pakan, dan akses pasar. (Ganti dengan sejarah asli, termasuk tahun berdiri dan pendirinya.)",
    visi:
      "Menjadi wadah peternak yang mandiri, sejahtera, dan berdaya saing.",
    misi: [
      "Meningkatkan kualitas dan produktivitas ternak anggota.",
      "Memperkuat pengetahuan peternak melalui pelatihan dan pendampingan.",
      "Membuka akses pasar yang adil bagi hasil ternak anggota.",
      "Menjaga kesehatan hewan dan kelestarian lingkungan sekitar kandang."
    ],
    // Angka ringkas di profil. "jumlah anggota" dihitung otomatis dari daftar anggota.
    angka: [
      { label: "Tahun berdiri", nilai: "2020" },
      { label: "Populasi ternak", nilai: "350+" }
    ]
  },

  pengurus: [
    { nama: "Nama Ketua",      jabatan: "Ketua",     foto: "" },
    { nama: "Nama Sekretaris", jabatan: "Sekretaris", foto: "" },
    { nama: "Nama Bendahara",  jabatan: "Bendahara", foto: "" }
  ],

  anggota: [
    { nama: "Bapak Contoh Satu",  ternak: "Sapi potong",  foto: "" },
    { nama: "Bapak Contoh Dua",   ternak: "Kambing",      foto: "" },
    { nama: "Ibu Contoh Tiga",    ternak: "Ayam kampung", foto: "" },
    { nama: "Bapak Contoh Empat", ternak: "Domba",        foto: "" },
    { nama: "Bapak Contoh Lima",  ternak: "Sapi perah",   foto: "" },
    { nama: "Ibu Contoh Enam",    ternak: "Bebek",        foto: "" }
  ],

  kegiatan: [
    {
      tanggal: "2026-11-15",
      judul: "Pelatihan Pembuatan Pakan Fermentasi",
      deskripsi: "Anggota belajar membuat pakan fermentasi dari limbah pertanian untuk menekan biaya pakan.",
      foto: ""
    },
    {
      tanggal: "2026-10-05",
      judul: "Vaksinasi dan Pemeriksaan Kesehatan Ternak",
      deskripsi: "Bersama petugas kesehatan hewan, seluruh ternak anggota diperiksa dan divaksin.",
      foto: ""
    },
    {
      tanggal: "2026-08-17",
      judul: "Pertemuan Rutin Anggota",
      deskripsi: "Evaluasi kegiatan semester berjalan dan penyusunan rencana berikutnya.",
      foto: ""
    }
  ],

  portofolio: [
    {
      judul: "Kandang Komunal Percontohan",
      deskripsi: "Kandang bersama berkapasitas 30 ekor sebagai tempat belajar anggota.",
      tahun: "2024",
      foto: ""
    },
    {
      judul: "Kemitraan Penjualan Ternak Kurban",
      deskripsi: "Penjualan langsung ke pembeli tanpa perantara menjelang Idul Adha.",
      tahun: "2025",
      foto: ""
    },
    {
      judul: "Unit Pengolahan Pupuk Kandang",
      deskripsi: "Kotoran ternak diolah menjadi pupuk organik yang dijual ke petani sekitar.",
      tahun: "2025",
      foto: ""
    }
  ],

  // status: "Berjalan", "Direncanakan", atau "Selesai"
  programKerja: [
    {
      judul: "Pelatihan Rutin Peternak",
      deskripsi: "Pelatihan setiap triwulan tentang pakan, kesehatan, dan manajemen kandang.",
      waktu: "Setiap triwulan 2027",
      status: "Direncanakan"
    },
    {
      judul: "Koperasi Pakan Bersama",
      deskripsi: "Pembelian pakan secara kolektif agar harga lebih murah bagi anggota.",
      waktu: "2026",
      status: "Berjalan"
    },
    {
      judul: "Pembukuan Sederhana Anggota",
      deskripsi: "Pendampingan mencatat biaya dan hasil ternak.",
      waktu: "2026",
      status: "Selesai"
    }
  ],

  kontak: {
    alamat: "Desa Lenggahjaya (tulis alamat lengkap di sini)",
    whatsapp: "6281234567890",   // format: 62 tanpa 0 di depan, tanpa spasi
    email: "",
    instagram: "",               // tanpa @, contoh: "apm.lenggahjaya"
    facebook: ""                 // alamat lengkap halaman, bila ada
  }
};
