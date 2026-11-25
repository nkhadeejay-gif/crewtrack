# CrewTrack — Increment Sprint 2

Versi lanjutan prototype CrewTrack yang mempertahankan Sprint 1 (US-01, US-02, US-03) dan menambahkan UI Sprint 2 sesuai laporan Kelompok 4:

- **US-04:** Daftar video baru dengan status **Pending Parsing**. Ada tombol **Muat Video Demo**, input video manual, dan endpoint opsional `/api/youtube` untuk mengambil 20 unggahan terbaru dari channel ITS TV menggunakan YouTube Data API v3.
- **US-05:** Parser credit berbasis SOP `[CREDITS]` dan baris `Jobdesk: Nama Kru`, mencocokkan kru/jobdesk dengan master Sprint 1, menghasilkan draf dengan snapshot bobot poin.
- **US-06:** Antrean **Needs Review** untuk credit salah format, jobdesk tidak ditemukan, nama kru tidak ditemukan, atau kru nonaktif. Sekretariat dapat memilih kru/jobdesk yang tepat dan memindahkan hasil koreksi ke status **Draft** (bukan Verified).

## Uji cepat demo

1. Buka `index.html` atau website Vercel.
2. Login sebagai `sekretariat@itstv.demo` dengan password `demo123`.
3. Pilih **Video YouTube** → **Muat Video Demo**.
4. Klik **Proses Credit** di setiap video. Satu video berisi contoh kesalahan penulisan.
5. Pilih **Cek Manual** untuk memperbaiki credit yang gagal dikenali.
6. Lihat draf poin, termasuk nilai hasil pencocokan dengan master jobdesk.

Data Sprint 1 menggunakan **key localStorage yang sama** sehingga perubahan kru/divisi/jobdesk dari versi sebelumnya di browser yang sama tetap dipertahankan. Jika sebelumnya nama kru telah diedit, data video demo mungkin memerlukan koreksi manual.

## Opsional: aktifkan YouTube API asli di Vercel

1. Buat YouTube Data API v3 key dari Google Cloud Console dan batasi penggunaannya untuk API tersebut.
2. Dapatkan **YouTube Channel ID** resmi (format diawali `UC...`) dari channel yang hendak dimonitor.
3. Vercel → Project **crewtrack** → **Settings → Environment Variables**:
   - `YOUTUBE_API_KEY` = key API (simpan sebagai variabel server, jangan masukkan ke HTML/GitHub)
   - `YOUTUBE_CHANNEL_ID` = Channel ID ITS TV
4. **Redeploy** agar konfigurasi aktif.
5. Login Sekretariat → **Video YouTube** → **Cek YouTube ITS TV**.

Endpoint menggunakan **channel uploads playlist → playlistItems → videos** sehingga mengambil judul, ID, tanggal publikasi, dan **deskripsi lengkap** video. Terdapat cache 30 menit best-effort dalam instance dan cache CDN. Auto-check di browser hanya dijalankan ketika Sekretariat membuka halaman Video YouTube. Tidak ada server-side scheduled polling permanen; perlu cron + database untuk memenuhi US-04 secara penuh.

## Deployment pada project Vercel lama

Jangan buat Vercel project baru. Pada repository GitHub `crewtrack` lama, **replace** file `index.html` dan `README.md`, biarkan `vercel.json`, lalu **tambahkan folder `api` berisi `youtube.js`**. Commit ke branch yang telah dihubungkan ke Vercel (`main`); Vercel akan membuat deployment baru otomatis jika integrasi aktif.

## Batasan dan keamanan

- **Prototype**, bukan sistem produksi. Login/role masih simulasi frontend, data master/video/draf hanya di localStorage per browser/perangkat; belum ada database bersama atau sistem verifikasi sebenarnya.
- API key hanya pada environment server Vercel. Namun endpoint `/api/youtube` contoh belum dilindungi login server-side. Untuk produksi, tambahkan autentikasi, pembatasan request terpusat, dan penyimpanan data di server.
- Parsing saat ini dipicu manual per video; belum menjamin draf terbentuk maksimal 1 jam setelah deteksi. Pengecekan video tidak otomatis bila aplikasi ditutup.
- Nilai poin yang disimpan sebagai draf tidak berubah ketika bobot pada master jobdesk diubah setelah parsing. Verifikasi historis diselesaikan di Sprint 4.
- Data demo **fiktif** dan tidak boleh dianggap sebagai data resmi ITS TV.

## Akun demo

| Role | Email | Password |
|---|---|---|
| Sekretariat | sekretariat@itstv.demo | demo123 |
| PIC / Kadiv | pic@itstv.demo | demo123 |
| Kru | kru@itstv.demo | demo123 |
| Pimpinan | pimpinan@itstv.demo | demo123 |
