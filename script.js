/* ============ DATA PRODUK ============ */
const products = [
  { id:0, name:"Buket Mawar Merah", price:150000, emoji:"🌹", bg:"var(--pink)", badge:"BOOM!",
    desc:"Rasakan keindahan ungkapan kasih sayang terbaik dengan Buket Mawar Merah dari Blossom Florist. Dirangkai oleh florist profesional dari bunga mawar segar pilihan yang tebal dan beraroma harum alami.",
    specs:["Mawar Merah Lokal Semi-Holland (Fresh Cut)","100% Segar & Bebas Hama","Daya tahan 3-5 hari dalam vas air","Kertas pembungkus premium waterproof","Bonus kartu ucapan custom mini"] },
  { id:1, name:"Buket Sunflowers", price:175000, emoji:"🌻", bg:"var(--yellow)", badge:null,
    desc:"Buket bunga matahari yang cerah dan penuh semangat, cocok untuk menyemangati hari spesial siapa saja.",
    specs:["Bunga matahari segar ukuran besar","Wrap kertas krep tebal","Tahan 4-6 hari","Cocok untuk kado ulang tahun & semangat"] },
  { id:2, name:"Premium Tulip Elegant", price:350000, emoji:"🌷", bg:"var(--pink)", badge:"NEW!",
    desc:"Tulip impor pilihan dengan tampilan elegan, dirangkai minimalis modern untuk kesan mewah.",
    specs:["Tulip impor premium grade","Wrap kertas Korea tebal","Tahan 5-7 hari di suhu sejuk","Cocok untuk hadiah korporat"] },
  { id:3, name:"Buket Lily Putih / Vas Meja", price:250000, emoji:"🌼", bg:"var(--blue)", badge:null,
    desc:"Rangkaian lily putih anggun dalam vas meja, cocok untuk dekorasi ruang tamu atau kado formal.",
    specs:["Lily putih segar wangi lembut","Termasuk vas kaca eksklusif","Tahan 5-8 hari","Cocok untuk acara formal"] },
  { id:4, name:"Sweet Baby Breath", price:120000, emoji:"🤍", bg:"var(--green)", badge:null,
    desc:"Buket baby's breath yang manis dan lembut, pilihan favorit untuk hadiah simple namun estetik.",
    specs:["Baby's breath segar full white","Wrap kertas pastel","Tahan 5-7 hari","Ringan & mudah dibawa"] },
  { id:5, name:"Anggrek Bulan Pot", price:450000, emoji:"🪴", bg:"var(--blue)", badge:"NEW!",
    desc:"Tanaman anggrek bulan dalam pot keramik, hadiah tahan lama yang elegan untuk momen istimewa.",
    specs:["Anggrek bulan pot keramik","Tahan berbulan-bulan dengan perawatan tepat","Termasuk kartu perawatan","Cocok untuk kado pembukaan usaha"] },
  { id:6, name:"Bunga Papan Congratulation", price:600000, emoji:"🎉", bg:"var(--yellow)", badge:null,
    desc:"Papan bunga besar untuk ucapan selamat, pembukaan toko, atau acara resmi lainnya.",
    specs:["Ukuran standar 2x1 meter","Rangka bunga plastik + bunga segar aksen","Free desain teks ucapan","Pengiriman & pemasangan di lokasi"] },
  { id:7, name:"Buket Wisuda + Boneka", price:190000, emoji:"🎓", bg:"var(--pink)", badge:"DISCOUNT 15%!",
    desc:"Paket spesial wisuda lengkap dengan boneka lucu, favorit mahasiswa tingkat akhir!",
    specs:["Buket bunga segar campuran","Boneka mini lucu (random model)","Selempang wisuda opsional","Promo diskon 15% periode UTS"] },
  { id:8, name:"Custom Rustic Bouquet", price:220000, emoji:"🌾", bg:"var(--green)", badge:null,
    desc:"Buket bergaya rustic dengan bunga kering dan aksen alami, cocok untuk yang suka estetika vintage.",
    specs:["Kombinasi bunga kering & segar","Wrap kertas kraft rustic","Tahan lebih lama (bunga kering)","Desain bisa disesuaikan"] },
];

function formatRp(n){
  return "Rp " + n.toLocaleString('id-ID');
}

function getParam(name){
  return new URLSearchParams(window.location.search).get(name);
}

/* ============ MODAL HELPERS ============ */
function openModalEl(id){ document.getElementById(id).classList.add('open'); }
function closeModal(id){ document.getElementById(id).classList.remove('open'); }

/* ============ RENDER: KATALOG GRID (index.html) ============ */
function renderCatalogGrid(containerId){
  const grid = document.getElementById(containerId);
  if(!grid) return;
  products.forEach((p) => {
    const card = document.createElement('div');
    card.className = 'comic-box product-card';
    card.innerHTML = `
      ${p.badge ? `<div class="badge">${p.badge}</div>` : ''}
      <div class="product-thumb" style="background:${p.bg};">${p.emoji}</div>
      <h3>${p.name}</h3>
      <div class="price-tag">${formatRp(p.price)}</div>
      <a class="comic-btn buy block" href="produk.html?id=${p.id}">Detail & Beli</a>
    `;
    grid.appendChild(card);
  });
}

/* ============ RENDER: PRODUCT DETAIL (produk.html) ============ */
function renderProductDetail(containerId){
  const container = document.getElementById(containerId);
  if(!container) return;
  const id = parseInt(getParam('id')) || 0;
  const p = products[id] || products[0];

  container.innerHTML = `
    <div>
      <div class="detail-thumb" style="background:${p.bg};">${p.emoji}</div>
      <p style="text-align:center; color:#666; font-size:0.85rem; margin-top:10px;"><i>Gambar produk asli kesegaran 100%</i></p>
    </div>
    <div>
      <h2 style="font-size:2rem; margin-bottom:2px;">${p.name}</h2>
      <div class="price-tag" style="font-size:1.5rem;">${formatRp(p.price)}</div>

      <h3>Deskripsi Produk</h3>
      <p>${p.desc}</p>

      <h3>Spesifikasi</h3>
      <ul class="spec-list">
        ${p.specs.map(s => `<li>${s}</li>`).join('')}
      </ul>

      <div class="pop-dot-divider"></div>

      <div class="field-row">
        <label>Ukuran Buket</label>
        <select id="dt_ukuran" onchange="updateDetailPrice()">
          <option value="0">Small (5 Tangkai)</option>
          <option value="50000" selected>Medium (10 Tangkai) [+Rp 50.000]</option>
          <option value="150000">Large (20 Tangkai) [+Rp 150.000]</option>
        </select>
      </div>

      <div class="field-row">
        <label>Warna Wrap Paper</label>
        <label class="radio-opt"><input type="radio" name="dt_wrap" value="Pink" checked> Merah Muda</label>
        <label class="radio-opt"><input type="radio" name="dt_wrap" value="Putih"> Putih Bersih</label>
        <label class="radio-opt"><input type="radio" name="dt_wrap" value="Hitam"> Hitam Elegan</label>
      </div>

      <div class="field-row">
        <label>Jumlah</label>
        <input type="number" id="dt_jumlah" value="1" min="1" onchange="updateDetailPrice()" style="max-width:100px;">
      </div>

      <div class="modal-total">Estimasi Harga: <span id="dt_total">${formatRp(p.price + 50000)}</span></div>

      <button class="comic-btn buy block" onclick="goToTransaksi(${p.id})">🛒 Lanjut ke Pembayaran / Transaksi</button>
    </div>
  `;
}

function updateDetailPrice(){
  const id = parseInt(getParam('id')) || 0;
  const p = products[id] || products[0];
  const ukuran = parseInt(document.getElementById('dt_ukuran').value);
  const jumlah = parseInt(document.getElementById('dt_jumlah').value) || 1;
  document.getElementById('dt_total').textContent = formatRp((p.price + ukuran) * jumlah);
}

function goToTransaksi(id){
  const ukuran = document.getElementById('dt_ukuran').value;
  const jumlah = document.getElementById('dt_jumlah').value;
  const wrap = document.querySelector('input[name="dt_wrap"]:checked').value;
  window.location.href = `transaksi.html?id=${id}&ukuran=${ukuran}&jumlah=${jumlah}&wrap=${encodeURIComponent(wrap)}`;
}

/* ============ TRANSAKSI PAGE ============ */
function initTransaksiForm(){
  const fProduk = document.getElementById('f_produk');
  if(!fProduk) return;

  products.forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = `${p.name} - ${formatRp(p.price)}`;
    fProduk.appendChild(opt);
  });

  // Prefill from query params (coming from produk.html)
  const idParam = getParam('id');
  const ukuranParam = getParam('ukuran');
  const jumlahParam = getParam('jumlah');

  if(idParam !== null) fProduk.value = idParam;
  if(ukuranParam !== null) document.getElementById('f_ukuran').value = ukuranParam;
  if(jumlahParam !== null) document.getElementById('f_jumlah').value = jumlahParam;

  fProduk.addEventListener('change', recalcTotal);
  document.getElementById('f_ukuran').addEventListener('change', recalcTotal);
  document.getElementById('f_jumlah').addEventListener('input', recalcTotal);
  document.getElementById('add_paperbag').addEventListener('change', recalcTotal);
  document.getElementById('add_coklat').addEventListener('change', recalcTotal);
  document.querySelectorAll('input[name="payment"]').forEach(r => r.addEventListener('change', recalcTotal));

  recalcTotal();

  document.getElementById('orderForm').addEventListener('submit', handleOrderSubmit);
}

function recalcTotal(){
  const fProduk = document.getElementById('f_produk');
  const idx = parseInt(fProduk.value);
  const base = products[idx].price;
  const ukuran = parseInt(document.getElementById('f_ukuran').value);
  const jumlah = parseInt(document.getElementById('f_jumlah').value) || 1;
  let addons = 0;
  if(document.getElementById('add_paperbag').checked) addons += 10000;
  if(document.getElementById('add_coklat').checked) addons += 25000;
  const total = (base + ukuran) * jumlah + addons;
  document.getElementById('liveTotal').textContent = formatRp(total);
  return total;
}

function handleOrderSubmit(e){
  e.preventDefault();

  const idx = parseInt(document.getElementById('f_produk').value);
  const produk = products[idx];
  const ukuranSelect = document.getElementById('f_ukuran');
  const ukuranLabel = ukuranSelect.options[ukuranSelect.selectedIndex].dataset.label;
  const jumlah = parseInt(document.getElementById('f_jumlah').value) || 1;
  const nama = document.getElementById('f_nama').value || '-';
  const hp = document.getElementById('f_hp').value || '-';
  const tanggal = document.getElementById('f_tanggal').value || '-';
  const payment = document.querySelector('input[name="payment"]:checked').value;

  const addonList = [];
  if(document.getElementById('add_paperbag').checked) addonList.push('Paper Bag Premium (+Rp 10.000)');
  if(document.getElementById('add_coklat').checked) addonList.push('Cokelat Batangan (+Rp 25.000)');

  const total = recalcTotal();

  const trxNumber = 'TRX-BLOSSOM-' + Math.floor(10000 + Math.random()*89999);
  const now = new Date();
  const tanggalTrx = now.toLocaleDateString('id-ID', {day:'2-digit', month:'long', year:'numeric'});
  const jamTrx = now.toLocaleTimeString('id-ID', {hour:'2-digit', minute:'2-digit'});

  const receiptHtml = `
    <div class="receipt">
      <h2>🌸 STRUK BLOSSOM FLORIST 🌸</h2>
      <div style="text-align:center; font-size:0.85rem;">Bukti Pembayaran Resmi</div>
      <hr>
      <div class="row"><span>No. Transaksi</span><span><strong>#${trxNumber}</strong></span></div>
      <div class="row"><span>Tanggal</span><span>${tanggalTrx}</span></div>
      <div class="row"><span>Jam</span><span>${jamTrx}</span></div>
      <div class="row"><span>Nama Pembeli</span><span>${nama}</span></div>
      <div class="row"><span>No. HP</span><span>${hp}</span></div>
      <hr>
      <div class="row"><span>Produk</span><span>${produk.name}</span></div>
      <div class="row"><span>Ukuran</span><span>${ukuranLabel}</span></div>
      <div class="row"><span>Jumlah</span><span>${jumlah}</span></div>
      <div class="row"><span>Tanggal Kirim/Ambil</span><span>${tanggal}</span></div>
      <div class="row"><span>Addons</span><span>${addonList.length ? addonList.join(', ') : '-'}</span></div>
      <hr>
      <div class="row total-row"><span>TOTAL BAYAR</span><span>${formatRp(total)}</span></div>
      <div class="row"><span>Metode Pembayaran</span><span>${payment}</span></div>
      <hr>
      <div class="qris-box">
        <img src="https://placehold.co/160x160/ffffff/000000?text=QRIS" alt="QRIS Code" width="160" height="160">
      </div>
      <div style="text-align:center;">
        <span class="status-chip">📦 PENGIRIMAN DIPROSES</span>
      </div>
      <hr>
      <div style="text-align:center; font-size:0.82rem;">Terima kasih telah memesan di Blossom Florist!<br>Simpan struk ini sebagai bukti pembayaran yang sah.</div>
    </div>
  `;
  document.getElementById('receiptBody').innerHTML = receiptHtml;
  openModalEl('receiptModalOverlay');
}
