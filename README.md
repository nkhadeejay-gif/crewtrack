# CrewTrack — Sprint 1 Interactive Prototype

Prototype statis berdasarkan *Laporan Sprint 0 Kelompok 4* untuk ITS TV, fokus pada US-01 (login dan empat role), US-02 (master kru dan divisi), dan US-03 (master jobdesk dan aturan poin).

## Menjalankan

Buka `index.html` langsung di browser. Tidak diperlukan instalasi atau server. Alternatif: jalankan `python -m http.server 8000` di folder ini dan buka `http://localhost:8000`.

## Akun demo

| Role | Email | Password |
|---|---|---|
| Sekretariat | sekretariat@itstv.demo | demo123 |
| PIC/Kadiv | pic@itstv.demo | demo123 |
| Kru | kru@itstv.demo | demo123 |
| Pimpinan | pimpinan@itstv.demo | demo123 |

Gunakan tombol role di layar login untuk mengisi kredensial secara otomatis.

## Batasan penting

- Ini **prototype front-end** untuk demonstrasi, **bukan** sistem autentikasi yang aman. Semua kredensial demo berada di JavaScript dan pembatasan role dilakukan di browser saja.
- Perubahan data tersimpan dalam `localStorage` **per browser/perangkat**, tidak dibagikan ke pengguna lain dan dapat hilang jika data browser dibersihkan.
- Nama kru, NRP, alamat kontak, dan nilai bobot tambahan adalah **data fiktif untuk demo**, bukan data resmi ITS TV.
- Riwayat transaksi poin belum ada. Prinsip pembekuan poin historis di US-03 ditulis sebagai catatan desain dan perlu diimplementasikan dengan snapshot bobot ketika modul transaksi dibuat di sprint lanjutan.
- Integrasi YouTube, penugasan, dashboard workload, verifikasi dan ekspor data bukan bagian Sprint 1.
- Untuk memenuhi acceptance criteria secara penuh dalam aplikasi produksi, ganti login simulasi dengan autentikasi server-side, database terpusat dan kontrol akses pada backend (mis. Supabase Auth + RLS).

## Deploy ke Vercel

1. Buat repository GitHub, unggah `index.html`, `vercel.json`, dan README.md ke root repository.
2. Buka https://vercel.com/new dan import repository tadi.
3. Framework preset: **Other**; root directory: `./`; build command: kosong; output directory: kosong.
4. Klik **Deploy** dan gunakan tautan `*.vercel.app` yang diberikan Vercel.

Atau upload folder ke layanan static hosting seperti Netlify Drop.
