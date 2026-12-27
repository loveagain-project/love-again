# LOVE AGAIN — Workspace

Folder kerja untuk pengembangan LOVE AGAIN di VS Code.

## Status
Ini adalah WORKSPACE AWAL berbasis prototipe terakhir, bukan aplikasi final yang sudah selesai.
Fitur yang masih berupa demo/local storage belum boleh dianggap sudah terhubung ke Supabase atau AI sungguhan.

## Isi folder
- index.html, app.js, styles.css: frontend prototipe terakhir sebagai dasar pengembangan.
- assets/: gambar yang digunakan prototipe.
- supabase-config.js: konfigurasi Supabase yang sebelumnya diberikan. Jangan bagikan file ini secara publik.
- docs/LOVE_AGAIN_BACKUP.json: snapshot isi sembilan tabel pada saat audit (bukan full backup).
- docs/LOVE_AGAIN_DATABASE_AUDIT.txt: catatan struktur, fungsi, trigger, dan RLS berdasarkan hasil audit.

## Cara membuka
1. Ekstrak ZIP ini.
2. Buka VS Code.
3. Pilih File → Open Folder.
4. Pilih folder LOVE_AGAIN_FINAL.
5. Jangan menghapus atau menimpa proyek lama.

## Penting
- Jangan jalankan SQL migrasi sebelum ditinjau dan diuji.
- Jangan memasukkan service-role key, secret key, password, atau token ke frontend.
- Publishable/anon key di frontend bukan pengganti kebijakan RLS yang aman.
- Snapshot JSON hanya berisi data tabel yang diaudit; tidak mencadangkan Auth users, Storage objects, Edge Functions, secrets, atau seluruh konfigurasi proyek.
