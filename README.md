# Undangan Digital Web

Proyek undangan digital statis siap deploy ke Vercel, Netlify, atau GitHub Pages.

## Deploy ke Vercel
Proyek ini tidak memerlukan proses build. File HTML dan aset berada langsung di root proyek, dan `vercel.json` mengatur root tersebut sebagai output statis. Pastikan **Root Directory** Vercel menunjuk ke root repository dan **Framework Preset** menggunakan **Other**.

## Cara Edit Konten
1. Buka `admin.html` di browser (atau akses `/admin.html` setelah deploy).
2. Ubah data mempelai, tanggal, lokasi, hiburan, turut mengundang, rekening, foto cover, foto tiap mempelai, galeri, dan QRIS.
3. Klik **Live Preview** untuk mengecek tampilan.
4. Klik **Download config.js**, lalu timpa file `config.js` di folder proyek ini dan lakukan `git push`.

## Musik Latar
Musik latar disediakan sebagai aset statis di `assets/music.wav`, dan `musicUrl` di `config.js` menunjuk ke path relatif tersebut. Pastikan folder `assets` ikut dipublikasikan bersama file proyek. Untuk mengganti musik, ganti file aset atau ubah `musicUrl` melalui admin dengan path/URL audio yang dapat diakses."# undangan" 

## RSVP dan Ucapan (Supabase)
1. Buat proyek Supabase, lalu buka **SQL Editor** dan jalankan isi file `supabase.sql` satu kali.
2. Salin **Project URL** dan **publishable key** dari pengaturan API proyek. Jangan gunakan `secret` atau `service_role` key.
3. Buka `admin.html`, masuk tab **Media & RSVP**, isi kedua nilai Supabase, lalu klik **Download config.js**.
4. Ganti `config.js` di proyek dengan file yang diunduh dan deploy ulang.

RSVP dan ucapan yang dikirim akan disimpan di Supabase dan ditampilkan kepada semua pengunjung undangan. Kebijakan database hanya mengizinkan pembacaan dan pengiriman; pengunjung tidak dapat mengubah atau menghapus data. Karena endpoint kirim bersifat publik, jangan minta tamu mengirim informasi sensitif."# undangan"
