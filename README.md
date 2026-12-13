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
