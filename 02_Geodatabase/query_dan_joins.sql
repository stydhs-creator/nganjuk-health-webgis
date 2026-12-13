-- =============================================================================
-- IMPLEMENTASI TABLE JOINS, VALIDASI TOPOLOGI, DAN QUERY SPASIAL (POSTGIS)
-- =============================================================================

-- 1. VALIDASI TOPOLOGI GEOMETRI KECAMATAN & FASKES
SELECT nama_kecamatan, ST_IsValid(geom) AS valid_geom, ST_IsValidReason(geom) AS alasan
FROM kecamatan
WHERE NOT ST_IsValid(geom);

-- 2. ATTRIBUTE JOIN: Menggabungkan Batas Kecamatan dengan Data Kependudukan BPS 2025
SELECT
    k.kode_kec,
    k.nama_kecamatan,
    k.luas_km2,
    p.penduduk_2025,
    p.kepadatan_2024,
    ROUND((p.penduduk_2025 / NULLIF(k.luas_km2, 0))::numeric, 2) AS kepadatan_hitung_km2
FROM kecamatan k
INNER JOIN data_kependudukan p ON k.kode_kec = p.kode_kec
ORDER BY p.penduduk_2025 DESC;

-- 3. SPATIAL JOIN: Menghitung Jumlah Fasilitas Kesehatan per Kecamatan (ST_Contains)
SELECT
    k.nama_kecamatan,
    p.penduduk_2025,
    COUNT(f.id_faskes) FILTER (WHERE f.jenis = 'Puskesmas') AS jml_puskesmas,
    COUNT(f.id_faskes) FILTER (WHERE f.jenis = 'Rumah Sakit') AS jml_rs,
    COUNT(f.id_faskes) AS total_faskes,
    ROUND(((COUNT(f.id_faskes)::numeric / p.penduduk_2025) * 10000), 2) AS rasio_per_10rb_jiwa
FROM kecamatan k
INNER JOIN data_kependudukan p ON k.kode_kec = p.kode_kec
LEFT JOIN fasilitas_kesehatan f ON ST_Contains(k.geom, f.geom)
GROUP BY k.nama_kecamatan, p.penduduk_2025
ORDER BY rasio_per_10rb_jiwa ASC;

-- 4. QUERY SPASIAL: Analisis Jarak Terdekat Puskesmas ke Rumah Sakit Rujukan (UTM 49S)
SELECT
    pusk.nama AS nama_puskesmas,
    pusk.sub_jenis AS layanan,
    rs.nama AS rs_rujukan_terdekat,
    ROUND((ST_Distance(ST_Transform(pusk.geom, 32749), ST_Transform(rs.geom, 32749)) / 1000.0)::numeric, 2) AS jarak_km
FROM fasilitas_kesehatan pusk
CROSS JOIN LATERAL (
    SELECT nama, geom
    FROM fasilitas_kesehatan
    WHERE jenis = 'Rumah Sakit'
    ORDER BY ST_Transform(pusk.geom, 32749) <-> ST_Transform(geom, 32749)
    LIMIT 1
) rs
WHERE pusk.jenis = 'Puskesmas'
ORDER BY jarak_km DESC;

-- 5. QUERY SPASIAL: Overlay Buffer 3 km Puskesmas & 5 km RS terhadap Luas Kecamatan
WITH zona_layanan AS (
    SELECT ST_Union(
        CASE
            WHEN jenis = 'Puskesmas' THEN ST_Buffer(ST_Transform(geom, 32749), 3000)
            WHEN jenis = 'Rumah Sakit' THEN ST_Buffer(ST_Transform(geom, 32749), 5000)
        END
    ) AS geom_utm
    FROM fasilitas_kesehatan
    WHERE jenis IN ('Puskesmas', 'Rumah Sakit')
)
SELECT
    k.nama_kecamatan,
    k.luas_km2,
    ROUND((ST_Area(ST_Intersection(ST_Transform(k.geom, 32749), z.geom_utm)) / 1000000.0)::numeric, 2) AS luas_terlayani_km2,
    ROUND(((ST_Area(ST_Intersection(ST_Transform(k.geom, 32749), z.geom_utm)) / ST_Area(ST_Transform(k.geom, 32749))) * 100)::numeric, 2) AS cakupan_pct
FROM kecamatan k, zona_layanan z
ORDER BY cakupan_pct ASC;
