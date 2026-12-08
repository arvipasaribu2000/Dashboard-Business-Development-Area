# Business Development Area — Arpin Hamonangan Pasaribu

Aplikasi web (PWA) untuk audit pengerucutan Business Development:
**Area Manager → Outlet Manager → Fitness / Sales Manager → PT & MC**.
Upload Excel 1–3 bulan di setiap tahap, temukan yang masuk **zona merah**, lalu telusuri sampai ke individu PT/MC.

## Isi folder

| File / folder | Fungsi |
|---|---|
| `index.html` | **Seluruh aplikasi** (tampilan + logika) dalam satu file. File ini saja sudah cukup untuk jalan. |
| `vendor/` | Library offline: Chart.js, SheetJS (Excel), jsPDF + AutoTable (PDF). Bila folder ini tidak ter-upload, aplikasi otomatis mengambilnya dari internet (CDN). |
| `manifest.webmanifest`, `sw.js`, `icons/` | Supaya bisa di-install di HP/laptop dan jalan offline |
| `.nojekyll` | Supaya GitHub Pages menyajikan file apa adanya |

## Cara hosting di GitHub Pages

1. Login ke GitHub → **New repository** → beri nama, misal `bd-area` → pilih **Public** → **Create repository**.
2. Di halaman repo, klik **Add file → Upload files**.
3. Ekstrak zip ini, lalu **seret semua isi folder** (bukan zip-nya, bukan folder induknya) ke halaman upload.
   Pastikan `index.html` berada di paling atas (root) repo. → **Commit changes**.
4. Buka **Settings → Pages** → *Source*: **Deploy from a branch** → Branch: **main**, folder **/ (root)** → **Save**.
5. Tunggu 1–2 menit. Alamatnya akan muncul di halaman itu, contoh:
   `https://username-anda.github.io/bd-area/`

> **Penting:** folder `vendor/` dan `icons/` harus ikut ter-upload sebagai folder. Upload lewat **komputer (Chrome/Edge)** dengan
> menyeret semua isi folder sekaligus. Kalau upload dari HP dan folder tidak bisa ikut, cukup upload `index.html`
> (dan `manifest.webmanifest`, `sw.js`) — aplikasi tetap tampil benar, library diambil dari internet.
>
> File `.nojekyll` diawali titik sehingga bisa tersembunyi di komputer. Kalau tidak ikut ter-upload, aplikasi tetap jalan; file itu hanya pengaman.

## Install di HP

- **Android (Chrome):** buka alamatnya → menu ⋮ → **Install aplikasi** / **Tambahkan ke layar utama**.
- **iPhone (Safari):** buka alamatnya → tombol **Bagikan** → **Tambahkan ke Layar Utama**.
- **Laptop (Chrome/Edge):** klik tombol **Install** di kanan atas aplikasi.

## Cara pakai singkat

1. **Tahap 1 – Area Manager:** klik **Upload Excel** dan pilih 1–3 file sekaligus (mis. Okt, Nov, Des).
   File resmi **"Data Area Manager - … - 08 Desember 2026.xlsx"** dikenali otomatis: bulan dan tanggal potong
   dibaca dari nama file, dan **Tahap 1 & 2 (club) langsung terisi**.
2. Klik **Bedah Outlet →** pada area bermasalah, lalu **Cek Fitness Mgr / Cek Sales Mgr** pada club merah.
3. Di Tahap 5–6 upload rapor PT / MC (mis. "Rapor PT Dec 2026.xlsx" yang berisi kolom per bulan).
4. **Full Funnel Root-Cause** merangkum semua zona merah dari Tahap 1 sampai 6.
5. **Excel / PDF** di kanan atas mengekspor tampilan yang sedang dibuka. **Template** mengunduh format Excel kosong.

### Aturan status
- **Zona merah:** pencapaian < 80% dari target, **atau** turun ≥ 10% dibanding bulan sebelumnya, **atau** turun ≥ 15% dalam 3 bulan.
- **Waspada:** pencapaian < 92% atau turun sedikit.
- Untuk data yang baru sampai tanggal tertentu (mis. s/d tgl 8), pencapaian dibandingkan dengan **laju waktu**
  (target × 8/31), supaya awal bulan tidak otomatis merah.
- Tren area dihitung dari club yang ada di semua bulan yang diupload, supaya perbandingannya setara.

## Privasi data
Repo GitHub Pages bersifat publik, tetapi **data Excel yang Anda upload tidak ikut ke GitHub** — hanya tersimpan di browser
perangkat yang dipakai. Jangan meng-commit file Excel ke repo.

## Memperbarui aplikasi
Upload ulang file yang berubah ke repo yang sama. Bila ingin semua perangkat langsung memuat versi baru,
ubah baris `const CACHE = 'bd-area-v2';` di `sw.js` menjadi `v3`, `v4`, dst.
