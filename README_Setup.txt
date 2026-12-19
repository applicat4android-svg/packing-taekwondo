PACKING CHECKLIST TAEKWONDO — NETLIFY FUNCTION PROXY

Paket ini menjaga frontend/domain Netlify dan Google Sheets sebagai database.
Browser memanggil Netlify Function satu domain; function server-side meneruskan ke Apps Script.

FILE:
- index.html
- netlify/functions/packing-api.js
- netlify.toml

PENTING:
1. Apps Script Code.gs tetap seperti versi yang sekarang sudah sukses menghasilkan data JSON.
2. Gunakan URL Web App asli dari Apps Script > Deploy > Manage deployments > Web app URL.
   Format umumnya https://script.google.com/macros/s/DEPLOYMENT_ID/exec
   Jangan gunakan URL script.googleusercontent.com/macros/echo hasil redirect.
3. Function ini meminta Apps Script menghasilkan JSON biasa dengan ?api=list atau ?api=update.
   Script doGet yang dibagikan sudah mendukung JSON biasa jika callback tidak diberikan.

DEPLOY:
Cara termudah untuk Netlify Functions adalah deploy via Git repository (GitHub) atau Netlify CLI.
Upload HTML saja melalui Netlify Drop tidak cukup untuk menjalankan folder netlify/functions.

A. VIA GITHUB
1. Buat folder lokal berisi file paket ini.
2. Buat repository GitHub baru dan upload ketiga file/folder.
3. Di Netlify: Add new site > Import an existing project > GitHub, pilih repository.
4. Build settings: Build command kosong (atau npm run build jika diminta), Publish directory: .
5. Deploy site.
6. Site configuration > Environment variables > Add variable:
   Key: APPS_SCRIPT_URL
   Value: URL Apps Script asli yang berakhiran /exec
7. Trigger deploy ulang (Deploys > Trigger deploy > Clear cache and deploy site).

B. VIA NETLIFY CLI (jika sudah terpasang Node.js)
Di terminal pada folder paket:
  npm install -g netlify-cli
  netlify login
  netlify init
  netlify deploy --prod

Environment variable APPS_SCRIPT_URL harus ditambahkan di Netlify dashboard, lalu deploy ulang.

TES:
Buka:
  https://DOMAIN-NETLIFY-ANDA/.netlify/functions/packing-api?api=list
Hasil harus JSON seperti {"ok":true,"items":[...]}.
Jika tes function berhasil, buka domain utama untuk checklist.

KEAMANAN:
- Akses baca daftar bersifat publik untuk web app publik.
- Update status juga dapat diakses publik jika Config!B4 kosong; sebaiknya set PIN di Config!B4.
- PIN di URL query bisa tercatat pada log request; ini cocok untuk checklist non-sensitif saja, bukan data rahasia.
- Jangan simpan data pribadi sensitif di Sheet publik.
