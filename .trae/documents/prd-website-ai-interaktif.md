## 1. Gambaran Produk
Website AI interaktif dengan pengalaman percakapan yang familiar seperti ChatGPT dan Claude, diperkaya area kerja visual berupa sticky note yang bisa ditambah dan digeser, serta roadmap pembelajaran yang dapat diklik untuk eksplorasi lebih dalam.
- Produk ini ditujukan untuk pengguna yang ingin bertanya ke AI, mengorganisir ide secara visual, dan mempelajari alur pengembangan AI dalam satu antarmuka yang cepat, intuitif, dan menyenangkan.
- Nilai utamanya adalah menggabungkan pengalaman chat AI, papan ide fleksibel, dan peta belajar terstruktur dalam UI modern yang mudah dipakai sekaligus mudah dipelihara tim developer.

## 2. Fitur Inti

### 2.1 Modul Fitur
1. **Halaman utama aplikasi AI**: sidebar, area chat, composer input, panel utilitas, transisi dan animasi.
2. **Workspace sticky note**: tambah sticky note baru, geser posisi note, edit isi note, hapus note, reset tata letak.
3. **Roadmap pembelajaran AI**: daftar fase belajar, kartu roadmap interaktif, detail materi yang bisa diklik, indikator progres eksplorasi.

### 2.2 Detail Halaman
| Nama Halaman | Nama Modul | Deskripsi fitur |
|--------------|------------|-----------------|
| Halaman utama | Header aplikasi | Menampilkan identitas produk, quick actions, dan akses cepat ke roadmap serta workspace note. |
| Halaman utama | Sidebar percakapan | Menampilkan daftar percakapan, tombol percakapan baru, dan navigasi ringan seperti produk AI modern. |
| Halaman utama | Area chat utama | Menampilkan gelembung percakapan user dan AI, auto-scroll, empty state, dan animasi masuk bertahap. |
| Halaman utama | Composer input | Input multi-baris, tombol kirim, shortcut tindakan cepat, dan indikator status interaksi. |
| Halaman utama | Panel sticky note | Menampilkan papan note visual yang dapat ditambah, dipindah dengan drag, dan diubah isinya secara langsung. |
| Halaman utama | Panel roadmap | Menampilkan tahapan belajar AI yang bisa diklik untuk membuka detail topik, tujuan belajar, dan langkah lanjutan. |
| Halaman utama | Animasi dan micro-interactions | Memberi transisi halus pada hover, drag, expand panel, perpindahan state, dan pembukaan detail roadmap. |

## 3. Proses Inti
Pengguna membuka aplikasi dan langsung melihat area chat utama dengan sidebar percakapan dan panel pendukung. Pengguna dapat memulai percakapan baru, menulis prompt, lalu melihat respons AI secara bertahap. Di saat yang sama, pengguna bisa menambahkan sticky note untuk menyimpan ide dan memindahkannya ke posisi yang diinginkan. Saat ingin belajar lebih dalam, pengguna membuka roadmap, memilih tahap tertentu, lalu mempelajari detail materi dan langkah lanjutan dari topik tersebut.

```mermaid
flowchart TD
    A["Pengguna membuka aplikasi"] --> B["Melihat antarmuka chat utama"]
    B --> C["Memulai percakapan baru atau memilih percakapan"]
    C --> D["Menulis prompt di composer"]
    D --> E["Melihat respons AI di area chat"]
    B --> F["Menambah sticky note baru"]
    F --> G["Mengedit dan menggeser sticky note"]
    B --> H["Membuka panel roadmap"]
    H --> I["Klik tahap roadmap"]
    I --> J["Melihat detail materi dan langkah belajar"]
```

## 4. Desain Antarmuka Pengguna
### 4.1 Gaya Desain
- Warna utama: slate gelap, charcoal, dan midnight blue untuk fondasi antarmuka.
- Warna aksen: cyan elektrik, soft violet, dan amber hangat untuk status aktif dan sorotan interaksi.
- Gaya tombol: rounded modern dengan efek glow halus, border transparan, dan elevasi lembut saat hover.
- Tipografi: display font bergaya editorial-modern untuk heading dan font sans humanis yang bersih untuk isi.
- Gaya layout: desktop-first, panel modular, sidebar kiri, area chat tengah, serta panel roadmap dan sticky note yang bisa diakses tanpa membingungkan pengguna.
- Gaya ikon: outline minimal dengan detail lembut, konsisten dengan nuansa AI premium.

### 4.2 Ringkasan Desain Halaman
| Nama Halaman | Nama Modul | Elemen UI |
|--------------|------------|-----------|
| Halaman utama | Header aplikasi | Transparansi halus, blur ringan, brand yang kuat, quick action icon, animasi fade-in pendek. |
| Halaman utama | Sidebar percakapan | Daftar item dengan state aktif yang jelas, hover lembut, tombol percakapan baru yang kontras. |
| Halaman utama | Area chat utama | Bubble modern, hirarki visual jelas, spacing lega, animasi reveal bertahap pada pesan. |
| Halaman utama | Composer input | Input besar, nyaman dipakai, CTA utama jelas, affordance fokus tinggi, transisi status lembut. |
| Halaman utama | Sticky note board | Note berwarna lembut namun kontras, efek drag responsif, bayangan dinamis, tata letak bebas. |
| Halaman utama | Roadmap interaktif | Timeline atau grid bertahap, konektor visual, state aktif, kartu detail expandable dengan transisi halus. |

### 4.3 Responsivitas
- Pendekatan utama adalah desktop-first dengan adaptasi tablet dan mobile.
- Pada layar kecil, sidebar dan panel tambahan berubah menjadi drawer atau sheet agar fokus tetap di area chat.
- Sticky note tetap dapat dipakai di layar sentuh dengan gesture drag yang dioptimalkan.
- Roadmap diubah menjadi susunan vertikal agar mudah dibaca dan diklik pada perangkat mobile.
