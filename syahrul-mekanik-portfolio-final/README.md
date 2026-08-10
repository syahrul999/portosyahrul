# Syahrul Maulidi — Portofolio Calon Mekanik Motor

Website portofolio statis berbasis **HTML + CSS + JavaScript murni**. Tidak membutuhkan backend atau framework.

## 1. Struktur folder

```text
syahrul-mekanik-portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── favicon.svg
    ├── profile-placeholder.svg
    ├── images/
    │   ├── cover.webp
    │   ├── bongkar-mesin-k15.jpg
    │   ├── suzuki-skydrive-125-uk125sc.jpg
    │   ├── head-block-uk125sc.jpg
    │   ├── crankshaft-uk125sc.jpg
    │   ├── honda-cbr150r-k45a.jpg
    │   ├── piston-yamaha-2ph.jpg
    │   ├── belah-mesin-kfm.jpg
    │   ├── piston-rantai-kamprat-honda.jpg
    │   ├── tune-up-honda-k56.jpg
    │   └── kampas-kopling-jupiter-mx135.jpg
    └── cv/
        └── CV-Syahrul-Maulidi.pdf
```

## 2. Menjalankan lokal

Cara paling sederhana:
1. Buka folder proyek.
2. Klik dua kali `index.html`.
3. Website dapat langsung dibuka di browser.

Untuk development yang lebih nyaman, gunakan extension **Live Server** di VS Code.

## 3. Mengganti kontak

Buka `script.js`, lalu ubah:

```js
const CONTACT = {
  whatsappNumber: "628XXXXXXXXXX",
  whatsappDisplay: "+62 8XX-XXXX-XXXX",
  email: "emailanda@example.com",
  tiktokUrl: "",
  tiktokDisplay: "Link akan ditambahkan"
};
```

`whatsappNumber` harus berupa angka internasional tanpa tanda `+`, spasi, atau tanda baca.

## 4. Mengganti CV

Letakkan file CV PDF Anda di:

```text
assets/cv/CV-Syahrul-Maulidi.pdf
```

Jika nama file berbeda, ubah `href` tombol Download CV di `index.html`.

## 5. Menambah foto

Masukkan foto baru ke:

```text
assets/images/
```

Kemudian tambahkan objek baru ke array `projects` di `script.js`.

Contoh:

```js
{
  title: "Nama Proyek",
  type: "Mesin",
  category: "mesin",
  image: "assets/images/nama-foto.jpg",
  status: "DOKUMENTASI PRIBADI",
  documentation: "Dokumentasi pribadi — telah dikonfirmasi",
  work: "Jelaskan pekerjaan yang benar-benar dilakukan.",
  note: "Tambahkan catatan jika diperlukan."
}
```

Kategori yang tersedia:
- `mesin`
- `kopling`
- `head`
- `motor`
- `proses`

## 6. Aturan dokumentasi

Jangan mengubah foto menjadi "dokumentasi pribadi" sebelum statusnya benar-benar dikonfirmasi.

Foto yang diberi label **ILUSTRASI / REFERENSI** tidak boleh dipresentasikan sebagai bukti pengalaman kerja.

Foto yang saat ini diberi **PERLU KONFIRMASI** harus Anda cek kembali: apakah foto tersebut memang milik Anda dan apakah pekerjaan pada foto benar-benar Anda lakukan.

## 7. Mengganti foto hero

Saat ini hero menggunakan:

```text
assets/images/cover.webp
```

Foto tersebut hanya visual cover. Jika sudah memiliki foto diri formal atau foto motor yang memang merupakan dokumentasi pribadi, Anda dapat menggantinya setelah status foto dikonfirmasi.

## 8. GitHub Pages

1. Buat repository baru di GitHub, misalnya `syahrul-mekanik-portfolio`.
2. Upload seluruh isi folder proyek.
3. Masuk ke **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`.
6. Simpan.
7. GitHub akan memberikan alamat Pages untuk website.

Setelah URL GitHub Pages aktif, perbarui metadata Open Graph di `index.html` jika diperlukan.

## 9. Sebelum dikirim ke HR/rekruter

Pastikan:
- Nomor WhatsApp sudah benar.
- Email sudah benar.
- Link TikTok sudah benar.
- Pendidikan terakhir sudah dicantumkan.
- Pengalaman kerja/magang sudah diverifikasi.
- Daftar motor yang pernah ditangani sudah diverifikasi.
- Setiap foto sudah diberi status yang benar.
- Foto ilustrasi tidak digunakan sebagai bukti pengalaman.
- Foto diri formal sudah tersedia jika ingin ditampilkan.
- CV PDF sudah diunggah.
- Semua klaim teknis sesuai kemampuan sebenarnya.


## Status dokumentasi yang sudah dikonfirmasi

Lima dokumentasi berikut telah dikonfirmasi sebagai dokumentasi pribadi:
- Bongkar Mesin & Pemeriksaan Komponen / K15
- Suzuki Skydrive 125 / UK125SC
- Head Block UK125SC
- Crankshaft UK125SC
- Honda CBR 150R K45A

Catatan: konfirmasi bahwa foto merupakan dokumentasi pribadi tidak otomatis berarti semua detail pekerjaan, diagnosis, hasil pengukuran, atau hasil perbaikan boleh diklaim. Detail tersebut hanya ditambahkan jika diberikan oleh pemilik portofolio.
