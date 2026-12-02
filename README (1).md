# CrewTrack — Increment Sprint 3 & 4

Prototype CrewTrack (ITS TV) untuk mata kuliah Manajemen Proyek Tangkas, Kelompok 4.
Versi ini mempertahankan Sprint 1–2 (US-01 s/d US-06) dan menambahkan:

| Sprint | User story | Fitur | Role |
|---|---|---|---|
| 3 | US-07 | **Penugasan Kegiatan Non-YouTube**: form nama kegiatan, tanggal, divisi, daftar kru + jobdesk. Otomatis membuat draf poin. | PIC, Sekretariat |
| 3 | US-08 | **Dashboard Workload**: mingguan/bulanan, per kru & per divisi, status Low/Ideal/Overload, grafik tren, ambang batas dapat diatur. | Sekretariat, PIC, Pimpinan |
| 3 | US-09 | **Poin Saya**: total poin Verified, draf diproses, riwayat, beban kerja pribadi (hanya data milik sendiri). | Kru |
| 4 | US-10 | **Verifikasi Poin**: approve satuan / terpilih / semua tampil. Status Draft → Verified, log petugas + waktu. | Sekretariat |
| 4 | US-11 | **Kelengkapan Data**: badge *Data Poin Complete* / *Pending Cross-check*, peringatan kegiatan selesai tapi belum Verified. | Sekretariat |
| 4 | US-12 | **Ekspor Rekap**: filter bulan/semester, **.xlsx** (2 sheet) dan **CSV**. | Sekretariat |

## Uji cepat demo

1. Login `sekretariat@itstv.demo` / `demo123` → Dashboard → **Muat Data Demo Sprint 3–4**.
2. **Dashboard Workload**: coba Mingguan/Bulanan, panah periode, filter divisi, ⚙ ambang batas.
3. Login `pic@itstv.demo` → **Penugasan Kegiatan** → isi form → Simpan (draf poin otomatis terbentuk).
4. Login `kru@itstv.demo` (Alya) lalu `kru2@itstv.demo` (Bima) → **Poin Saya** (masing-masing hanya melihat datanya).
5. Login Sekretariat → **Verifikasi Poin** → Approve → cek **Kelengkapan Data** → **Ekspor Rekap**.

## Akun demo

| Role | Email | Password |
|---|---|---|
| Sekretariat | sekretariat@itstv.demo | demo123 |
| PIC / Kadiv (Divisi Produksi) | pic@itstv.demo | demo123 |
| Kru (terhubung ke Alya Putri) | kru@itstv.demo | demo123 |
| Kru 2 (terhubung ke Bima Pratama) | kru2@itstv.demo | demo123 |
| Pimpinan | pimpinan@itstv.demo | demo123 |

## Aturan yang dipakai (asumsi, mohon dikonfirmasi ke ITS TV)

- **Ambang workload** (poin aktif = Draft + Verified): mingguan Low < 8, Ideal 8–30, Overload > 30; bulanan Low < 20, Ideal 20–90, Overload > 90. Bisa diubah lewat tombol *Atur ambang batas*.
- **Semester**: Gasal = Agustus–Januari, Genap = Februari–Juli.
- **Poin Verified bersifat final**: nilai poin disalin saat draf dibuat. Video/kegiatan yang sudah punya poin Verified dikunci (tidak bisa diproses ulang/dihapus).
- **Kolom ekspor** (konstanta `EXPORT_HEAD` di kode) masih draf; sesuaikan dengan format SPS Sekretariat.
- Poin berstatus *Needs Review* tidak dihitung di workload/ekspor sebelum dikoreksi.

## Opsional: YouTube API asli di Vercel

Sama seperti Sprint 2: set `YOUTUBE_API_KEY` dan `YOUTUBE_CHANNEL_ID` di Vercel → Settings → Environment Variables, lalu Redeploy.

## Deployment

Pada repository `crewtrack` yang sudah terhubung Vercel: **replace `index.html` dan `README.md`**. `vercel.json` dan `api/youtube.js` tidak berubah. Commit ke `main`, Vercel akan deploy otomatis.

## Batasan

- **Prototype**: login/role masih simulasi frontend; data tersimpan di localStorage per browser/perangkat (belum ada database bersama). Pembatasan akses (mis. kru hanya melihat data sendiri) berlaku di tampilan, belum dijamin server-side.
- Endpoint `/api/youtube` belum dilindungi login server-side.
- Parsing credit dipicu manual, belum terjadwal 24 jam.
- Data demo **fiktif**, bukan data resmi ITS TV.
