const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.set('view engine', 'ejs');

const namaSekolah = 'SMAN 1 UNGGULAN';
const alamatSekolah = 'Jl. Pendidikan No. 123, Jakarta';
const teleponSekolah = '(021) 1234-5678';

const daftarGuru = [
  { nama: 'Muhammad Firdaus Sriyadi', mataPelajaran: 'Matematika', nip: '197501011999031001' },
  { nama: 'Siti Nurhaliza', mataPelajaran: 'Bahasa Indonesia', nip: '198002152005012002' },
  { nama: 'Ahmad Hidayat', mataPelajaran: 'Fisika', nip: '198506202010011003' },
  { nama: 'Dewi Lestari', mataPelajaran: 'Bahasa Inggris', nip: '199003102015032001' }
];

const daftarSiswa = [
  { nama: 'Andi Pratama', kelas: 'X-1', nis: '2025001' },
  { nama: 'Rina Wati', kelas: 'X-1', nis: '2025002' },
  { nama: 'Budi Setiawan', kelas: 'XI-2', nis: '2023015' },
  { nama: 'Sari Melati', kelas: 'XI-2', nis: '2023016' },
  { nama: 'Doni Firmansyah', kelas: 'XII-1', nis: '2022030' }
];

const kegiatanEkstrakurikuler = [
  { nama: 'Pramuka', hari: 'Jumat', pembina: 'Pak Agus' },
  { nama: 'Basket', hari: 'Selasa & Kamis', pembina: 'Bu Fitri' },
  { nama: 'Robotika', hari: 'Rabu', pembina: 'Pak Hendra' },
  { nama: 'Teater', hari: 'Sabtu', pembina: 'Bu Maya' }
];

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${namaSekolah}</title>
      <style>
        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
        }
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          line-height: 1.6; 
          color: #333; 
        }
        header { 
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); 
          color: white; 
          padding: 32px 0; 
          text-align: center; 
          box-shadow: 0 2px 8px rgba(0,0,0,0.1); 
        }
        header h1 { 
          font-size: 2.5em; 
          margin-bottom: 8px; 
        }
        header p { 
          font-size: 1.1em; 
          opacity: 0.9; 
        }
        nav { 
          background: #34495e; 
          padding: 0; 
          box-shadow: 0 2px 4px rgba(0,0,0,0.1); 
        }
        nav ul { 
          list-style: none; 
          display: flex; 
          justify-content: center; 
          flex-wrap: wrap; 
        }
        nav ul li { 
          margin: 0; 
        }
        nav ul li a { 
          display: block; 
          color: white; 
          padding: 16px 24px; 
          text-decoration: none; 
          transition: background 0.3s; 
        }
        nav ul li a:hover { 
          background: #2c3e50; 
        }
        .container { 
          max-width: 1200px; 
          margin: 0 auto; 
          padding: 40px 20px; 
        }
        .hero { 
          text-align: center; 
          padding: 48px 20px; 
          background: #f8f9fa; 
          border-radius: 8px; 
          margin-bottom: 32px; 
        }
        .hero h2 { 
          color: #2c3e50; 
          margin-bottom: 16px; 
          font-size: 2em; 
        }
        .hero p { 
          font-size: 1.1em; 
          color: #555; 
          max-width: 800px; 
          margin: 0 auto; 
        }
        .info-grid { 
          display: grid; 
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); 
          gap: 24px; 
          margin-top: 32px; 
        }
        .info-card { 
          background: white; 
          padding: 24px; 
          border-radius: 8px; 
          box-shadow: 0 2px 8px rgba(0,0,0,0.1); 
          transition: transform 0.3s; 
        }
        .info-card:hover { 
          transform: translateY(-4px); 
          box-shadow: 0 4px 12px rgba(0,0,0,0.15); 
        }
        .info-card h3 { 
          color: #3498db; 
          margin-bottom: 12px; 
          font-size: 1.3em; 
        }
        footer { 
          background: #2c3e50; 
          color: white; 
          text-align: center; 
          padding: 24px 0; 
          margin-top: 48px; 
        }
      </style>
    </head>
    <body>
      <header>
        <h1>${namaSekolah}</h1>
        <p>Membentuk Generasi Unggul dan Berakhlak Mulia</p>
      </header>

      <nav>
        <ul>
          <li><a href="/">Beranda</a></li>
          <li><a href="/tentang">Tentang</a></li>
          <li><a href="/guru">Data Guru</a></li>
          <li><a href="/siswa">Data Siswa</a></li>
          <li><a href="/ekstrakurikuler">Ekstrakurikuler</a></li>
          <li><a href="/berita">Berita</a></li>
          <li><a href="/galeri">Galeri</a></li>
          <li><a href="/kontak">Kontak</a></li>
          <li><a href="/kontak-form">Form Kontak</a></li>
        </ul>
      </nav>

      <div class="container">
        <div class="hero">
          <h2>Selamat Datang di ${namaSekolah}</h2>
          <p>Kami berkomitmen untuk memberikan pendidikan berkualitas yang mengembangkan potensi akademik dan karakter siswa. Dengan fasilitas modern dan tenaga pengajar berpengalaman, kami siap membimbing siswa menuju masa depan yang gemilang.</p>
        </div>

        <div class="info-grid">
          <div class="info-card">
            <h3>Visi</h3>
            <p>Menjadi sekolah unggulan yang menghasilkan lulusan berprestasi, berkarakter, dan siap menghadapi tantangan global.</p>
          </div>
          <div class="info-card">
            <h3>Misi</h3>
            <p>Siswa diterima di PTN dan PTLN unggulan dalam dan luar negeri</p>
          </div>
          <div class="info-card">
            <h3>Fasilitas</h3>
            <p>Ruang kelas ber-AC, laboratorium lengkap, perpustakaan digital, dan lapangan olahraga modern.</p>
          </div>
        </div>
      </div>

      <footer>
        <p>&copy; 2025 ${namaSekolah}. Semua hak dilindungi.</p>
      </footer>
    </body>
    </html>
  `);
});

app.get('/tentang', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Tentang - ${namaSekolah}</title>
      <style>
        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
        }
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          line-height: 1.6; 
          color: #333; 
        }
        header { 
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); 
          color: white; 
          padding: 32px 0; 
          text-align: center; 
        }
        header h1 { 
          font-size: 2.5em; 
        }
        nav { 
          background: #34495e; 
          padding: 0; 
        }
        nav ul { 
          list-style: none; 
          display: flex; 
          justify-content: center; 
          flex-wrap: wrap; 
        }
        nav ul li a { 
          display: block; 
          color: white; 
          padding: 16px 24px; 
          text-decoration: none; 
          transition: background 0.3s; 
        }
        nav ul li a:hover { 
          background: #2c3e50; 
        }
        .container { 
          max-width: 1200px; 
          margin: 0 auto; 
          padding: 40px 20px; 
        }
        .content { 
          background: white; 
          padding: 32px; 
          border-radius: 8px; 
          box-shadow: 0 2px 8px rgba(0,0,0,0.1); 
        }
        .content h2 { 
          color: #2c3e50; 
          margin-bottom: 16px; 
          font-size: 1.8em; 
        }
        .content h3 { 
          color: #3498db; 
          margin-top: 24px; 
          margin-bottom: 12px; 
        }
        .content p { 
          margin-bottom: 16px; 
        }
        footer { 
          background: #2c3e50; 
          color: white; 
          text-align: center; 
          padding: 24px 0; 
          margin-top: 48px; 
        }
      </style>
    </head>
    <body>
      <header>
        <h1>${namaSekolah}</h1>
      </header>

      <nav>
        <ul>
          <li><a href="/">Beranda</a></li>
          <li><a href="/tentang">Tentang</a></li>
          <li><a href="/guru">Data Guru</a></li>
          <li><a href="/siswa">Data Siswa</a></li>
          <li><a href="/ekstrakurikuler">Ekstrakurikuler</a></li>
          <li><a href="/berita">Berita</a></li>
          <li><a href="/galeri">Galeri</a></li>
          <li><a href="/kontak">Kontak</a></li>
          <li><a href="/kontak-form">Form Kontak</a></li>
        </ul>
      </nav>

      <div class="container">
        <div class="content">
          <h2>Tentang ${namaSekolah}</h2>
          <p>${namaSekolah} didirikan dengan tujuan memberikan pendidikan berkualitas tinggi yang mengembangkan potensi akademik dan non-akademik siswa secara optimal.</p>

          <h3>Visi</h3>
          <p>Menjadi sekolah unggulan yang menghasilkan lulusan berprestasi, berkarakter, dan siap menghadapi tantangan global dengan dilandasi nilai-nilai moral dan etika.</p>

          <h3>Misi</h3>
          <ul style="margin-left: 20px;">
            <li>Menyelenggarakan pendidikan berkualitas dengan kurikulum nasional plus</li>
            <li>Mengembangkan metode pembelajaran inovatif berbasis teknologi</li>
            <li>Membentuk karakter siswa yang berakhlak mulia dan bertanggung jawab</li>
            <li>Memfasilitasi pengembangan bakat dan minat siswa melalui berbagai kegiatan</li>
            <li>Menciptakan lingkungan belajar yang kondusif dan inspiratif</li>
          </ul>

          <h3>Fasilitas</h3>
          <ul style="margin-left: 20px;">
            <li>Ruang kelas ber-AC dengan LCD proyektor</li>
            <li>Laboratorium IPA (Fisika, Kimia, Biologi)</li>
            <li>Laboratorium Komputer dengan koneksi internet</li>
            <li>Perpustakaan digital dengan koleksi ribuan buku</li>
            <li>Lapangan olahraga (basket, futsal, voli)</li>
            <li>Aula serbaguna untuk kegiatan sekolah</li>
            <li>Kantin dengan menu sehat dan bergizi</li>
          </ul>
        </div>
      </div>

      <footer>
        <p>&copy; 2025 ${namaSekolah}. Semua hak dilindungi.</p>
      </footer>
    </body>
    </html>
  `);
});

app.get('/guru', (req, res) => {
  let daftarGuruHTML = daftarGuru.map(guru => `
    <tr>
      <td>${guru.nama}</td>
      <td>${guru.mataPelajaran}</td>
      <td>${guru.nip}</td>
    </tr>
  `).join('');

  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Data Guru - ${namaSekolah}</title>
      <style>
        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
        }
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          line-height: 1.6; 
          color: #333; 
        }
        header { 
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); 
          color: white; 
          padding: 32px 0; 
          text-align: center; 
        }
        header h1 { 
          font-size: 2.5em; 
        }
        nav { 
          background: #34495e; 
          padding: 0; 
        }
        nav ul { 
          list-style: none; 
          display: flex; 
          justify-content: center; 
          flex-wrap: wrap; 
        }
        nav ul li a { 
          display: block; 
          color: white; 
          padding: 16px 24px; 
          text-decoration: none; 
          transition: background 0.3s; 
        }
        nav ul li a:hover { 
          background: #2c3e50; 
        }
        .container { 
          max-width: 1200px; 
          margin: 0 auto; 
          padding: 40px 20px; 
        }
        .content { 
          background: white; 
          padding: 32px; 
          border-radius: 8px; 
          box-shadow: 0 2px 8px rgba(0,0,0,0.1); 
        }
        .content h2 { 
          color: #2c3e50; 
          margin-bottom: 24px; 
          font-size: 1.8em; 
        }
        table { 
          width: 100%; 
          border-collapse: collapse; 
          margin-top: 16px; 
        }
        th, td { 
          padding: 12px; 
          text-align: left; 
          border-bottom: 1px solid #ddd; 
        }
        th { 
          background: #3498db; 
          color: white; 
          font-weight: 600; 
        }
        tr:hover { 
          background: #f5f5f5; 
        }
        footer { 
          background: #2c3e50; 
          color: white; 
          text-align: center; 
          padding: 24px 0; 
          margin-top: 48px; 
        }
      </style>
    </head>
    <body>
      <header>
        <h1>${namaSekolah}</h1>
      </header>

      <nav>
        <ul>
          <li><a href="/">Beranda</a></li>
          <li><a href="/tentang">Tentang</a></li>
          <li><a href="/guru">Data Guru</a></li>
          <li><a href="/siswa">Data Siswa</a></li>
          <li><a href="/ekstrakurikuler">Ekstrakurikuler</a></li>
          <li><a href="/berita">Berita</a></li>
          <li><a href="/galeri">Galeri</a></li>
          <li><a href="/kontak">Kontak</a></li>
          <li><a href="/kontak-form">Form Kontak</a></li>
        </ul>
      </nav>

      <div class="container">
        <div class="content">
          <h2>Data Guru</h2>
          <p>Berikut adalah daftar guru pengajar di ${namaSekolah}:</p>
          <table>
            <thead>
              <tr>
                <th>Nama Guru</th>
                <th>Mata Pelajaran</th>
                <th>NIP</th>
              </tr>
            </thead>
            <tbody>
              ${daftarGuruHTML}
            </tbody>
          </table>
        </div>
      </div>

      <footer>
        <p>&copy; 2025 ${namaSekolah}. Semua hak dilindungi.</p>
      </footer>
    </body>
    </html>
  `);
});

app.get('/siswa', (req, res) => {
  let daftarSiswaHTML = daftarSiswa.map(siswa => `
    <tr>
      <td>${siswa.nama}</td>
      <td>${siswa.kelas}</td>
      <td>${siswa.nis}</td>
    </tr>
  `).join('');

  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Data Siswa - ${namaSekolah}</title>
      <style>
        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
        }
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          line-height: 1.6; 
          color: #333; 
        }
        header { 
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); 
          color: white; 
          padding: 32px 0; 
          text-align: center; 
        }
        header h1 { 
          font-size: 2.5em; 
        }
        nav { 
          background: #34495e; 
          padding: 0; 
        }
        nav ul { 
          list-style: none; 
          display: flex; 
          justify-content: center; 
          flex-wrap: wrap; 
        }
        nav ul li a { 
          display: block; 
          color: white; 
          padding: 16px 24px; 
          text-decoration: none; 
          transition: background 0.3s; 
        }
        nav ul li a:hover { 
          background: #2c3e50; 
        }
        .container { 
          max-width: 1200px; 
          margin: 0 auto; 
          padding: 40px 20px; 
        }
        .content { 
          background: white; 
          padding: 32px; 
          border-radius: 8px; 
          box-shadow: 0 2px 8px rgba(0,0,0,0.1); 
        }
        .content h2 { 
          color: #2c3e50; 
          margin-bottom: 24px; 
          font-size: 1.8em; 
        }
        table { 
          width: 100%; 
          border-collapse: collapse; 
          margin-top: 16px; 
        }
        th, td { 
          padding: 12px; 
          text-align: left; 
          border-bottom: 1px solid #ddd; 
        }
        th { 
          background: #3498db; 
          color: white; 
          font-weight: 600; 
        }
        tr:hover { 
          background: #f5f5f5; 
        }
        footer { 
          background: #2c3e50; 
          color: white; 
          text-align: center; 
          padding: 24px 0; 
          margin-top: 48px; 
        }
      </style>
    </head>
    <body>
      <header>
        <h1>${namaSekolah}</h1>
      </header>

      <nav>
        <ul>
          <li><a href="/">Beranda</a></li>
          <li><a href="/tentang">Tentang</a></li>
          <li><a href="/guru">Data Guru</a></li>
          <li><a href="/siswa">Data Siswa</a></li>
          <li><a href="/ekstrakurikuler">Ekstrakurikuler</a></li>
          <li><a href="/berita">Berita</a></li>
          <li><a href="/galeri">Galeri</a></li>
          <li><a href="/kontak">Kontak</a></li>
          <li><a href="/kontak-form">Form Kontak</a></li>
        </ul>
      </nav>

      <div class="container">
        <div class="content">
          <h2>Data Siswa</h2>
          <p>Berikut adalah daftar siswa di ${namaSekolah}:</p>
          <table>
            <thead>
              <tr>
                <th>Nama Siswa</th>
                <th>Kelas</th>
                <th>NIS</th>
              </tr>
            </thead>
            <tbody>
              ${daftarSiswaHTML}
            </tbody>
          </table>
        </div>
      </div>

      <footer>
        <p>&copy; 2025 ${namaSekolah}. Semua hak dilindungi.</p>
      </footer>
    </body>
    </html>
  `);
});

app.get('/ekstrakurikuler', (req, res) => {
  let daftarEkskulHTML = kegiatanEkstrakurikuler.map(ekskul => `
    <div class="ekskul-card">
      <h3>${ekskul.nama}</h3>
      <p><strong>Hari:</strong> ${ekskul.hari}</p>
      <p><strong>Pembina:</strong> ${ekskul.pembina}</p>
    </div>
  `).join('');

  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Ekstrakurikuler - ${namaSekolah}</title>
      <style>
        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
        }
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          line-height: 1.6; 
          color: #333; 
        }
        header { 
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); 
          color: white; 
          padding: 32px 0; 
          text-align: center; 
        }
        header h1 { 
          font-size: 2.5em; 
        }
        nav { 
          background: #34495e; 
          padding: 0; 
        }
        nav ul { 
          list-style: none; 
          display: flex; 
          justify-content: center; 
          flex-wrap: wrap; 
        }
        nav ul li a { 
          display: block; 
          color: white; 
          padding: 16px 24px; 
          text-decoration: none; 
          transition: background 0.3s; 
        }
        nav ul li a:hover { 
          background: #2c3e50; 
        }
        .container { 
          max-width: 1200px; 
          margin: 0 auto; 
          padding: 40px 20px; 
        }
        .content { 
          background: white; 
          padding: 32px; 
          border-radius: 8px; 
          box-shadow: 0 2px 8px rgba(0,0,0,0.1); 
        }
        .content h2 { 
          color: #2c3e50; 
          margin-bottom: 24px; 
          font-size: 1.8em; 
        }
        .ekskul-grid { 
          display: grid; 
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); 
          gap: 24px; 
          margin-top: 24px; 
        }
        .ekskul-card { 
          background: #f8f9fa; 
          padding: 24px; 
          border-radius: 8px; 
          border-left: 4px solid #3498db; 
          transition: transform 0.3s; 
        }
        .ekskul-card:hover { 
          transform: translateY(-4px); 
          box-shadow: 0 4px 12px rgba(0,0,0,0.1); 
        }
        .ekskul-card h3 { 
          color: #2c3e50; 
          margin-bottom: 12px; 
        }
        .ekskul-card p { 
          margin: 8px 0; 
        }
        footer { 
          background: #2c3e50; 
          color: white; 
          text-align: center; 
          padding: 24px 0; 
          margin-top: 48px; 
        }
      </style>
    </head>
    <body>
      <header>
        <h1>${namaSekolah}</h1>
      </header>

      <nav>
        <ul>
          <li><a href="/">Beranda</a></li>
          <li><a href="/tentang">Tentang</a></li>
          <li><a href="/guru">Data Guru</a></li>
          <li><a href="/siswa">Data Siswa</a></li>
          <li><a href="/ekstrakurikuler">Ekstrakurikuler</a></li>
          <li><a href="/berita">Berita</a></li>
          <li><a href="/galeri">Galeri</a></li>
          <li><a href="/kontak">Kontak</a></li>
          <li><a href="/kontak-form">Form Kontak</a></li>
        </ul>
      </nav>

      <div class="container">
        <div class="content">
          <h2>Kegiatan Ekstrakurikuler</h2>
          <p>Berbagai kegiatan ekstrakurikuler untuk mengembangkan bakat dan minat siswa:</p>
          <div class="ekskul-grid">
            ${daftarEkskulHTML}
          </div>
        </div>
      </div>

      <footer>
        <p>&copy; 2025 ${namaSekolah}. Semua hak dilindungi.</p>
      </footer>
    </body>
    </html>
  `);
});

app.get('/kontak', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Kontak - ${namaSekolah}</title>
      <style>
        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
        }
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          line-height: 1.6; 
          color: #333; 
        }
        header { 
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); 
          color: white; 
          padding: 32px 0; 
          text-align: center; 
        }
        header h1 { 
          font-size: 2.5em; 
        }
        nav { 
          background: #34495e; 
          padding: 0; 
        }
        nav ul { 
          list-style: none; 
          display: flex; 
          justify-content: center; 
          flex-wrap: wrap; 
        }
        nav ul li a { 
          display: block; 
          color: white; 
          padding: 16px 24px; 
          text-decoration: none; 
          transition: background 0.3s; 
        }
        nav ul li a:hover { 
          background: #2c3e50; 
        }
        .container { 
          max-width: 1200px; 
          margin: 0 auto; 
          padding: 40px 20px; 
        }
        .content { 
          background: white; 
          padding: 32px; 
          border-radius: 8px; 
          box-shadow: 0 2px 8px rgba(0,0,0,0.1); 
        }
        .content h2 { 
          color: #2c3e50; 
          margin-bottom: 24px; 
          font-size: 1.8em; 
        }
        .kontak-info { 
          background: #f8f9fa; 
          padding: 24px; 
          border-radius: 8px; 
          margin-top: 24px; 
        }
        .kontak-info p { 
          margin: 12px 0; 
          font-size: 1.1em; 
        }
        .kontak-info strong { 
          color: #3498db; 
        }
        footer { 
          background: #2c3e50; 
          color: white; 
          text-align: center; 
          padding: 24px 0; 
          margin-top: 48px; 
        }
      </style>
    </head>
    <body>
      <header>
        <h1>${namaSekolah}</h1>
      </header>

      <nav>
        <ul>
          <li><a href="/">Beranda</a></li>
          <li><a href="/tentang">Tentang</a></li>
          <li><a href="/guru">Data Guru</a></li>
          <li><a href="/siswa">Data Siswa</a></li>
          <li><a href="/ekstrakurikuler">Ekstrakurikuler</a></li>
          <li><a href="/berita">Berita</a></li>
          <li><a href="/galeri">Galeri</a></li>
          <li><a href="/kontak">Kontak</a></li>
          <li><a href="/kontak-form">Form Kontak</a></li>
        </ul>
      </nav>

      <div class="container">
        <div class="content">
          <h2>Hubungi Kami</h2>
          <p>Untuk informasi lebih lanjut, silakan hubungi kami melalui:</p>

          <div class="kontak-info">
            <p><strong>Nama Sekolah:</strong> ${namaSekolah}</p>
            <p><strong>Alamat:</strong> ${alamatSekolah}</p>
            <p><strong>Telepon:</strong> ${teleponSekolah}</p>
            <p><strong>Email:</strong> info@smaunggul.sch.id</p>
            <p><strong>Jam Operasional:</strong> Senin - Jumat, 07:00 - 15:00 WIB</p>
          </div>
        </div>
      </div>

      <footer>
        <p>&copy; 2025 ${namaSekolah}. Semua hak dilindungi.</p>
      </footer>
    </body>
    </html>
  `);
});


// ==================== TAHAP 1: FITUR BARU ====================

// Data untuk fitur baru
const beritaSekolah = [
  { 
    id: 1,
    judul: 'Penerimaan Siswa Baru 2025 Telah Dibuka', 
    tanggal: '15 Januari 2025', 
    isi: 'Pendaftaran siswa baru tahun ajaran 2025/2026 telah dibuka mulai tanggal 1 Februari 2025. Segera daftarkan putra/putri Anda.',
    kategori: 'Pengumuman',
    gambar: 'https://asset.kompas.com/crops/6_E5xLz6SieyO-ddqkihucNQaWg=/0x58:2023x1407/1200x800/data/photo/2021/10/10/61625f52be86a.jpg'
  },
  { 
    id: 2,
    judul: 'Siswa SMAN 1 Unggulan Juara Olimpiade Matematika Tingkat Nasional', 
    tanggal: '10 Januari 2025', 
    isi: 'Atas nama Andi Pratama dari kelas X-1 berhasil meraih medali emas dalam Olimpiade Matematika Tingkat Nasional 2025.',
    kategori: 'Prestasi',
    gambar: 'https://www.kalderanews.com/wp-content/uploads/2020/10/Matematika-Emas-e1602864956916.jpeg'
  },
  { 
    id: 3,
    judul: 'Workshop Teknologi untuk Guru', 
    tanggal: '5 Januari 2025', 
    isi: 'Dalam rangka meningkatkan kompetensi guru, sekolah menyelenggarakan workshop teknologi pendidikan selama 3 hari.',
    kategori: 'Kegiatan',
    gambar: 'https://sdn7muntok.sch.id/media_library/posts/large/dd8a26b4629b9fc4142e53be291fc063.png'
  }
];

const galeriFoto = [
  { 
    id: 1,
    judul: 'Upacara Bendera Rutin', 
    gambar: 'https://awsimages.detik.net.id/community/media/visual/2022/12/20/upacara-bendera_169.jpeg?w=1200', 
    deskripsi: 'Kegiatan upacara bendera setiap hari Senin untuk menanamkan nilai-nilai patriotisme',
    tanggal: '8 Januari 2025'
  },
  { 
    id: 2,
    judul: 'Laboratorium Komputer', 
    gambar: 'https://www.smakbo.sch.id/assets/img/lab-kom.jpg', 
    deskripsi: 'Fasilitas laboratorium komputer dengan spesifikasi terkini untuk mendukung pembelajaran',
    tanggal: '12 Januari 2025'
  },
  { 
    id: 3,
    judul: 'Kegiatan Pramuka', 
    gambar: 'https://www.smakartika81.sch.id/media/k2/items/cache/aaa082d2257ab65aecf61c2340e9c5b9_XL.jpg', 
    deskripsi: 'Ekstrakurikuler pramuka mengajarkan kemandirian dan kepemimpinan',
    tanggal: '15 Januari 2025'
  },
  { 
    id: 4,
    judul: 'Perpustakaan Digital', 
    gambar: 'https://lib.ub.ac.id/wp-content/uploads/2023/10/Image-01-Sumber-Digital-Bisa.jpg', 
    deskripsi: 'Perpustakaan dengan koleksi lebih dari 10.000 buku dan akses digital',
    tanggal: '18 Januari 2025'
  }
];

// ==================== ROUTE UNTUK FITUR BARU ====================

// Route untuk Berita
app.get('/berita', (req, res) => {
  let daftarBeritaHTML = beritaSekolah.map(berita => `
    <div class="berita-card">
      <img src="${berita.gambar}" alt="${berita.judul}" class="berita-gambar">
      <div class="berita-content">
        <span class="kategori">${berita.kategori}</span>
        <h3>${berita.judul}</h3>
        <p class="berita-tanggal">📅 ${berita.tanggal}</p>
        <p class="berita-isi">${berita.isi}</p>
        <a href="/berita/${berita.id}" class="btn-selengkapnya">Baca Selengkapnya</a>
      </div>
    </div>
  `).join('');

  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Berita - ${namaSekolah}</title>
      <style>
        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
        }
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          line-height: 1.6; 
          color: #333; 
        }
        header { 
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); 
          color: white; 
          padding: 32px 0; 
          text-align: center; 
        }
        header h1 { 
          font-size: 2.5em; 
        }
        nav { 
          background: #34495e; 
          padding: 0; 
        }
        nav ul { 
          list-style: none; 
          display: flex; 
          justify-content: center; 
          flex-wrap: wrap; 
        }
        nav ul li a { 
          display: block; 
          color: white; 
          padding: 16px 24px; 
          text-decoration: none; 
          transition: background 0.3s; 
        }
        nav ul li a:hover { 
          background: #2c3e50; 
        }
        .container { 
          max-width: 1200px; 
          margin: 0 auto; 
          padding: 40px 20px; 
        }
        .content { 
          background: white; 
          padding: 32px; 
          border-radius: 8px; 
          box-shadow: 0 2px 8px rgba(0,0,0,0.1); 
        }
        .content h2 { 
          color: #2c3e50; 
          margin-bottom: 24px; 
          font-size: 1.8em; 
          text-align: center;
        }
        .berita-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 24px;
          margin-top: 24px;
        }
        .berita-card {
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          transition: transform 0.3s;
        }
        .berita-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .berita-gambar {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }
        .berita-content {
          padding: 20px;
        }
        .kategori {
          background: #3498db;
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.8em;
          font-weight: bold;
        }
        .berita-card h3 {
          color: #2c3e50;
          margin: 12px 0;
          font-size: 1.2em;
        }
        .berita-tanggal {
          color: #7f8c8d;
          font-size: 0.9em;
          margin-bottom: 12px;
        }
        .berita-isi {
          color: #555;
          margin-bottom: 16px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .btn-selengkapnya {
          display: inline-block;
          background: #3498db;
          color: white;
          padding: 8px 16px;
          text-decoration: none;
          border-radius: 4px;
          font-size: 0.9em;
          transition: background 0.3s;
        }
        .btn-selengkapnya:hover {
          background: #2980b9;
        }
        footer { 
          background: #2c3e50; 
          color: white; 
          text-align: center; 
          padding: 24px 0; 
          margin-top: 48px; 
        }
      </style>
    </head>
    <body>
      <header>
        <h1>${namaSekolah}</h1>
      </header>

      <nav>
        <ul>
          <li><a href="/">Beranda</a></li>
          <li><a href="/tentang">Tentang</a></li>
          <li><a href="/guru">Data Guru</a></li>
          <li><a href="/siswa">Data Siswa</a></li>
          <li><a href="/ekstrakurikuler">Ekstrakurikuler</a></li>
          <li><a href="/berita">Berita</a></li>
          <li><a href="/galeri">Galeri</a></li>
          <li><a href="/kontak">Kontak</a></li>
          <li><a href="/kontak-form">Form Kontak</a></li>
        </ul>
      </nav>

      <div class="container">
        <div class="content">
          <h2>Berita & Pengumuman Terbaru</h2>
          <p>Ikuti perkembangan dan informasi terbaru dari ${namaSekolah}</p>
          <div class="berita-grid">
            ${daftarBeritaHTML}
          </div>
        </div>
      </div>

      <footer>
        <p>&copy; 2025 ${namaSekolah}. Semua hak dilindungi.</p>
      </footer>
    </body>
    </html>
  `);
});

// Route untuk Detail Berita
app.get('/berita/:id', (req, res) => {
  const beritaId = parseInt(req.params.id);
  const berita = beritaSekolah.find(b => b.id === beritaId);
  
  if (!berita) {
    return res.status(404).send('Berita tidak ditemukan');
  }

  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${berita.judul} - ${namaSekolah}</title>
      <style>
        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
        }
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          line-height: 1.6; 
          color: #333; 
        }
        header { 
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); 
          color: white; 
          padding: 32px 0; 
          text-align: center; 
        }
        header h1 { 
          font-size: 2.5em; 
        }
        nav { 
          background: #34495e; 
          padding: 0; 
        }
        nav ul { 
          list-style: none; 
          display: flex; 
          justify-content: center; 
          flex-wrap: wrap; 
        }
        nav ul li a { 
          display: block; 
          color: white; 
          padding: 16px 24px; 
          text-decoration: none; 
          transition: background 0.3s; 
        }
        nav ul li a:hover { 
          background: #2c3e50; 
        }
        .container { 
          max-width: 800px; 
          margin: 0 auto; 
          padding: 40px 20px; 
        }
        .berita-detail {
          background: white;
          padding: 32px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .berita-header {
          text-align: center;
          margin-bottom: 32px;
        }
        .kategori {
          background: #3498db;
          color: white;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 0.9em;
          font-weight: bold;
          display: inline-block;
          margin-bottom: 16px;
        }
        .berita-detail h2 {
          color: #2c3e50;
          font-size: 2em;
          margin-bottom: 16px;
        }
        .berita-meta {
          color: #7f8c8d;
          font-size: 1em;
          margin-bottom: 24px;
        }
        .berita-gambar {
          width: 100%;
          max-height: 400px;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 24px;
        }
        .berita-isi {
          font-size: 1.1em;
          line-height: 1.8;
          color: #555;
        }
        .btn-kembali {
          display: inline-block;
          background: #34495e;
          color: white;
          padding: 10px 20px;
          text-decoration: none;
          border-radius: 4px;
          margin-top: 24px;
          transition: background 0.3s;
        }
        .btn-kembali:hover {
          background: #2c3e50;
        }
        footer { 
          background: #2c3e50; 
          color: white; 
          text-align: center; 
          padding: 24px 0; 
          margin-top: 48px; 
        }
      </style>
    </head>
    <body>
      <header>
        <h1>${namaSekolah}</h1>
      </header>

      <nav>
        <ul>
          <li><a href="/">Beranda</a></li>
          <li><a href="/tentang">Tentang</a></li>
          <li><a href="/guru">Data Guru</a></li>
          <li><a href="/siswa">Data Siswa</a></li>
          <li><a href="/ekstrakurikuler">Ekstrakurikuler</a></li>
          <li><a href="/berita">Berita</a></li>
          <li><a href="/galeri">Galeri</a></li>
          <li><a href="/kontak">Kontak</a></li>
          <li><a href="/kontak-form">Form Kontak</a></li>
        </ul>
      </nav>

      <div class="container">
        <div class="berita-detail">
          <div class="berita-header">
            <span class="kategori">${berita.kategori}</span>
            <h2>${berita.judul}</h2>
            <p class="berita-meta">📅 ${berita.tanggal}</p>
          </div>
          
          <img src="${berita.gambar}" alt="${berita.judul}" class="berita-gambar">
          
          <div class="berita-isi">
            <p>${berita.isi}</p>
          </div>
          
          <a href="/berita" class="btn-kembali">← Kembali ke Daftar Berita</a>
        </div>
      </div>

      <footer>
        <p>&copy; 2025 ${namaSekolah}. Semua hak dilindungi.</p>
      </footer>
    </body>
    </html>
  `);
});

// Route untuk Galeri Foto
app.get('/galeri', (req, res) => {
  let daftarGaleriHTML = galeriFoto.map(foto => `
    <div class="galeri-item">
      <img src="${foto.gambar}" alt="${foto.judul}" class="galeri-gambar">
      <div class="galeri-info">
        <h3>${foto.judul}</h3>
        <p>${foto.deskripsi}</p>
        <span class="galeri-tanggal">📅 ${foto.tanggal}</span>
      </div>
    </div>
  `).join('');

  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Galeri Foto - ${namaSekolah}</title>
      <style>
        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
        }
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          line-height: 1.6; 
          color: #333; 
        }
        header { 
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); 
          color: white; 
          padding: 32px 0; 
          text-align: center; 
        }
        header h1 { 
          font-size: 2.5em; 
        }
        nav { 
          background: #34495e; 
          padding: 0; 
        }
        nav ul { 
          list-style: none; 
          display: flex; 
          justify-content: center; 
          flex-wrap: wrap; 
        }
        nav ul li a { 
          display: block; 
          color: white; 
          padding: 16px 24px; 
          text-decoration: none; 
          transition: background 0.3s; 
        }
        nav ul li a:hover { 
          background: #2c3e50; 
        }
        .container { 
          max-width: 1200px; 
          margin: 0 auto; 
          padding: 40px 20px; 
        }
        .content { 
          background: white; 
          padding: 32px; 
          border-radius: 8px; 
          box-shadow: 0 2px 8px rgba(0,0,0,0.1); 
        }
        .content h2 { 
          color: #2c3e50; 
          margin-bottom: 24px; 
          font-size: 1.8em; 
          text-align: center;
        }
        .galeri-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
          margin-top: 24px;
        }
        .galeri-item {
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          transition: transform 0.3s;
        }
        .galeri-item:hover {
          transform: translateY(-4px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .galeri-gambar {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }
        .galeri-info {
          padding: 16px;
        }
        .galeri-info h3 {
          color: #2c3e50;
          margin-bottom: 8px;
          font-size: 1.1em;
        }
        .galeri-info p {
          color: #555;
          font-size: 0.9em;
          margin-bottom: 8px;
        }
        .galeri-tanggal {
          color: #7f8c8d;
          font-size: 0.8em;
        }
        footer { 
          background: #2c3e50; 
          color: white; 
          text-align: center; 
          padding: 24px 0; 
          margin-top: 48px; 
        }
      </style>
    </head>
    <body>
      <header>
        <h1>${namaSekolah}</h1>
      </header>

      <nav>
        <ul>
          <li><a href="/">Beranda</a></li>
          <li><a href="/tentang">Tentang</a></li>
          <li><a href="/guru">Data Guru</a></li>
          <li><a href="/siswa">Data Siswa</a></li>
          <li><a href="/ekstrakurikuler">Ekstrakurikuler</a></li>
          <li><a href="/berita">Berita</a></li>
          <li><a href="/galeri">Galeri</a></li>
          <li><a href="/kontak">Kontak</a></li>
          <li><a href="/kontak-form">Form Kontak</a></li>
        </ul>
      </nav>

      <div class="container">
        <div class="content">
          <h2>Galeri Foto ${namaSekolah}</h2>
          <p>Kumpulan momen dan aktivitas di ${namaSekolah}</p>
          <div class="galeri-grid">
            ${daftarGaleriHTML}
          </div>
        </div>
      </div>

      <footer>
        <p>&copy; 2025 ${namaSekolah}. Semua hak dilindungi.</p>
      </footer>
    </body>
    </html>
  `);
});

// Route untuk Form Kontak
app.get('/kontak-form', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Form Kontak - ${namaSekolah}</title>
      <style>
        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
        }
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          line-height: 1.6; 
          color: #333; 
        }
        header { 
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); 
          color: white; 
          padding: 32px 0; 
          text-align: center; 
        }
        header h1 { 
          font-size: 2.5em; 
        }
        nav { 
          background: #34495e; 
          padding: 0; 
        }
        nav ul { 
          list-style: none; 
          display: flex; 
          justify-content: center; 
          flex-wrap: wrap; 
        }
        nav ul li a { 
          display: block; 
          color: white; 
          padding: 16px 24px; 
          text-decoration: none; 
          transition: background 0.3s; 
        }
        nav ul li a:hover { 
          background: #2c3e50; 
        }
        .container { 
          max-width: 800px; 
          margin: 0 auto; 
          padding: 40px 20px; 
        }
        .content { 
          background: white; 
          padding: 32px; 
          border-radius: 8px; 
          box-shadow: 0 2px 8px rgba(0,0,0,0.1); 
        }
        .content h2 { 
          color: #2c3e50; 
          margin-bottom: 24px; 
          font-size: 1.8em; 
          text-align: center;
        }
        .form-group {
          margin-bottom: 20px;
        }
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #2c3e50;
        }
        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 12px;
          border: 2px solid #ddd;
          border-radius: 4px;
          font-size: 1em;
          transition: border-color 0.3s;
        }
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #3498db;
        }
        .form-group textarea {
          height: 120px;
          resize: vertical;
        }
        .btn-kirim {
          background: #3498db;
          color: white;
          padding: 12px 30px;
          border: none;
          border-radius: 4px;
          font-size: 1.1em;
          cursor: pointer;
          transition: background 0.3s;
        }
        .btn-kirim:hover {
          background: #2980b9;
        }
        .required {
          color: #e74c3c;
        }
        footer { 
          background: #2c3e50; 
          color: white; 
          text-align: center; 
          padding: 24px 0; 
          margin-top: 48px; 
        }
      </style>
    </head>
    <body>
      <header>
        <h1>${namaSekolah}</h1>
      </header>

      <nav>
        <ul>
          <li><a href="/">Beranda</a></li>
          <li><a href="/tentang">Tentang</a></li>
          <li><a href="/guru">Data Guru</a></li>
          <li><a href="/siswa">Data Siswa</a></li>
          <li><a href="/ekstrakurikuler">Ekstrakurikuler</a></li>
          <li><a href="/berita">Berita</a></li>
          <li><a href="/galeri">Galeri</a></li>
          <li><a href="/kontak">Kontak</a></li>
          <li><a href="/kontak-form">Form Kontak</a></li>
        </ul>
      </nav>

      <div class="container">
        <div class="content">
          <h2>Form Kontak & Pertanyaan</h2>
          <p>Silakan isi form berikut untuk menghubungi kami. Kami akan merespons secepat mungkin.</p>
          
          <form action="/kirim-pesan" method="POST" style="margin-top: 24px;">
            <div class="form-group">
              <label for="nama">Nama Lengkap <span class="required">*</span></label>
              <input type="text" id="nama" name="nama" required>
            </div>
            
            <div class="form-group">
              <label for="email">Email <span class="required">*</span></label>
              <input type="email" id="email" name="email" required>
            </div>
            
            <div class="form-group">
              <label for="telepon">Nomor Telepon</label>
              <input type="tel" id="telepon" name="telepon">
            </div>
            
            <div class="form-group">
              <label for="subjek">Subjek <span class="required">*</span></label>
              <select id="subjek" name="subjek" required>
                <option value="">Pilih Subjek</option>
                <option value="Informasi Pendaftaran">Informasi Pendaftaran</option>
                <option value="Pertanyaan Akademik">Pertanyaan Akademik</option>
                <option value="Kegiatan Sekolah">Kegiatan Sekolah</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="pesan">Pesan <span class="required">*</span></label>
              <textarea id="pesan" name="pesan" placeholder="Tulis pesan Anda di sini..." required></textarea>
            </div>
            
            <button type="submit" class="btn-kirim">Kirim Pesan</button>
          </form>
        </div>
      </div>

      <footer>
        <p>&copy; 2025 ${namaSekolah}. Semua hak dilindungi.</p>
      </footer>
    </body>
    </html>
  `);
});

// Route untuk menangani pengiriman form
app.post('/kirim-pesan', (req, res) => {
  // Untuk sementara kita simulasikan berhasil
  // Di production, Anda perlu menggunakan body-parser dan database
  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Pesan Terkirim - ${namaSekolah}</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
        .success-container { 
          max-width: 600px; 
          margin: 100px auto; 
          padding: 40px; 
          text-align: center; 
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .success-icon {
          font-size: 4em;
          color: #27ae60;
          margin-bottom: 20px;
        }
        .btn-kembali {
          display: inline-block;
          background: #3498db;
          color: white;
          padding: 12px 24px;
          text-decoration: none;
          border-radius: 4px;
          margin-top: 20px;
          transition: background 0.3s;
        }
        .btn-kembali:hover {
          background: #2980b9;
        }
      </style>
    </head>
    <body style="background: #f8f9fa;">
      <div class="success-container">
        <div class="success-icon">✅</div>
        <h2>Pesan Berhasil Dikirim!</h2>
        <p>Terima kasih telah menghubungi kami. Pesan Anda telah berhasil dikirim dan akan segera kami proses.</p>
        <p>Kami akan merespons melalui email dalam waktu 1x24 jam.</p>
        <a href="/" class="btn-kembali">Kembali ke Beranda</a>
        <a href="/kontak-form" class="btn-kembali" style="background: #34495e; margin-left: 10px;">Kirim Pesan Lain</a>
      </div>
    </body>
    </html>
  `);
});



app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});