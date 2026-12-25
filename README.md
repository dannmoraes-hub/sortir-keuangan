# Sortir Keuangan

Aplikasi Android untuk mencatat keuangan pribadi. Tanpa akun dan tanpa server: data tersimpan di HP masing-masing.

## Fitur
- Catat pemasukan dan pengeluaran, misalnya `25rb` atau `1,5jt`
- Anggaran per kategori dan tabungan wishlist
- Pengingat dengan jam dan hari pilihan, hanya bila hari itu belum mencatat
- Cadangkan, pulihkan, dan ekspor CSV

## Persiapan (sekali saja)
1. Buat repo GitHub (sebaiknya **Private**), upload semua isi proyek, termasuk folder `.github`.
2. Buka **Settings → Secrets and variables → Actions → New repository secret**.
   - Nama: `KEYSTORE_BASE64`
   - Isi: seluruh teks di `KUNCI_RAHASIA.txt`

## Build APK
| Versi | Workflow di tab Actions | Artifact | ID aplikasi |
|---|---|---|---|
| Pribadi | Build APK | `sortir-keuangan-apk` | `com.sortir.keuangan` |
| Demo (untuk dibagikan) | Build APK Demo | `sortir-demo-apk` | `com.sortir.keuangan.demo` |

Pilih workflow, ketuk **Run workflow**, tunggu centang hijau, unduh artifact, ekstrak, lalu pasang APK-nya. Kedua versi bisa terpasang berdampingan.

## Isi folder
| Lokasi | Isi |
|---|---|
| `www/index.html` | Seluruh aplikasi |
| `resources/` | Ikon dan layar pembuka |
| `scripts/buat-demo.js` | Pembuat varian demo saat build |
| `tests/` | Tes jadwal pengingat |

Cukup edit `www/index.html`; versi demo dibuat otomatis dari berkas yang sama.

## Catatan
- **Cadangkan data** lewat menu Data sebelum memperbarui atau menghapus aplikasi.
- Pengingat tidak turun sebagai banner? Aktifkan *Pop-up / Spanduk* di Setelan HP → Aplikasi → Notifikasi.
- Jam pengingat bisa meleset karena penghemat baterai Android.
- Simpan `KUNCI_RAHASIA.txt` baik-baik. **Jangan diupload atau dibagikan.**
- APK ini untuk dipasang langsung, belum disiapkan untuk Play Store.
