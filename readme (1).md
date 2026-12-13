# 🏥 WebGIS Sebaran Fasilitas Kesehatan & Cakupan Layanan — Kabupaten Nganjuk

&lt;p&gt;
  &lt;a href=&quot;https://qgis.org/&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/QGIS-3.44-589632?logo=qgis&amp;logoColor=white&quot; alt=&quot;QGIS 3.44&quot; /&gt;&lt;/a&gt;
  &lt;a href=&quot;https://postgis.net/&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/PostgreSQL-PostGIS%203.7-336791?logo=postgresql&amp;logoColor=white&quot; alt=&quot;PostGIS 3.7&quot; /&gt;&lt;/a&gt;
  &lt;a href=&quot;https://leafletjs.com/&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/WebGIS-Leaflet.js-199900?logo=leaflet&amp;logoColor=white&quot; alt=&quot;Leaflet.js&quot; /&gt;&lt;/a&gt;
  &lt;a href=&quot;https://stydhs-creator.github.io/nganjuk-health-webgis/05_WebGIS/source_code/&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/Status-Active-success&quot; alt=&quot;Status Active&quot; /&gt;&lt;/a&gt;
&lt;/p&gt;

Aplikasi **WebGIS Interaktif** berbasis **Leaflet.js** dan **PostgreSQL/PostGIS** untuk memetakan sebaran fasilitas kesehatan serta menganalisis tingkat cakupan wilayah layanan kesehatan di **20 kecamatan Kabupaten Nganjuk, Jawa Timur**.

🌐 **Live Demo:** [Buka WebGIS Kabupaten Nganjuk](https://www.google.com/search?q=https%3A%2F%2Fstydhs-creator.github.io%2Fnganjuk-health-webgis%2F05_WebGIS%2Fsource_code%2F)

&lt;p align=&quot;center&quot;&gt;
  &lt;img src=&quot;03_Layout_Peta/Layout_PetaUtama.png&quot; alt=&quot;Peta Sebaran Fasilitas Kesehatan Kabupaten Nganjuk&quot; width=&quot;90%&quot; /&gt;
&lt;/p&gt;

---

## 📌 Ringkasan Studi Kasus

| Indikator Wilayah | Nilai |
| :--- | :--- |
| **Total Penduduk (2025)** | 1.154.896 jiwa |
| **Luas Wilayah** | 1.289,34 km² (20 Kecamatan) |
| **Fasilitas Kesehatan** | 20 Puskesmas (17 Rawat Inap, 3 Non Rawat Inap), 4 Rumah Sakit, 7 Klinik/Apotek |
| **Cakupan Buffer Gabungan** | **41,81%** (539,07 km² dalam radius 3 km Puskesmas & 5 km RS) |
| **Cakupan Tertinggi vs Terendah** | Kertosono (**99,98%**) vs Rejoso (**22,12%**) |

---

## ✨ Fitur Utama WebGIS

- 🗺️ **Multi-Basemap Tanpa API Key:** Esri World Street, Esri World Topo, Esri Light Gray, dan Esri Satellite.
- 🧩 **5 Layer Interaktif (Toggleable):**
  1. Batas Kecamatan (Choropleth persentase cakupan layanan)
  2. Zona Buffer Puskesmas (radius 3 km)
  3. Zona Buffer Rumah Sakit (radius 5 km)
  4. Jaringan Jalan Utama (532 segmen)
  5. Titik Fasilitas Kesehatan (31 lokasi terverifikasi)
- 🔍 **Pencarian Cepat:** Cari nama Puskesmas, Rumah Sakit, atau Kecamatan langsung terbang ke lokasi.
- 💬 **Popup Atribut Lengkap:** Menampilkan kode resmi faskes, alamat, jenis layanan, kepemilikan, serta demografi kecamatan.
- 📱 **Desain Responsif:** Nyaman dibuka di desktop maupun perangkat seluler.

---

## 🗄️ Sumber Data Resmi (`.go.id` & Open Data)

- **Data Puskesmas:** Keputusan Menteri Kesehatan RI No. HK.01.07/MENKES/1206/2026 (`jdih.kemkes.go.id`)
- **Data Rumah Sakit:** SIRS Online Kementerian Kesehatan RI (`sirs.kemkes.go.id`) & Pemkab Nganjuk (`nganjukkab.go.id`)
- **Data Kependudukan:** Badan Pusat Statistik Kabupaten Nganjuk 2024–2025 (`nganjukkab.bps.go.id`)
- **Batas Administrasi & Jaringan Jalan:** GADM v4.1 Level 3 & OpenStreetMap (Overpass API)

---

## 🛠️ Teknologi yang Digunakan

- **Geodatabase & Spatial Query:** PostgreSQL 18 + PostGIS 3.7 (`ST_Contains`, `ST_Buffer`, `ST_Intersection`, `ST_Distance`, `ST_IsValid`) & GeoPackage (`.gpkg`)
- **Pemrosesan Spasial & Kartografi:** QGIS 3.44, Python (GeoPandas, Shapely, SciPy, Matplotlib)
- **Frontend WebGIS:** HTML5, CSS3, JavaScript, Leaflet.js

---

## 👤 Penyusun

**Yudhistira Putra Setyawan** (`3125600007`)  
Program Studi Teknik Informatika — Politeknik Elektronika Negeri Surabaya (PENS)  
Tugas Akhir Mata Kuliah Sistem Informasi Geografis (SIG) — Desember 2026
