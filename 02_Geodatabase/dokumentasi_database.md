# Dokumentasi Struktur Geodatabase & Relasi

## 1. Skema Tabel (PostgreSQL + PostGIS & GeoPackage)
Geodatabase `nganjuk_kesehatan` terdiri atas 4 tabel utama dengan indeks spasial `GIST`:
1. **`kecamatan`** (`kode_kec` PK, `gid_gadm`, `nama_kecamatan`, `luas_km2`, `geom` MultiPolygon EPSG:4326)
2. **`data_kependudukan`** (`kode_kec` PK/FK -> `kecamatan.kode_kec`, `penduduk_2025`, `kepadatan_2024`, `cakupan_wilayah_pct`, `status_cakupan`)
3. **`fasilitas_kesehatan`** (`id_faskes` PK, `kode_faskes` UNIQUE, `nama`, `jenis`, `sub_jenis`, `karakteristik`, `kepemilikan`, `alamat`, `kode_kec` FK -> `kecamatan.kode_kec`, `sumber_koordinat`, `geom` Point EPSG:4326)
4. **`jaringan_jalan`** (`id_jalan` PK, `osm_id`, `nama_jalan`, `kelas`, `ref`, `geom` LineString EPSG:4326)

## 2. Relasi & Operasi Join
- **Attribute Join (1-to-1):** `kecamatan.kode_kec = data_kependudukan.kode_kec` untuk menggabungkan geometri batas kecamatan dengan data jumlah & kepadatan penduduk BPS 2025.
- **Spatial Join (1-to-Many):** `ST_Contains(kecamatan.geom, fasilitas_kesehatan.geom)` untuk mengagregasi jumlah Puskesmas, Rumah Sakit, Klinik, dan Apotek per kecamatan serta menghitung rasio fasilitas per 10.000 jiwa.
- **Validasi Topologi:** Seluruh 20 poligon kecamatan lolos uji `ST_IsValid(geom) = TRUE` tanpa *self-intersection*.
