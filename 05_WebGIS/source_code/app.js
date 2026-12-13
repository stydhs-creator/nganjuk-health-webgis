const map = L.map('map').setView([-7.605, 111.94], 11);

const esriStreet = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
  attribution: '&copy; Esri',
  maxZoom: 19
}).addTo(map);

const esriTopo = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
  attribution: '&copy; Esri',
  maxZoom: 19
});

const esriGray = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
  attribution: '&copy; Esri',
  maxZoom: 16
});

const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  attribution: '&copy; Esri',
  maxZoom: 19
});

L.control.layers({
  'Esri World Street (Default)': esriStreet,
  'Esri World Topo': esriTopo,
  'Esri Light Gray': esriGray,
  'Esri Satellite': satellite
}, {}, { position: 'topright' }).addTo(map);

L.control.scale({ imperial: false, position: 'bottomright' }).addTo(map);

function getCovColor(pct) {
  return pct >= 70 ? '#1a9850' : pct >= 40 ? '#fee08b' : '#d73027';
}

let layerKec = L.layerGroup().addTo(map);
let layerBufPusk = L.layerGroup().addTo(map);
let layerBufRS = L.layerGroup().addTo(map);
let layerRoads = L.layerGroup();
let layerFaskes = L.layerGroup().addTo(map);
let searchableItems = [];

function initLayers(kecData, faskesData, roadsData, bufPuskData, bufRsData) {
  L.geoJSON(kecData, {
    style: f => ({
      fillColor: getCovColor(f.properties.cakupan_wilayah_pct),
      weight: 1.5,
      color: '#1e293b',
      fillOpacity: 0.45
    }),
    onEachFeature: (f, layer) => {
      const p = f.properties;
      layer.bindTooltip(`<b>Kec. ${p.kecamatan}</b> (${p.cakupan_wilayah_pct}%)`, { sticky: true });
      layer.bindPopup(`
        <b>Kecamatan ${p.kecamatan}</b>
        <table class="popup-table">
          <tr><td>Penduduk (2025)</td><td>${Number(p.penduduk_2025).toLocaleString('id-ID')} jiwa</td></tr>
          <tr><td>Kepadatan (2024)</td><td>${p.kepadatan_2024} jiwa/km²</td></tr>
          <tr><td>Luas Wilayah</td><td>${p.luas_km2} km²</td></tr>
          <tr><td>Puskesmas / RS</td><td>${p.jml_puskesmas} / ${p.jml_rs}</td></tr>
          <tr><td>Cakupan Buffer</td><td><b>${p.cakupan_wilayah_pct}%</b> (${p.status_cakupan})</td></tr>
        </table>
      `);
      searchableItems.push({ label: `Kec. ${p.kecamatan}`, type: 'Kecamatan', layer, bounds: layer.getBounds() });
    }
  }).addTo(layerKec);

  L.geoJSON(bufRsData, {
    style: { color: '#dc2626', weight: 1.2, fillColor: '#dc2626', fillOpacity: 0.14 }
  }).addTo(layerBufRS);

  L.geoJSON(bufPuskData, {
    style: { color: '#16a34a', weight: 1.2, fillColor: '#16a34a', fillOpacity: 0.18 }
  }).addTo(layerBufPusk);

  L.geoJSON(roadsData, {
    style: f => ({
      color: f.properties.kelas === 'trunk' ? '#0284c7' : '#475569',
      weight: f.properties.kelas === 'trunk' ? 2.5 : 1.4,
      opacity: 0.75
    })
  }).addTo(layerRoads);

  L.geoJSON(faskesData, {
    pointToLayer: (f, latlng) => {
      const j = f.properties.jenis;
      const color = j === 'Rumah Sakit' ? '#dc2626' : j === 'Puskesmas' ? '#16a34a' : '#f59e0b';
      const radius = j === 'Rumah Sakit' ? 9 : j === 'Puskesmas' ? 7 : 5;
      return L.circleMarker(latlng, {
        radius, fillColor: color, color: '#ffffff', weight: 1.5, opacity: 1, fillOpacity: 0.95
      });
    },
    onEachFeature: (f, layer) => {
      const p = f.properties;
      layer.bindTooltip(`<b>${p.nama}</b> (${p.jenis})`);
      layer.bindPopup(`
        <b>${p.nama}</b>
        <table class="popup-table">
          <tr><td>Kode</td><td>${p.kode_faskes}</td></tr>
          <tr><td>Jenis</td><td>${p.jenis} (${p.sub_jenis})</td></tr>
          <tr><td>Kecamatan</td><td>${p.kecamatan}</td></tr>
          <tr><td>Alamat</td><td>${p.alamat}</td></tr>
          <tr><td>Kepemilikan</td><td>${p.kepemilikan}</td></tr>
        </table>
      `);
      searchableItems.push({ label: p.nama, type: p.jenis, layer, latlng: layer.getLatLng() });
    }
  }).addTo(layerFaskes);
}

function bindToggle(id, grp) {
  document.getElementById(id).addEventListener('change', e => {
    if (e.target.checked) map.addLayer(grp);
    else map.removeLayer(grp);
  });
}
bindToggle('chk-kec', layerKec);
bindToggle('chk-buf-pusk', layerBufPusk);
bindToggle('chk-buf-rs', layerBufRS);
bindToggle('chk-roads', layerRoads);
bindToggle('chk-faskes', layerFaskes);

function resetView() { map.setView([-7.605, 111.94], 11); }

function runSearch() {
  const q = document.getElementById('search-input').value.trim().toLowerCase();
  const resDiv = document.getElementById('search-results');
  resDiv.innerHTML = '';
  if (!q) return;
  const matches = searchableItems.filter(it => it.label.toLowerCase().includes(q)).slice(0, 8);
  if (matches.length === 0) {
    resDiv.innerHTML = '<div class="search-item">Tidak ditemukan.</div>';
    return;
  }
  matches.forEach(m => {
    const div = document.createElement('div');
    div.className = 'search-item';
    div.innerHTML = `<b>${m.label}</b> <span style="color:#64748b">(${m.type})</span>`;
    div.onclick = () => {
      if (m.latlng) { map.setView(m.latlng, 14); m.layer.openPopup(); }
      else if (m.bounds) { map.fitBounds(m.bounds); m.layer.openPopup(); }
      if (window.innerWidth <= 768) document.getElementById('sidebar').classList.remove('open');
    };
    resDiv.appendChild(div);
  });
}
document.getElementById('search-input').addEventListener('keyup', e => { if (e.key === 'Enter') runSearch(); });

if (window.NGANJUK_DATA) {
  const d = window.NGANJUK_DATA;
  initLayers(d.kec, d.faskes, d.roads, d.bufPusk, d.bufRs);
} else {
  Promise.all([
    fetch('data/batas_kecamatan_nganjuk.geojson').then(r => r.json()),
    fetch('data/fasilitas_kesehatan_nganjuk.geojson').then(r => r.json()),
    fetch('data/jaringan_jalan_nganjuk.geojson').then(r => r.json()),
    fetch('data/buffer_puskesmas_3km.geojson').then(r => r.json()),
    fetch('data/buffer_rs_5km.geojson').then(r => r.json())
  ]).then(([kec, faskes, roads, bp, br]) => initLayers(kec, faskes, roads, bp, br));
}
