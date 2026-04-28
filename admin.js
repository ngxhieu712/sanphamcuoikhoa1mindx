
// ADMIN JS - PHIÊN BẢN ĐẦY ĐỦ

// ============================================================
// KHAI BÁO BIẾN TOÀN CỤC
// ============================================================
// let=tạo biến | allProducts=mảng chứa tất cả sản phẩm | []=mảng rỗng, sẽ được đọc từ localStorage
let allProducts = [];
// let=tạo biến | allSellers=mảng chứa tất cả người bán
let allSellers = [];
// let=tạo biến | allBuyers=mảng chứa tất cả khách hàng
let allBuyers = [];
// let=tạo biến | allOrders=mảng chứa tất cả đơn hàng
let allOrders = [];
// let=tạo biến | allVouchers=mảng chứa tất cả voucher
let allVouchers = [];
// let=tạo biến | notifications=mảng chứa thông báo hệ thống
let notifications = [];

// 30 sản phẩm mặc định - dùng khi localStorage chưa có dữ liệu (máy mới)
const defaultProducts = [
  {id:1,name:'IPhone 17 Promax',icon:'https://i.pinimg.com/736x/19/28/7c/19287c8799f8c0ce38103cfe7a240bea.jpg',price:8990000,ori:12990000,disc:30,status:'active',sellerOwned:false},
  {id:2,name:'Tai nghe Baseus Wm2',icon:'https://i.pinimg.com/736x/32/53/ee/3253eee1d4d2f9079076d005fce8631a.jpg',price:5490000,ori:9990000,disc:45,status:'active',sellerOwned:false},
  {id:3,name:'Laptop ThinkPad X1 Carbon Gen 15',icon:'https://i.pinimg.com/736x/10/41/61/1041617893c350c59c14bca6639f102e.jpg',price:12490000,ori:16590000,disc:25,status:'active',sellerOwned:false},
  {id:4,name:'Apple Watch Series 10',icon:'https://i.pinimg.com/736x/32/e1/60/32e16036e4c88b0079199a697b464bdc.jpg',price:9290000,ori:11590000,disc:20,status:'active',sellerOwned:false},
  {id:5,name:'Máy ảnh Canon V12',icon:'https://i.pinimg.com/736x/0c/30/ab/0c30ab1f0e78f71a0e66be03fcc79c57.jpg',price:14990000,ori:22990000,disc:35,status:'active',sellerOwned:false},
  {id:6,name:'Giày Nike AF1',icon:'https://i.pinimg.com/736x/63/e9/da/63e9da7962190e04440a5c8ba2e65aa0.jpg',price:2450000,ori:3200000,disc:23,status:'active',sellerOwned:false},
  {id:7,name:'Hộp Gói quà',icon:'https://i.pinimg.com/736x/88/68/c1/8868c1254d97a25cc596f634f7f7ebaf.jpg',price:389000,ori:650000,disc:40,status:'active',sellerOwned:false},
  {id:8,name:'Nồi Chiên Không Dầu AceCook',icon:'https://i.pinimg.com/736x/06/dd/b6/06ddb6e51ef064bfb5842a099e2d84aa.jpg',price:1290000,ori:2190000,disc:41,status:'active',sellerOwned:false},
  {id:9,name:'Vitamin C Pharmacy',icon:'https://i.pinimg.com/736x/d9/de/e1/d9dee1dff4bc97cc67b4f0d483173980.jpg',price:285000,ori:420000,disc:32,status:'active',sellerOwned:false},
  {id:10,name:'Bàn Chải Điện Colgate',icon:'https://i.pinimg.com/736x/a5/d6/d5/a5d6d548a5f03ca7a28f7dec3db977b0.jpg',price:590000,ori:890000,disc:34,status:'active',sellerOwned:false},
  {id:11,name:'Máy Tăm Nước Panasonic',icon:'https://i.pinimg.com/736x/7f/11/b5/7f11b58760bc2f928e1c494bdcbebb9c.jpg',price:1250000,ori:1800000,disc:31,status:'active',sellerOwned:false},
  {id:12,name:'Áo Bóng Đá Manchester United',icon:'https://i.pinimg.com/736x/e3/d2/26/e3d226a2bd6dc59cec014349cdddbc2e.jpg',price:850000,ori:1200000,disc:29,status:'active',sellerOwned:false},
  {id:13,name:'Vợt Cầu Lông Yonex 1000zz',icon:'https://i.pinimg.com/736x/30/69/a6/3069a67a901069a6b849bfff9f656178.jpg',price:9900000,ori:11500000,disc:14,status:'active',sellerOwned:false},
  {id:14,name:'Cặp sách Degrey',icon:'https://i.pinimg.com/736x/8b/98/5a/8b985a52779e7e0565b6eb24e1b96f76.jpg',price:650000,ori:950000,disc:32,status:'active',sellerOwned:false},
  {id:15,name:'Lego Ninjago',icon:'https://i.pinimg.com/736x/42/df/1b/42df1bab743a5e8e0e530feb7d920288.jpg',price:3200000,ori:4500000,disc:29,status:'active',sellerOwned:false},
  {id:16,name:'Áo Choàng Tàng Hình Của Doraemon',icon:'https://i.pinimg.com/736x/21/0c/cc/210cccb91cd4e5f770b66177f5492dba.jpg',price:1100000,ori:1550000,disc:29,status:'active',sellerOwned:false},
  {id:17,name:'Đồng Hồ Ngưng Đọng Thời Gian',icon:'https://i.pinimg.com/736x/92/44/87/9244875ae0a2fc831f90ce3e8e112e36.jpg',price:450000,ori:720000,disc:38,status:'active',sellerOwned:false},
  {id:18,name:'Đồng hồ Ben 10 Alien Ultimate',icon:'https://i.pinimg.com/736x/8e/fd/14/8efd146b3c054c830daccbb2f3cc7c9d.jpg',price:2800000,ori:3600000,disc:22,status:'active',sellerOwned:false},
  {id:19,name:'Sách Hoàng Tử Bé',icon:'https://i.pinimg.com/736x/17/51/ae/1751ae921f523867b85b1e732dcd949e.jpg',price:3500000,ori:4200000,disc:17,status:'active',sellerOwned:false},
  {id:20,name:'Chuột Không Dây Logitech MX Master',icon:'https://i.pinimg.com/736x/f5/2a/03/f52a03fffef89546778908c26d8e96cf.jpg',price:1950000,ori:2500000,disc:22,status:'active',sellerOwned:false},
  {id:21,name:'Tivi Coocaa 50 inches',icon:'https://i.pinimg.com/736x/54/5d/e2/545de284367bf4513b6ce456f0341db1.jpg',price:1650000,ori:2100000,disc:21,status:'active',sellerOwned:false},
  {id:22,name:'Áo Giữ Nhiệt Faraha',icon:'https://i.pinimg.com/736x/90/72/f8/9072f8dbae0edc6335d8afcb031c9755.jpg',price:6800000,ori:8500000,disc:20,status:'active',sellerOwned:false},
  {id:23,name:'Đồng Hồ Thông Minh Apple Watch SE',icon:'https://i.pinimg.com/736x/5c/2a/91/5c2a91eb9dd6cf8bcbf800bba4a9ef1a.jpg',price:5400000,ori:7000000,disc:23,status:'active',sellerOwned:false},
  {id:24,name:'PS5',icon:'https://i.pinimg.com/736x/30/35/7f/30357f6208f2ce95bfebf0259083b29d.jpg',price:4200000,ori:5800000,disc:28,status:'active',sellerOwned:false},
  {id:25,name:'G-IDLE Tomboy Album',icon:'https://i.pinimg.com/736x/85/5f/73/855f737aafe4a9fcf9dfe9ab766e5a0f.jpg',price:8900000,ori:12000000,disc:26,status:'active',sellerOwned:false},
  {id:26,name:'Sen Đá',icon:'https://i.pinimg.com/736x/e1/e3/81/e1e381302c2bb2dbf80f3e148572dd12.jpg',price:1350000,ori:1900000,disc:29,status:'active',sellerOwned:false},
  {id:27,name:'Kiếm Kim Cương Minecraft',icon:'https://i.pinimg.com/736x/43/7c/11/437c11f6cd55d6366a9c06f1f42d13c3.jpg',price:550000,ori:800000,disc:31,status:'active',sellerOwned:false},
  {id:28,name:'Găng tay Adidas Predator',icon:'https://i.pinimg.com/736x/02/85/01/02850105ae45b3438cbdedadc729c975.jpg',price:390000,ori:600000,disc:35,status:'active',sellerOwned:false},
  {id:29,name:'Sạc Dự Phòng Samsung 20000mAh',icon:'https://i.pinimg.com/736x/a8/69/06/a869063887ccf1d4a7bf298b10a1040c.jpg',price:850000,ori:1100000,disc:23,status:'active',sellerOwned:false},
  {id:30,name:'SkateBoard Yoric Verse2',icon:'https://i.pinimg.com/736x/42/77/10/427710ab16bc59b81d02b7cbd44c95fe.jpg',price:450000,ori:650000,disc:31,status:'active',sellerOwned:false}
];

// ============================================================
// TIỆN ÍCH
// ============================================================
// const=tạo biến không đổi | fmt=tên hàm "format" | (n)=tham số số tiền | Number(n)=đảm bảo n là số | .toLocaleString('vi-VN')=định dạng theo kiểu VN | +'₫'=nối ký tự đồng tiền
const fmt = (n) => Number(n).toLocaleString('vi-VN') + '₫';

// ============================================================
// ĐỌC DỮ LIỆU TỪ LOCALSTORAGE
// ============================================================
// function=khai báo hàm | loadAdminData=tên hàm "tải dữ liệu admin"
function loadAdminData() {
  // nếu localStorage chưa có sản phẩm thì dùng 30 sản phẩm mặc định và lưu vào localStorage luôn
  const savedProducts = localStorage.getItem('allProducts');
  if (!savedProducts) {
    localStorage.setItem('allProducts', JSON.stringify(defaultProducts));
  }
  // JSON.parse=chuyển chuỗi JSON thành mảng | localStorage.getItem=lấy dữ liệu theo key | ||'[]'=nếu null thì dùng mảng rỗng
  allProducts = JSON.parse(localStorage.getItem('allProducts') || '[]');
  allSellers  = JSON.parse(localStorage.getItem('allSellers')  || '[]');
  allBuyers   = JSON.parse(localStorage.getItem('allBuyers')   || '[]');
  allOrders   = JSON.parse(localStorage.getItem('allOrders')   || '[]');
  allVouchers = JSON.parse(localStorage.getItem('allVouchers') || '[]');
  notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
}

// ============================================================
// LƯU DỮ LIỆU VÀO LOCALSTORAGE
// ============================================================
// function=khai báo hàm | saveKey=tên hàm "lưu key" | key=tên key cần lưu | data=dữ liệu cần lưu
function saveKey(key, data) {
  // localStorage.setItem=lưu vào bộ nhớ | JSON.stringify=chuyển mảng thành chuỗi JSON để lưu
  localStorage.setItem(key, JSON.stringify(data));
  // sau khi lưu thì đọc lại để đồng bộ các biến
  loadAdminData();
}

// ============================================================
// CHUYỂN TAB MENU
// ============================================================
// function=khai báo hàm | switchTab=tên hàm "chuyển tab" | tab=số tab cần chuyển (0-6)
function switchTab(tab) {
  // querySelectorAll=tìm tất cả thẻ a trong menu | .forEach=duyệt qua từng cái | (a,i)=a là thẻ, i là số thứ tự
  document.querySelectorAll('.admin-menu a').forEach((a, i) => {
    // .toggle('active', i===tab)=thêm class 'active' nếu i bằng tab, xóa nếu không bằng
    a.classList.toggle('active', i === tab);
  });
  // gọi hàm render tương ứng với tab được chọn
  if (tab === 0) renderDashboard();
  if (tab === 1) renderStoreManagement();
  if (tab === 2) renderProductManagement();
  if (tab === 3) renderOrderManagement();
  if (tab === 4) renderBuyerManagement();
  if (tab === 5) renderSellerManagement();
  if (tab === 6) renderSupportManagement();
}

// ============================================================
// TRANG TỔNG QUAN (DASHBOARD)
// ============================================================
// function=khai báo hàm | renderDashboard=tên hàm "vẽ trang tổng quan"
function renderDashboard() {
  // đọc dữ liệu mới nhất trước khi hiển thị
  loadAdminData();
  // đổi tiêu đề header
  document.getElementById('adminTitle').textContent = 'Tổng Quan Hệ Thống';
  // tính tổng doanh thu thực (không tính đơn đã hủy và đã hoàn tiền)
  const totalRevenue = allOrders.reduce((s, o) => {
    // nếu đơn đã hoàn tiền hoặc đã hủy thì không tính vào doanh thu
    if (o.status === 'Đã hoàn tiền' || o.status === 'Đã hủy') return s;
    // (o.total||0)=nếu total undefined thì dùng 0 tránh lỗi
    return s + (o.total || 0);
  }, 0);
  // tạo HTML 4 thẻ thống kê và tổng doanh thu, nhét vào adminContent
  document.getElementById('adminContent').innerHTML = `
    <div class="admin-section">
      <h2 style="margin-bottom:18px">Thống Kê Tổng Quan</h2>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px">
        <div style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:22px;border-radius:12px;text-align:center">
          <div style="font-size:32px;font-weight:700">${allProducts.length}</div>
          <div style="margin-top:6px;opacity:0.9">Sản phẩm</div>
        </div>
        <div style="background:linear-gradient(135deg,#f093fb,#f5576c);color:white;padding:22px;border-radius:12px;text-align:center">
          <div style="font-size:32px;font-weight:700">${allSellers.length}</div>
          <div style="margin-top:6px;opacity:0.9">Người bán</div>
        </div>
        <div style="background:linear-gradient(135deg,#4facfe,#00f2fe);color:white;padding:22px;border-radius:12px;text-align:center">
          <div style="font-size:32px;font-weight:700">${allBuyers.length}</div>
          <div style="margin-top:6px;opacity:0.9">Khách hàng</div>
        </div>
        <div style="background:linear-gradient(135deg,#43e97b,#38f9d7);color:white;padding:22px;border-radius:12px;text-align:center">
          <div style="font-size:32px;font-weight:700">${allOrders.length}</div>
          <div style="margin-top:6px;opacity:0.9">Đơn hàng</div>
        </div>
      </div>
      <div style="background:#fff7f0;border:2px solid #ee4d2d;border-radius:10px;padding:20px;display:inline-block">
        <div style="font-size:13px;color:#888;margin-bottom:6px">Tổng doanh thu</div>
        <div style="font-size:28px;font-weight:700;color:#ee4d2d">${fmt(totalRevenue)}</div>
      </div>
    </div>
  `;
}

// ============================================================
// QUẢN LÝ CỬA HÀNG (Tab 1)
// ============================================================
// function=khai báo hàm | renderStoreManagement=tên hàm "vẽ trang quản lý cửa hàng"
function renderStoreManagement() {
  loadAdminData();
  document.getElementById('adminTitle').textContent = 'Quản Lý Cửa Hàng';

  // .find(n=>n.active)=tìm thông báo đầu tiên đang bật (active=true)
  const activeNotif = notifications.find(n => n.active);
  // đọc tiêu đề banner đã lưu, nếu chưa có thì dùng mặc định
  const currentBanner = localStorage.getItem('admin_bannerTitle') || 'Siêu Sale Tháng 4';

  document.getElementById('adminContent').innerHTML = `
    <div class="admin-section">
      <h3 style="margin-bottom:16px">Chỉnh sửa Banner</h3>
      <div class="form-group">
        <label>Tiêu đề Banner Chính</label>
        <input type="text" id="bannerTitle" value="${currentBanner}" placeholder="Nhập tiêu đề banner...">
      </div>
      <button class="btn-save" onclick="applyBanner()">Lưu Banner</button>
    </div>

    <div class="admin-section">
      <h3 style="margin-bottom:16px">Thông Báo Hệ Thống</h3>
      <div class="form-group">
        <label>Nội dung thông báo</label>
        <textarea id="notifMsg" rows="3" placeholder="Ví dụ: Hệ thống bảo trì từ 23h-01h ngày 01/05...">${activeNotif ? activeNotif.message : ''}</textarea>
      </div>
      <div style="margin-bottom:14px">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600">
          <input type="checkbox" id="notifActive" ${activeNotif ? 'checked' : ''} style="width:16px;height:16px;accent-color:#ee4d2d">
          Kích hoạt thông báo (hiển thị trên trang bán hàng)
        </label>
      </div>
      <button class="btn-save" onclick="applyNotification()">Đăng Thông Báo</button>

      ${notifications.length > 0 ? `
      <h4 style="margin-top:24px;margin-bottom:10px">Lịch sử thông báo</h4>
      <table>
        <thead><tr><th>Nội dung</th><th>Trạng thái</th><th>Ngày</th><th>Hành động</th></tr></thead>
        <tbody>
          ${notifications.map((n, i) => `
            <tr>
              <td style="max-width:300px">${n.message}</td>
              <td><span style="padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;background:${n.active ? '#e8f5e9' : '#f5f5f5'};color:${n.active ? '#2e7d32' : '#999'}">${n.active ? 'Đang hiển thị' : 'Tắt'}</span></td>
              <td style="font-size:12px;color:#888">${new Date(n.date).toLocaleDateString('vi-VN')}</td>
              <td>
                <button onclick="toggleNotif(${i})" style="background:${n.active ? '#ff9800' : '#4caf50'};color:white;border:none;padding:5px 10px;border-radius:4px;cursor:pointer;font-size:12px;margin-right:4px">${n.active ? 'Tắt' : 'Bật'}</button>
                <button onclick="deleteNotif(${i})" style="background:#f44336;color:white;border:none;padding:5px 10px;border-radius:4px;cursor:pointer;font-size:12px">Xóa</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>` : ''}
    </div>

    <div class="admin-section">
      <h3 style="margin-bottom:16px">Quản Lý Voucher</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:end;margin-bottom:16px">
        <div class="form-group" style="margin:0">
          <label>Mã voucher</label>
          <input type="text" id="voucherCode" placeholder="VD: SALE20" style="text-transform:uppercase">
        </div>
        <div class="form-group" style="margin:0">
          <label>Giảm (%)</label>
          <input type="number" id="voucherDisc" placeholder="VD: 20" min="1" max="100">
        </div>
        <button class="btn-save" onclick="addNewVoucher()" style="height:42px;padding:0 20px">Tạo Voucher</button>
      </div>
      <table>
        <thead><tr><th>Mã Voucher</th><th>Giảm giá</th><th>Trạng thái</th><th>Hành động</th></tr></thead>
        <tbody id="voucherTable"></tbody>
      </table>
    </div>
  `;
  renderVoucherTable();
}

function applyBanner() {
  const val = document.getElementById('bannerTitle').value.trim();
  if (!val) return alert('Vui lòng nhập tiêu đề banner');
  localStorage.setItem('admin_bannerTitle', val);
  alert('Da luu tieu de banner!\nTieu de: ' + val);
}

function applyNotification() {
  const msg = document.getElementById('notifMsg').value.trim();
  const active = document.getElementById('notifActive').checked;
  if (!msg) return alert('Vui lòng nhập nội dung thông báo');

  // Tắt tất cả thông báo cũ nếu đang bật cái mới
  if (active) {
    notifications.forEach(n => n.active = false);
  }

  notifications.unshift({ message: msg, active: active, date: new Date().toISOString() });
  saveKey('notifications', notifications);
  alert('Da dang thong bao!\nTrang thai: ' + (active ? 'Đang hiển thị' : 'Đã tắt'));
  renderStoreManagement();
}

function toggleNotif(index) {
  // Nếu bật thông báo này thì tắt tất cả cái khác
  const willActivate = !notifications[index].active;
  if (willActivate) {
    notifications.forEach(n => n.active = false);
  }
  notifications[index].active = willActivate;
  saveKey('notifications', notifications);
  renderStoreManagement();
}

function deleteNotif(index) {
  if (confirm('Xóa thông báo này?')) {
    notifications.splice(index, 1);
    saveKey('notifications', notifications);
    renderStoreManagement();
  }
}

function addNewVoucher() {
  const code = document.getElementById('voucherCode').value.trim().toUpperCase();
  const disc = parseInt(document.getElementById('voucherDisc').value) || 0;
  if (!code) return alert('Vui lòng nhập mã voucher');
  if (disc <= 0 || disc > 100) return alert('Giảm giá phải từ 1-100%');
  if (allVouchers.some(v => v.code === code)) return alert('Mã voucher này đã tồn tại!');

  allVouchers.unshift({ code, discount: disc, active: true });
  saveKey('allVouchers', allVouchers);
  document.getElementById('voucherCode').value = '';
  document.getElementById('voucherDisc').value = '';
  renderVoucherTable();
  alert('Voucher ' + code + ' đã được tạo!');
}

function renderVoucherTable() {
  const tbody = document.getElementById('voucherTable');
  if (!tbody) return;
  if (allVouchers.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:#999;padding:20px">Chưa có voucher nào</td></tr>';
    return;
  }
  tbody.innerHTML = allVouchers.map(v => `
    <tr>
      <td><strong style="color:#ee4d2d;font-size:15px">${v.code}</strong></td>
      <td><span style="background:#fff3e0;color:#e65100;padding:4px 12px;border-radius:20px;font-weight:700">-${v.discount}%</span></td>
      <td><span style="padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;background:${v.active ? '#e8f5e9' : '#f5f5f5'};color:${v.active ? '#2e7d32' : '#999'}">${v.active ? 'Hoạt động' : 'Tắt'}</span></td>
      <td>
        <button onclick="toggleVoucher('${v.code}')" style="background:${v.active ? '#ff9800' : '#4caf50'};color:white;border:none;padding:5px 10px;border-radius:4px;cursor:pointer;font-size:12px;margin-right:4px">${v.active ? 'Tắt' : 'Bật'}</button>
        <button onclick="deleteVoucher('${v.code}')" style="background:#f44336;color:white;border:none;padding:5px 10px;border-radius:4px;cursor:pointer;font-size:12px">Xóa</button>
      </td>
    </tr>
  `).join('');
}

function toggleVoucher(code) {
  const v = allVouchers.find(v => v.code === code);
  if (v) { v.active = !v.active; saveKey('allVouchers', allVouchers); renderVoucherTable(); }
}

function deleteVoucher(code) {
  if (confirm('Xóa voucher ' + code + '?')) {
    allVouchers = allVouchers.filter(v => v.code !== code);
    saveKey('allVouchers', allVouchers);
    renderVoucherTable();
  }
}

// PRODUCT MANAGEMENT (Tab 2) 
function renderProductManagement() {
  loadAdminData();
  document.getElementById('adminTitle').textContent = 'Quản Lý Sản Phẩm';
  let rows = allProducts.map(p => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <img src="${p.icon}" style="width:40px;height:40px;object-fit:cover;border-radius:6px;border:1px solid #eee">
          <span>${p.name}</span>
        </div>
      </td>
      <td>${fmt(p.price)}</td>
      <td>${fmt(p.ori)}</td>
      <td><span style="background:${p.status==='active'?'#e8f5e9':'#fce4ec'};color:${p.status==='active'?'#2e7d32':'#c62828'};padding:3px 10px;border-radius:20px;font-size:12px">${p.status==='active'?'Đang bán':'Ngưng bán'}</span></td>
      <td>${p.sellerOwned ? 'Người bán' : 'Hệ thống'}</td>
      <td>
        <button onclick="deleteProduct(${p.id})" style="background:#f44336;color:white;border:none;padding:5px 12px;border-radius:4px;cursor:pointer;font-size:12px">
          Xóa
        </button>
      </td>
    </tr>
  `).join('');
  document.getElementById('adminContent').innerHTML = `
    <div class="admin-section">
      <h3 style="margin-bottom:16px">Tất cả sản phẩm (${allProducts.length})</h3>
      <table>
        <thead><tr><th>Tên sản phẩm</th><th>Giá bán</th><th>Giá gốc</th><th>Trạng thái</th><th>Nguồn</th><th>Hành động</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="6" style="text-align:center;color:#999;padding:20px">Chưa có sản phẩm</td></tr>'}</tbody>
      </table>
    </div>
  `;
}

function deleteProduct(productId) {
  const p = allProducts.find(p => p.id === productId);
  if (!p) return;
  if (confirm(`Xóa sản phẩm "${p.name}"? Hành động này không thể hoàn tác.`)) {
    allProducts = allProducts.filter(p => p.id !== productId);
    saveKey('allProducts', allProducts);
    renderProductManagement();
    showToast('success', 'Đã xóa sản phẩm');
  }
}

// ORDER MANAGEMENT (Tab 3) 
function renderOrderManagement() {
  loadAdminData();
  document.getElementById('adminTitle').textContent = 'Quản Lý Đơn Hàng';

  // Chỉ tính doanh thu từ đơn KHÔNG bị hoàn
  const totalRevenue = allOrders.reduce((s, o) => {
    if (o.status === 'Đã hoàn tiền' || o.status === 'Đã hủy') return s;
    return s + (o.total || 0);
  }, 0);

  const totalRefunded = allOrders.reduce((s, o) => {
    if (o.status === 'Đã hoàn tiền' || o.status === 'Đã hủy') return s + (o.total || 0);
    return s;
  }, 0);

  const pendingReturn = allOrders.filter(o => o.status === 'Yêu cầu hoàn').length;

  const statusStyle = {
    'Chờ xác nhận': { bg: '#fff3e0', color: '#e65100' },
    'Đang chuẩn bị': { bg: '#e3f2fd', color: '#1565c0' },
    'Đang giao':     { bg: '#f3e5f5', color: '#6a1b9a' },
    'Đã giao':       { bg: '#e8f5e9', color: '#2e7d32' },
    'Đã hủy':        { bg: '#fce4ec', color: '#c62828' },
    'Yêu cầu hoàn':  { bg: '#fff8e1', color: '#f57f17' },
    'Đã hoàn tiền':  { bg: '#f3e5f5', color: '#6a1b9a' },
    'completed':     { bg: '#e8f5e9', color: '#2e7d32' }
  };

  let rows = allOrders.map((o, i) => {
    const st = statusStyle[o.status] || { bg: '#f5f5f5', color: '#999' };
    const isReturn = o.status === 'Yêu cầu hoàn';
    return `
    <tr style="${isReturn ? 'background:#fffde7' : ''}">
      <td><strong>${o.id}</strong></td>
      <td>
        <div style="font-weight:600">${o.buyerName}</div>
        <div style="font-size:12px;color:#888">${o.buyerEmail}</div>
      </td>
      <td>${o.items.map(it => `<div style="font-size:12px">• ${it.name} x${it.qty}</div>`).join('')}</td>
      <td style="color:${o.status === 'Đã hoàn tiền' ? '#c62828' : '#ee4d2d'};font-weight:700">
        ${o.status === 'Đã hoàn tiền' ? `<span style="text-decoration:line-through;color:#ccc">${fmt(o.total)}</span><br><span style="font-size:11px;color:#c62828">Đã hoàn</span>` : fmt(o.total)}
      </td>
      <td style="font-size:12px">${new Date(o.date).toLocaleDateString('vi-VN')}</td>
      <td>
        <span style="padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;background:${st.bg};color:${st.color}">${o.status}</span>
        ${isReturn ? `<div style="font-size:11px;color:#f57f17;margin-top:3px">Lý do: ${o.returnReason}</div>` : ''}
      </td>
      <td>
        ${isReturn ? `
          <button onclick="confirmReturn(${i})" style="background:#f44336;color:white;border:none;padding:5px 10px;border-radius:4px;cursor:pointer;font-size:12px;margin-bottom:4px;display:block;width:100%">Xác nhận hoàn tiền</button>
          <button onclick="rejectReturn(${i})" style="background:#666;color:white;border:none;padding:5px 10px;border-radius:4px;cursor:pointer;font-size:12px;display:block;width:100%">Từ chối</button>
        ` : `
          <select onchange="updateOrderStatus(${i}, this.value)" style="padding:5px 8px;border:1px solid #ddd;border-radius:4px;font-size:12px;cursor:pointer">
            <option value="">-- Cập nhật --</option>
            <option value="Chờ xác nhận">Chờ xác nhận</option>
            <option value="Đang chuẩn bị">Đang chuẩn bị</option>
            <option value="Đang giao">Đang giao</option>
            <option value="Đã giao">Đã giao</option>
            <option value="Đã hủy">Đã hủy</option>
          </select>
        `}
      </td>
      <td>
        ${o.review ? `
          <div style="font-size:12px">
            <span style="color:#f57224">${'★'.repeat(o.review.stars)}${'☆'.repeat(5 - o.review.stars)}</span>
            <span style="color:#888">(${o.review.stars}/5)</span>
            <div style="color:#555;margin-top:2px;max-width:150px;font-size:11px">${o.review.comment}</div>
          </div>
        ` : '<span style="color:#ccc;font-size:12px">Chưa đánh giá</span>'}
      </td>
    </tr>`;
  }).join('');

  document.getElementById('adminContent').innerHTML = `
    <div class="admin-section">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:10px">
        <h3>Tất cả đơn hàng (${allOrders.length})</h3>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          ${pendingReturn > 0 ? `<div style="background:#fff8e1;border:1px solid #f57f17;border-radius:8px;padding:10px 16px">
            <span style="font-size:12px;color:#f57f17;font-weight:700">${pendingReturn} yêu cầu hoàn hàng</span>
          </div>` : ''}
          ${totalRefunded > 0 ? `<div style="background:#fce4ec;border:1px solid #f44336;border-radius:8px;padding:10px 16px">
            <span style="font-size:12px;color:#888">Đã hoàn: </span>
            <strong style="color:#c62828">-${fmt(totalRefunded)}</strong>
          </div>` : ''}
          <div style="background:#fff7f0;border:1px solid #ee4d2d;border-radius:8px;padding:10px 16px">
            <span style="font-size:12px;color:#888">Doanh thu thực: </span>
            <strong style="color:#ee4d2d;font-size:16px">${fmt(totalRevenue)}</strong>
          </div>
        </div>
      </div>
      <table>
        <thead><tr><th>Mã đơn</th><th>Khách hàng</th><th>Sản phẩm</th><th>Tổng tiền</th><th>Ngày đặt</th><th>Trạng thái</th><th>Hành động</th><th>Đánh giá</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="8" style="text-align:center;color:#999;padding:20px">Chưa có đơn hàng nào</td></tr>'}</tbody>
      </table>
    </div>
  `;
}

function updateOrderStatus(index, newStatus) {
  if (!newStatus) return;
  allOrders[index].status = newStatus;
  saveKey('allOrders', allOrders);
  renderOrderManagement();
}

function confirmReturn(index) {
  if (confirm(`Xác nhận hoàn tiền ${fmt(allOrders[index].total)} cho khách hàng ${allOrders[index].buyerName}?`)) {
    allOrders[index].status = 'Đã hoàn tiền';
    allOrders[index].refundDate = new Date().toISOString();
    saveKey('allOrders', allOrders);
    alert('Đã xác nhận hoàn tiền. Doanh thu đã được cập nhật.');
    renderOrderManagement();
  }
}

function rejectReturn(index) {
  if (confirm('Từ chối yêu cầu hoàn hàng này? Đơn hàng sẽ trở về trạng thái Đã giao.')) {
    allOrders[index].status = 'Đã giao';
    allOrders[index].returnReason = null;
    saveKey('allOrders', allOrders);
    renderOrderManagement();
  }
}

function showToast(type, msg) {
  const existing = document.getElementById('adminToast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'adminToast';
  toast.textContent = msg;
  toast.style.cssText = `position:fixed;bottom:24px;right:24px;background:${type==='success'?'#27ae60':'#e74c3c'};color:white;padding:12px 20px;border-radius:8px;font-size:13px;z-index:9999;font-weight:600`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

// BUYER MANAGEMENT (Tab 4) 
let buyerTab = 'active';

function renderBuyerManagement() {
  loadAdminData();
  document.getElementById('adminTitle').textContent = 'Quản Lý Khách Hàng';
  const deletedBuyers = JSON.parse(localStorage.getItem('deletedBuyers') || '[]');

  // Tab bar
  const tabBar = `
    <div style="display:flex;gap:0;margin-bottom:20px;border-bottom:2px solid #eee">
      <button onclick="buyerTab='active'; renderBuyerManagement()" style="padding:10px 20px;background:none;border:none;cursor:pointer;font-size:13px;font-weight:600;color:${buyerTab==='active'?'#ee4d2d':'#888'};border-bottom:${buyerTab==='active'?'2px solid #ee4d2d':'2px solid transparent'};margin-bottom:-2px">
        Đang hoạt động (${allBuyers.length})
      </button>
      <button onclick="buyerTab='deleted'; renderBuyerManagement()" style="padding:10px 20px;background:none;border:none;cursor:pointer;font-size:13px;font-weight:600;color:${buyerTab==='deleted'?'#ee4d2d':'#888'};border-bottom:${buyerTab==='deleted'?'2px solid #ee4d2d':'2px solid transparent'};margin-bottom:-2px">
        Đã xóa (${deletedBuyers.length})
      </button>
    </div>`;

  if (buyerTab === 'active') {
    let rows = allBuyers.map(b => {
      const buyerOrders = allOrders.filter(o => o.buyerEmail === b.email);
      const totalSpent = buyerOrders.reduce((s, o) => s + (o.total || 0), 0);
      return `
        <tr>
          <td><strong>${b.name}</strong></td>
          <td>${b.email}</td>
          <td style="font-size:12px;color:#888">${b.registerDate || '-'}</td>
          <td style="text-align:center">${buyerOrders.length}</td>
          <td style="color:#ee4d2d;font-weight:600">${fmt(totalSpent)}</td>
          <td>
            <button onclick="deleteBuyer('${b.email}')" style="background:#f44336;color:white;border:none;padding:5px 12px;border-radius:4px;cursor:pointer;font-size:12px">Xóa</button>
          </td>
        </tr>`;
    }).join('');

    document.getElementById('adminContent').innerHTML = `
      <div class="admin-section">
        ${tabBar}
        <table>
          <thead><tr><th>Tên</th><th>Email</th><th>Ngày đăng ký</th><th style="text-align:center">Đơn hàng</th><th>Tổng chi tiêu</th><th>Hành động</th></tr></thead>
          <tbody>${rows || '<tr><td colspan="6" style="text-align:center;color:#999;padding:20px">Chưa có khách hàng nào</td></tr>'}</tbody>
        </table>
      </div>`;

  } else {
    let rows = deletedBuyers.map(b => {
      const buyerOrders = allOrders.filter(o => o.buyerEmail === b.email);
      return `
        <tr style="background:#fff5f5">
          <td>
            <div style="font-weight:600;color:#c62828">${b.name}</div>
            <div style="font-size:11px;color:#f44336">Đã xóa tài khoản</div>
          </td>
          <td style="color:#888">${b.email}</td>
          <td style="font-size:12px;color:#888">${b.registerDate || '-'}</td>
          <td style="font-size:12px;color:#888">${new Date(b.deletedDate).toLocaleDateString('vi-VN')}</td>
          <td style="text-align:center">${b.orderCount || 0}</td>
          <td style="color:#ee4d2d;font-weight:600">${fmt(b.totalSpent || 0)}</td>
          <td>
            <button onclick="restoreBuyer('${b.email}')" style="background:#4caf50;color:white;border:none;padding:5px 12px;border-radius:4px;cursor:pointer;font-size:12px">Khôi phục</button>
          </td>
        </tr>
        ${buyerOrders.length > 0 ? `
        <tr style="background:#fff8f8">
          <td colspan="7" style="padding:8px 16px;font-size:12px;color:#888">
            Lịch sử đơn hàng: ${buyerOrders.map(o => `<span style="background:#f5f5f5;padding:2px 8px;border-radius:4px;margin-right:4px">#${o.id} — ${fmt(o.total)} — ${o.status}</span>`).join('')}
          </td>
        </tr>` : ''}`;
    }).join('');

    document.getElementById('adminContent').innerHTML = `
      <div class="admin-section">
        ${tabBar}
        <table>
          <thead><tr><th>Tên</th><th>Email</th><th>Ngày đăng ký</th><th>Ngày xóa</th><th style="text-align:center">Đơn hàng</th><th>Tổng chi tiêu</th><th>Hành động</th></tr></thead>
          <tbody>${rows || '<tr><td colspan="7" style="text-align:center;color:#999;padding:20px">Chưa có tài khoản nào bị xóa</td></tr>'}</tbody>
        </table>
      </div>`;
  }
}

function restoreBuyer(email) {
  const deletedBuyers = JSON.parse(localStorage.getItem('deletedBuyers') || '[]');
  const buyer = deletedBuyers.find(b => b.email === email);
  if (!buyer) return;
  if (confirm(`Khôi phục tài khoản "${buyer.name}"? Họ sẽ có thể đăng nhập lại.`)) {
    // Xóa khỏi danh sách đã xóa
    const newDeleted = deletedBuyers.filter(b => b.email !== email);
    localStorage.setItem('deletedBuyers', JSON.stringify(newDeleted));
    // Thêm lại vào danh sách active
    const { deletedDate, orderCount, totalSpent, ...buyerData } = buyer;
    allBuyers.push(buyerData);
    saveKey('allBuyers', allBuyers);
    renderBuyerManagement();
  }
}

function deleteBuyer(email) {
  const buyer = allBuyers.find(b => b.email === email);
  if (!buyer) return;

  const buyerOrders = allOrders.filter(o => o.buyerEmail === email);
  const totalSpent = buyerOrders.reduce((s, o) => s + (o.total || 0), 0);

  const msg = buyerOrders.length > 0
    ? `Xóa tài khoản "${buyer.name}"?\n\nKhách này có ${buyerOrders.length} đơn hàng với tổng ${Number(totalSpent).toLocaleString('vi-VN')}đ.\nĐơn hàng sẽ được GIỮ LẠI. Tài khoản sẽ không thể đăng nhập.`
    : `Xóa tài khoản "${buyer.name}"? Tài khoản sẽ không thể đăng nhập.`;

  if (confirm(msg)) {
    // Lưu vào danh sách đã xóa
    const deletedBuyers = JSON.parse(localStorage.getItem('deletedBuyers') || '[]');
    deletedBuyers.unshift({
      ...buyer,
      deletedDate: new Date().toISOString(),
      orderCount: buyerOrders.length,
      totalSpent: totalSpent
    });
    localStorage.setItem('deletedBuyers', JSON.stringify(deletedBuyers));

    // Đánh dấu đơn hàng
    allOrders.forEach(o => {
      if (o.buyerEmail === email) o.buyerDeleted = true;
    });
    saveKey('allOrders', allOrders);

    // Xóa khỏi danh sách active
    allBuyers = allBuyers.filter(b => b.email !== email);
    saveKey('allBuyers', allBuyers);
    renderBuyerManagement();
  }
}

//SELLER MANAGEMENT (Tab 5) 
function renderSellerManagement() {
  loadAdminData();
  document.getElementById('adminTitle').textContent = 'Quản Lý Người Bán';
  let rows = allSellers.map(s => {
    const sellerProducts = allProducts.filter(p => p.sellerOwned && p.sellerId === s.id);
    const sellerOrders = allOrders.filter(o => o.items.some(item => sellerProducts.some(p => p.name === item.name)));
    const revenue = sellerOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    return `
      <tr>
        <td>
          <div style="font-weight:700;color:#333">${s.shopName}</div>
          <div style="font-size:12px;color:#888">${s.name}</div>
        </td>
        <td>${s.email}</td>
        <td style="font-size:12px;color:#888">${s.registerDate || '-'}</td>
        <td style="text-align:center">
          <span style="background:#e8f5e9;color:#2e7d32;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600">${sellerProducts.length} sp</span>
        </td>
        <td style="color:#ee4d2d;font-weight:600">${fmt(revenue)}</td>
        <td>
          <button onclick="viewSellerProducts(${s.id})" style="background:#0066cc;color:white;border:none;padding:6px 12px;border-radius:5px;cursor:pointer;font-size:12px;margin-right:5px">Xem SP</button>
          <button onclick="deleteSeller(${s.id})" style="background:#f44336;color:white;border:none;padding:6px 12px;border-radius:5px;cursor:pointer;font-size:12px">Xóa TK</button>
        </td>
      </tr>
    `;
  }).join('');
  document.getElementById('adminContent').innerHTML = `
    <div class="admin-section">
      <h3 style="margin-bottom:16px">Người bán đã đăng ký (${allSellers.length})</h3>
      <table>
        <thead><tr><th>Tên Shop / Chủ shop</th><th>Email</th><th>Ngày đăng ký</th><th style="text-align:center">Sản phẩm</th><th>Doanh thu</th><th>Hành động</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="6" style="text-align:center;color:#999;padding:20px">Chưa có người bán nào</td></tr>'}</tbody>
      </table>
    </div>
  `;
}

function viewSellerProducts(sellerId) {
  loadAdminData();
  const seller = allSellers.find(s => s.id === sellerId);
  if (!seller) return;
  const products = allProducts.filter(p => p.sellerOwned && p.sellerId === sellerId);
  document.getElementById('adminTitle').textContent = `San pham cua ${seller.shopName}`;

  let rows = products.map(p => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <img src="${p.icon}" style="width:44px;height:44px;object-fit:cover;border-radius:6px;border:1px solid #eee">
          <span style="font-weight:500">${p.name}</span>
        </div>
      </td>
      <td style="color:#ee4d2d;font-weight:700">${fmt(p.price)}</td>
      <td style="color:#999;text-decoration:line-through">${fmt(p.ori)}</td>
      <td><span style="background:#fff3e0;color:#e65100;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:700">-${p.disc}%</span></td>
      <td><span style="background:${p.status==='active'?'#e8f5e9':'#fce4ec'};color:${p.status==='active'?'#2e7d32':'#c62828'};padding:3px 10px;border-radius:20px;font-size:12px">${p.status}</span></td>
      <td>
        <button onclick="deleteSellerProduct(${p.id}, ${sellerId})" style="background:#f44336;color:white;border:none;padding:6px 12px;border-radius:5px;cursor:pointer;font-size:12px">Xóa</button>
      </td>
    </tr>
  `).join('');

  document.getElementById('adminContent').innerHTML = `
    <div class="admin-section">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
        <button onclick="switchTab(5)" style="padding:8px 16px;background:#666;color:white;border:none;border-radius:6px;cursor:pointer;font-size:13px">← Quay lại</button>
        <h3>Sản phẩm của shop: <span style="color:#ee4d2d">${seller.shopName}</span> (${products.length} sản phẩm)</h3>
      </div>
      <table>
        <thead><tr><th>Tên sản phẩm</th><th>Giá bán</th><th>Giá gốc</th><th>Giảm giá</th><th>Trạng thái</th><th>Hành động</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="6" style="text-align:center;color:#999;padding:20px">Shop này chưa có sản phẩm nào</td></tr>'}</tbody>
      </table>
    </div>
  `;
}

function deleteSellerProduct(productId, sellerId) {
  if (confirm('Xóa sản phẩm này khỏi hệ thống?')) {
    allProducts = allProducts.filter(p => p.id !== productId);
    saveKey('allProducts', allProducts);
    viewSellerProducts(sellerId);
  }
}

function deleteSeller(id) {
  const seller = allSellers.find(s => s.id === id);
  if (!seller) return;
  if (confirm(`Xóa tài khoản người bán "${seller.shopName}"?\n\nLưu ý: Sản phẩm của họ sẽ không còn thuộc seller này.`)) {
    allSellers = allSellers.filter(s => s.id !== id);
    allProducts.forEach(p => {
      if (p.sellerOwned && p.sellerId === id) p.sellerOwned = false;
    });
    saveKey('allSellers', allSellers);
    saveKey('allProducts', allProducts);
    renderSellerManagement();
  }
}

// SUPPORT MANAGEMENT
function renderSupportManagement() {
  loadAdminData();
  document.getElementById('adminTitle').textContent = 'Hỗ Trợ Khách Hàng';
  const tickets = JSON.parse(localStorage.getItem('supportTickets') || '[]');
  const pending = tickets.filter(t => !t.reply).length;

  let rows = tickets.map((t, i) => `
    <tr>
      <td><strong style="color:#ee4d2d">${t.id}</strong></td>
      <td>
        <div style="font-weight:600">${t.userName}</div>
        <div style="font-size:12px;color:#888">${t.userEmail}</div>
      </td>
      <td><span style="background:#e3f2fd;color:#1565c0;padding:3px 8px;border-radius:12px;font-size:12px">${t.topic}</span></td>
      <td style="max-width:200px;font-size:12px">${t.message}</td>
      <td style="font-size:12px;color:#888">${new Date(t.date).toLocaleDateString('vi-VN')}</td>
      <td>
        ${t.reply
          ? `<span style="color:#2e7d32;font-size:12px;font-weight:600">Đã phản hồi</span>`
          : `<span style="color:#ff9800;font-size:12px;font-weight:600">Chờ phản hồi</span>`
        }
      </td>
      <td>
        <button onclick="openReplyModal(${i})" style="background:#0066cc;color:white;border:none;padding:5px 10px;border-radius:4px;cursor:pointer;font-size:12px">
          ${t.reply ? 'Sửa phản hồi' : 'Phản hồi'}
        </button>
      </td>
    </tr>
  `).join('');

  document.getElementById('adminContent').innerHTML = `
    <div class="admin-section">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <h3>Yêu cầu hỗ trợ (${tickets.length})</h3>
        ${pending > 0 ? `<span style="background:#fff3e0;color:#e65100;padding:6px 14px;border-radius:20px;font-size:13px;font-weight:600">${pending} chờ phản hồi</span>` : ''}
      </div>
      ${tickets.length === 0
        ? '<p style="text-align:center;color:#999;padding:30px">Chưa có yêu cầu hỗ trợ nào</p>'
        : `<table>
            <thead><tr><th>Mã</th><th>Người dùng</th><th>Chủ đề</th><th>Nội dung</th><th>Ngày</th><th>Trạng thái</th><th>Hành động</th></tr></thead>
            <tbody>${rows}</tbody>
           </table>`
      }
    </div>

    <div class="overlay" id="replyOverlay" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.6);z-index:1000;align-items:center;justify-content:center;padding:16px">
      <div style="background:white;border-radius:14px;width:100%;max-width:500px;padding:28px">
        <h3 style="margin-bottom:6px">Phản hồi yêu cầu</h3>
        <p id="replyTicketInfo" style="font-size:12px;color:#888;margin-bottom:16px"></p>
        <div class="form-group">
          <label>Nội dung phản hồi</label>
          <textarea id="replyMsg" rows="4" placeholder="Nhập nội dung phản hồi..."></textarea>
        </div>
        <div style="display:flex;gap:10px">
          <button onclick="document.getElementById('replyOverlay').style.display='none'" style="flex:1;padding:10px;background:#f5f5f5;border:none;border-radius:8px;cursor:pointer;font-weight:600">Hủy</button>
          <button class="btn-save" style="flex:2" onclick="submitReply()">Gửi Phản Hồi</button>
        </div>
      </div>
    </div>
  `;
}

let currentReplyIndex = -1;

function openReplyModal(index) {
  const tickets = JSON.parse(localStorage.getItem('supportTickets') || '[]');
  const t = tickets[index];
  currentReplyIndex = index;
  document.getElementById('replyTicketInfo').textContent = `Từ: ${t.userName} (${t.userEmail}) - Chủ đề: ${t.topic}`;
  document.getElementById('replyMsg').value = t.reply || '';
  document.getElementById('replyOverlay').style.display = 'flex';
}

function submitReply() {
  const reply = document.getElementById('replyMsg').value.trim();
  if (!reply) return alert('Vui lòng nhập nội dung phản hồi');

  const tickets = JSON.parse(localStorage.getItem('supportTickets') || '[]');
  tickets[currentReplyIndex].reply = reply;
  tickets[currentReplyIndex].replyDate = new Date().toISOString();
  localStorage.setItem('supportTickets', JSON.stringify(tickets));

  document.getElementById('replyOverlay').style.display = 'none';
  alert('Đã gửi phản hồi thành công!');
  renderSupportManagement();
}

// LOGOUT 
function logoutAdmin() {
  if (confirm('Đăng xuất khỏi trang admin?')) {
    window.location.href = 'hieu.html';
  }
}

//  INIT 
window.onload = () => {
  loadAdminData();
  renderDashboard();
};
