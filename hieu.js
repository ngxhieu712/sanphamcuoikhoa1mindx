// ============================================================
// DỮ LIỆU VÀ LƯU TRỮ - PHIÊN BẢN ĐẦY ĐỦ
// ============================================================

// let=tạo biến có thể thay đổi | allProducts=tên biến chứa tất cả sản phẩm | [=mở mảng
let allProducts = [
  {id:1,name:'IPhone 17 Promax',icon:'https://i.pinimg.com/736x/19/28/7c/19287c8799f8c0ce38103cfe7a240bea.jpg',price:8990000,ori:12990000,disc:30,status:'active',sellerOwned:false},
  {id:2,name:'Tai nghe Baseus Wm2',icon:'https://i.pinimg.com/736x/32/53/ee/3253eee1d4d2f9079076d005fce8631a.jpg',price:5490000,ori:9990000,disc:45,status:'active',sellerOwned:false},
  {id:3,name:'Laptop ThinkPad X1 Carbon Gen 15',icon:'https://i.pinimg.com/736x/10/41/61/1041617893c350c59c14bca6639f102e.jpg',price:12490000,ori:16590000,disc:25,status:'active',sellerOwned:false},
  {id:4,name:'Apple Watch Series 10',icon:'https://i.pinimg.com/736x/32/e1/60/32e16036e4c88b0079199a697b464bdc.jpg',price:9290000,ori:11590000,disc:20,status:'active',sellerOwned:false},
  {id:5,name:'Máy ảnh Canon V12',icon:'https://i.pinimg.com/736x/0c/30/ab/0c30ab1f0e78f71a0e66be03fcc79c57.jpg',price:14990000,ori:22990000,disc:35,status:'active',sellerOwned:false},
  {id:6,name:'Giày Nike AF1',icon:"https://i.pinimg.com/736x/63/e9/da/63e9da7962190e04440a5c8ba2e65aa0.jpg",price:2450000,ori:3200000,disc:23,status:'active',sellerOwned:false},
  {id:7,name:'Hộp Gói quà',icon:'https://i.pinimg.com/736x/88/68/c1/8868c1254d97a25cc596f634f7f7ebaf.jpg',price:389000,ori:650000,disc:40,status:'active',sellerOwned:false},
  {id:8,name:'Nồi Chiên Không Dầu AceCook',icon:'https://i.pinimg.com/736x/06/dd/b6/06ddb6e51ef064bfb5842a099e2d84aa.jpg',price:1290000,ori:2190000,disc:41,status:'active',sellerOwned:false},
  {id:9,name:'Vitamin C Pharmacy',icon:'https://i.pinimg.com/736x/d9/de/e1/d9dee1dff4bc97cc67b4f0d483173980.jpg',price:285000,ori:420000,disc:32,status:'active',sellerOwned:false},
  {id:10,name:'Bàn Chải Điện Colgate',icon:'https://i.pinimg.com/736x/a5/d6/d5/a5d6d548a5f03ca7a28f7dec3db977b0.jpg',price:590000,ori:890000,disc:34,status:'active',sellerOwned:false},
  {id:11,name:'Máy Tăm Nước Panasonic',icon:'https://i.pinimg.com/736x/7f/11/b5/7f11b58760bc2f928e1c494bdcbebb9c.jpg',price:1250000,ori:1800000,disc:31,status:'active',sellerOwned:false},
  {id:12,name:'Áo Bóng Đá Manchester United',icon:'https://i.pinimg.com/736x/e3/d2/26/e3d226a2bd6dc59cec014349cdddbc2e.jpg',price:850000,ori:1200000,disc:29,status:'active',sellerOwned:true},
  {id:13,name:'Vợt Cầu Lông Yonex 1000zz',icon:'https://i.pinimg.com/736x/30/69/a6/3069a67a901069a6b849bfff9f656178.jpg',price:9900000,ori:11500000,disc:14,status:'active',sellerOwned:false},
  {id:14,name:'Cặp sách Degrey',icon:'https://i.pinimg.com/736x/8b/98/5a/8b985a52779e7e0565b6eb24e1b96f76.jpg',price:650000,ori:950000,disc:32,status:'active',sellerOwned:false},
  {id:15,name:'Lego Ninjago',icon:'https://i.pinimg.com/736x/42/df/1b/42df1bab743a5e8e0e530feb7d920288.jpg',price:3200000,ori:4500000,disc:29,status:'active',sellerOwned:true},
  {id:16,name:'Áo Choàng Tàng Hình Của Doraemon',icon:'https://i.pinimg.com/736x/21/0c/cc/210cccb91cd4e5f770b66177f5492dba.jpg',price:1100000,ori:1550000,disc:29,status:'active',sellerOwned:false},
  {id:17,name:'Đồng Hồ Ngưng Đọng Thời Gian',icon:'https://i.pinimg.com/736x/92/44/87/9244875ae0a2fc831f90ce3e8e112e36.jpg',price:450000,ori:720000,disc:38,status:'active',sellerOwned:false},
  {id:18,name:'Đồng hồ Ben 10 Alien Ultimate',icon:'https://i.pinimg.com/736x/8e/fd/14/8efd146b3c054c830daccbb2f3cc7c9d.jpg',price:2800000,ori:3600000,disc:22,status:'active',sellerOwned:false},
  {id:19,name:'Sách Hoàng Tử Bé',icon:'https://i.pinimg.com/736x/17/51/ae/1751ae921f523867b85b1e732dcd949e.jpg',price:3500000,ori:4200000,disc:17,status:'active',sellerOwned:true},
  {id:20,name:'Chuột Không Dây Logitech MX Master',icon:'https://i.pinimg.com/736x/f5/2a/03/f52a03fffef89546778908c26d8e96cf.jpg',price:1950000,ori:2500000,disc:22,status:'active',sellerOwned:false},
  {id:21,name:'Tivi Coocaa 50 inches',icon:'https://i.pinimg.com/736x/54/5d/e2/545de284367bf4513b6ce456f0341db1.jpg',price:1650000,ori:2100000,disc:21,status:'active',sellerOwned:false},
  {id:22,name:'Áo Giữ Nhiệt Faraha',icon:'https://i.pinimg.com/736x/90/72/f8/9072f8dbae0edc6335d8afcb031c9755.jpg',price:6800000,ori:8500000,disc:20,status:'active',sellerOwned:false},
  {id:23,name:'Đồng Hồ Thông Minh Apple Watch SE',icon:'https://i.pinimg.com/736x/5c/2a/91/5c2a91eb9dd6cf8bcbf800bba4a9ef1a.jpg',price:5400000,ori:7000000,disc:23,status:'active',sellerOwned:true},
  {id:24,name:'PS5',icon:'https://i.pinimg.com/736x/30/35/7f/30357f6208f2ce95bfebf0259083b29d.jpg',price:4200000,ori:5800000,disc:28,status:'active',sellerOwned:false},
  {id:25,name:'G-IDLE Tomboy Album',icon:'https://i.pinimg.com/736x/85/5f/73/855f737aafe4a9fcf9dfe9ab766e5a0f.jpg',price:8900000,ori:12000000,disc:26,status:'active',sellerOwned:false},
  {id:26,name:'Sen Đá',icon:'https://i.pinimg.com/736x/e1/e3/81/e1e381302c2bb2dbf80f3e148572dd12.jpg',price:1350000,ori:1900000,disc:29,status:'active',sellerOwned:false},
  {id:27,name:'Kiếm Kim Cương Minecraft',icon:'https://i.pinimg.com/736x/43/7c/11/437c11f6cd55d6366a9c06f1f42d13c3.jpg',price:550000,ori:800000,disc:31,status:'active',sellerOwned:false},
  {id:28,name:'Găng tay Adidas Predator',icon:'https://i.pinimg.com/736x/02/85/01/02850105ae45b3438cbdedadc729c975.jpg',price:390000,ori:600000,disc:35,status:'active',sellerOwned:true},
  {id:29,name:'Sạc Dự Phòng Samsung 20000mAh',icon:'https://i.pinimg.com/736x/a8/69/06/a869063887ccf1d4a7bf298b10a1040c.jpg',price:850000,ori:1100000,disc:23,status:'active',sellerOwned:false},
  {id:30,name:'SkateBoard Yoric Verse2',icon:'https://i.pinimg.com/736x/42/77/10/427710ab16bc59b81d02b7cbd44c95fe.jpg',price:450000,ori:650000,disc:31,status:'active',sellerOwned:false}
];
// id=số định danh duy nhất | name=tên sản phẩm | icon=đường dẫn ảnh | price=giá bán sau giảm | ori=giá gốc (original) | disc=% giảm giá (discount) | status='active'=đang bán | sellerOwned=false=của hệ thống, true=của người bán

// let=tạo biến | allSellers=mảng chứa tất cả người bán | []=mảng rỗng ban đầu
let allSellers = [];
// let=tạo biến | allBuyers=mảng chứa tất cả khách hàng | []=mảng rỗng ban đầu
let allBuyers = [];
// let=tạo biến | allOrders=mảng chứa tất cả đơn hàng | []=mảng rỗng ban đầu
let allOrders = [];
// let=tạo biến | allVouchers=mảng chứa tất cả voucher | []=mảng rỗng ban đầu
let allVouchers = [];
// let=tạo biến | notifications=mảng chứa thông báo hệ thống | []=mảng rỗng ban đầu
let notifications = [];

// let=tạo biến | currentUser=người dùng đang đăng nhập | null=chưa đăng nhập
let currentUser = null;
// let=tạo biến | cart=giỏ hàng | []=mảng rỗng ban đầu
let cart = [];
// let=tạo biến | currentPage=trang đang hiển thị | 'home'=mặc định là trang chủ
let currentPage = 'home';
// let=tạo biến | sellerTab=tab đang chọn trong trang người bán | 'dashboard'=mặc định tab tổng quan
let sellerTab = 'dashboard';
// let=tạo biến | nextProductId=id tiếp theo khi thêm sản phẩm mới | 100=bắt đầu từ 100 tránh trùng với 30 sản phẩm mặc định
let nextProductId = 100;
// let=tạo biến | editingProductId=id sản phẩm đang sửa | null=không đang sửa cái nào
let editingProductId = null;
// let=tạo biến | appliedVoucher=voucher đang áp dụng | null=chưa dùng voucher
let appliedVoucher = null;

// ============================================================
// ĐỌC VÀ LƯU DỮ LIỆU
// ============================================================
// function=khai báo hàm | loadAllData=tên hàm, "tải tất cả dữ liệu" | ()=không có tham số | {=mở thân hàm
function loadAllData() {
    // const=tạo biến | savedProducts=tên biến | localStorage=bộ nhớ trình duyệt | .getItem=lấy dữ liệu | 'allProducts'=tên key cần lấy
    const savedProducts = localStorage.getItem('allProducts');
    // if=nếu | savedProducts=biến vừa lấy | nếu có dữ liệu (không phải null) thì mới gán
    if (savedProducts) allProducts = JSON.parse(savedProducts);
    // JSON=đối tượng xử lý JSON | .parse=chuyển chuỗi JSON thành mảng JS | || '[]'=nếu null thì dùng mảng rỗng tránh lỗi
    allSellers = JSON.parse(localStorage.getItem('allSellers') || '[]');
    allBuyers = JSON.parse(localStorage.getItem('allBuyers') || '[]');
    allOrders = JSON.parse(localStorage.getItem('allOrders') || '[]');
    allVouchers = JSON.parse(localStorage.getItem('allVouchers') || '[]');
    notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    // Math.max=lấy số lớn nhất | 100=tối thiểu là 100 | ...=spread operator trải mảng thành tham số riêng lẻ | allProducts.map(p=>p.id)=lấy mảng tất cả id | +1=id tiếp theo = lớn nhất + 1
    nextProductId = Math.max(100, ...allProducts.map(p => p.id)) + 1;
}

// function=khai báo hàm | saveAllData=tên hàm "lưu tất cả dữ liệu"
function saveAllData() {
    // localStorage.setItem=lưu vào bộ nhớ trình duyệt | 'allProducts'=tên key | JSON.stringify=chuyển mảng thành chuỗi JSON để lưu
    localStorage.setItem('allProducts', JSON.stringify(allProducts));
    localStorage.setItem('allSellers', JSON.stringify(allSellers));
    localStorage.setItem('allBuyers', JSON.stringify(allBuyers));
    localStorage.setItem('allOrders', JSON.stringify(allOrders));
    localStorage.setItem('allVouchers', JSON.stringify(allVouchers));
    localStorage.setItem('notifications', JSON.stringify(notifications));
}

// ============================================================
// TIỆN ÍCH
// ============================================================
// const=tạo biến không đổi | fmt=tên hàm viết tắt "format" | (n)=tham số đầu vào là số | =>= arrow function | n.toLocaleString('vi-VN')=định dạng số theo kiểu VN thêm dấu chấm | +'₫'=nối ký tự đồng tiền vào sau
const fmt = (n) => n.toLocaleString('vi-VN') + '₫';
// const=tạo biến | calcDisc=tên hàm "tính % giảm giá" | (price,ori)=2 tham số giá bán và giá gốc | ori>price=nếu giá gốc lớn hơn giá bán | ?=toán tử 3 ngôi nếu đúng | Math.round=làm tròn số nguyên | (1-price/ori)*100=công thức tính % giảm | :0=nếu sai thì trả về 0
const calcDisc = (price, ori) => ori > price ? Math.round((1 - price / ori) * 100) : 0;

// ============================================================
// THÔNG BÁO NHỎ (TOAST)
// ============================================================
// function=khai báo hàm | showToast=tên hàm "hiện thông báo" | type=loại (success/error/info) | msg=nội dung thông báo
function showToast(type, msg) {
    // const=tạo biến | toast=thẻ div thông báo | document=trang HTML | getElementById=tìm theo id | 'toast'=id của thẻ
    const toast = document.getElementById('toast');
    // const=tạo biến | msgEl=thẻ chứa chữ thông báo
    const msgEl = document.getElementById('toast-msg');
    // msgEl.textContent=nội dung chữ của thẻ | =msg=gán nội dung thông báo vào
    msgEl.textContent = msg;
    // toast.className=đặt lại toàn bộ class | 'toast '+type=ví dụ 'toast success' hoặc 'toast error' → CSS tô màu xanh/đỏ
    toast.className = 'toast ' + type;
    // toast.classList=danh sách class | .add('show')=thêm class 'show' → CSS hiện thông báo lên
    toast.classList.add('show');
    // setTimeout=chạy sau một khoảng thời gian | ()=>toast.classList.remove('show')=xóa class show để ẩn | 2000=2000 millisecond = 2 giây
    setTimeout(() => toast.classList.remove('show'), 2000);
}

// ============================================================
// CỬA SỔ POP-UP (MODAL)
// ============================================================
// function=khai báo hàm | openModal=tên hàm "mở modal" | id=tham số là id của modal cần mở
function openModal(id) { 
    // document.getElementById(id)=tìm thẻ theo id | .classList=danh sách class | .add('show')=thêm class 'show' → CSS đổi display:none thành display:flex
    document.getElementById(id).classList.add('show');
}
// function=khai báo hàm | closeModal=tên hàm "đóng modal" | id=tham số là id của modal cần đóng
function closeModal(id) { 
    // .remove('show')=xóa class 'show' → modal ẩn đi
    document.getElementById(id).classList.remove('show');  
}
// function=khai báo hàm | switchModal=tên hàm "chuyển giữa 2 modal" | a=modal cần đóng | b=modal cần mở
function switchModal(a, b) { 
    // closeModal(a)=đóng modal a trước
    closeModal(a); 
    // setTimeout=chạy sau | ()=>openModal(b)=mở modal b | 100=100ms sau để tạo hiệu ứng chuyển mượt
    setTimeout(() => openModal(b), 100); 
}

// ============================================================
// XÁC THỰC NGƯỜI DÙNG (AUTH)
// ============================================================
// function=khai báo hàm | doLogin=tên hàm "thực hiện đăng nhập"
function doLogin() {
    // const=tạo biến | name=tên người dùng | document.getElementById("lgName")=tìm ô input tên | .value=lấy nội dung | .trim()=xóa khoảng trắng đầu cuối
    const name = document.getElementById("lgName").value.trim();
    // tương tự lấy email từ ô input id="lgEmail"
    const email = document.getElementById('lgEmail').value.trim();
    // lấy mật khẩu, không trim vì mật khẩu có thể có khoảng trắng hợp lệ
    const pass = document.getElementById('lgPass').value;
    // const=tạo biến | errEl=thẻ hiển thị lỗi | getElementById('loginErr')=tìm thẻ thông báo lỗi
    const errEl = document.getElementById('loginErr');

    // Kiểm tra không được để trống
    // if=nếu | !name=name rỗng | ||=hoặc | !email=email rỗng | !pass=pass rỗng → bất kỳ cái nào rỗng đều vào if
    if (!name || !email || !pass) {
        // errEl.textContent=đặt nội dung chữ thông báo lỗi
        errEl.textContent = 'Vui lòng điền đầy đủ thông tin.';
        // .classList.add('show')=hiện thông báo lỗi lên
        errEl.classList.add('show');
        // return=thoát hàm ngay, không chạy tiếp
        return;
    }

    // Kiểm tra định dạng email
    // const=tạo biến | emailRegex=biểu thức chính quy kiểm tra email | /^[^\s@]+@[^\s@]+\.[^\s@]+$/=regex: ^=bắt đầu, [^\s@]+=1+ ký tự không phải khoảng trắng/@, @=phải có @, \.=dấu chấm, $=kết thúc
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // if=nếu | !=phủ định | emailRegex.test(email)=kiểm tra email có khớp regex không → !test=không khớp thì báo lỗi
    if (!emailRegex.test(email)) {
        errEl.textContent = 'Email không đúng định dạng (ví dụ: abc@gmail.com).';
        errEl.classList.add('show');
        return;
    }

    // Kiểm tra tài khoản có bị xóa không
    // JSON.parse=chuyển chuỗi thành mảng | localStorage.getItem('deletedBuyers')=lấy danh sách tài khoản đã xóa | ||'[]'=nếu null thì dùng mảng rỗng
    const deletedBuyers = JSON.parse(localStorage.getItem('deletedBuyers') || '[]');
    // .some(b=>b.email===email)=kiểm tra có tài khoản nào trong deletedBuyers có email trùng không
    if (deletedBuyers.some(b => b.email === email)) {
        errEl.textContent = 'Tài khoản này đã bị vô hiệu hóa. Vui lòng liên hệ hỗ trợ.';
        errEl.classList.add('show');
        return;
    }

    // Kiểm tra mật khẩu nếu tài khoản đã tồn tại
    // allBuyers.find=tìm phần tử đầu tiên thỏa mãn | b=>b.email===email=tìm khách có email khớp
    const existingBuyer = allBuyers.find(b => b.email === email);
    // existingBuyer=tìm thấy tài khoản | &&=VÀ | existingBuyer.password=tài khoản có lưu mật khẩu | existingBuyer.password!==pass=mật khẩu không khớp
    if (existingBuyer && existingBuyer.password && existingBuyer.password !== pass) {
        errEl.textContent = 'Mật khẩu không đúng.';
        errEl.classList.add('show');
        return;
    }

    // .remove('show')=xóa thông báo lỗi nếu mọi thứ hợp lệ
    errEl.classList.remove('show');

    // Lưu buyer vào danh sách nếu chưa có
    // if(!existingBuyer)=nếu email chưa có trong hệ thống thì tạo tài khoản mới
    if (!existingBuyer) {
        // allBuyers.push=thêm object mới vào cuối mảng
        allBuyers.push({
            // Date.now()=số millisecond từ 1970 đến giờ, dùng làm id duy nhất
            id: Date.now(),
            name: name,
            email: email,
            password: pass,
            // new Date().toISOString()=chuỗi ngày giờ chuẩn | .split('T')[0]=cắt lấy phần ngày "2026-04-28"
            registerDate: new Date().toISOString().split('T')[0]
        });
        // lưu tất cả dữ liệu vào localStorage
        saveAllData();
    }
    // gọi hàm đăng nhập thành công, truyền object thông tin user
    loginSuccess({ name: name, email: email, role: "buyer" });
    // đóng modal đăng nhập
    closeModal('loginOverlay');
}

// function=khai báo hàm | doBuyerRegister=tên hàm "thực hiện đăng ký khách hàng"
function doBuyerRegister() {
    // lấy dữ liệu từ form đăng ký, .trim()=xóa khoảng trắng
    const name = document.getElementById('rgName').value.trim();
    const email = document.getElementById('rgEmail').value.trim();
    const pass = document.getElementById('rgPass').value;
    // lấy thẻ hiển thị lỗi đăng ký
    const errEl = document.getElementById('regErr');

    // Kiểm tra không được để trống
    if (!name || !email || !pass) {
        errEl.textContent = 'Vui lòng điền đầy đủ thông tin.';
        errEl.classList.add('show');
        return;
    }

    // Kiểm tra định dạng email bằng regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errEl.textContent = 'Email không đúng định dạng (ví dụ: abc@gmail.com).';
        errEl.classList.add('show');
        return;
    }

    // Kiểm tra mật khẩu tối thiểu 8 ký tự
    // pass.length=độ dài chuỗi mật khẩu | <8=nhỏ hơn 8 ký tự thì báo lỗi
    if (pass.length < 8) {
        errEl.textContent = 'Mật khẩu phải có ít nhất 8 ký tự.';
        errEl.classList.add('show');
        return;
    }

    // Kiểm tra email đã tồn tại chưa
    // allBuyers.some=kiểm tra có phần tử nào thỏa mãn không | b=>b.email===email=tìm email trùng
    if (allBuyers.some(b => b.email === email)) {
        errEl.textContent = 'Email này đã được đăng ký.';
        errEl.classList.add('show');
        return;
    }

    // xóa thông báo lỗi nếu hợp lệ
    errEl.classList.remove('show');
    // thêm tài khoản mới vào mảng allBuyers
    allBuyers.push({
        id: Date.now(),
        name: name,
        email: email,
        password: pass,
        registerDate: new Date().toISOString().split('T')[0]
    });
    // lưu vào localStorage
    saveAllData();
    // hiện thông báo đăng ký thành công
    document.getElementById('regOk').classList.add('show');
    // setTimeout=sau 1000ms (1 giây) | loginSuccess=tự đăng nhập luôn | closeModal=đóng modal đăng ký
    setTimeout(() => {
        loginSuccess({ name: name, email: email, role: 'buyer' });
        closeModal('registerOverlay');
    }, 1000);
}

// function=khai báo hàm | doSellerLogin=tên hàm "đăng nhập người bán"
function doSellerLogin() {
    // lấy email và mật khẩu từ form đăng nhập người bán
    const email = document.getElementById('slEmail').value.trim();
    const pass = document.getElementById('slPass').value;
    // nếu thiếu email hoặc mật khẩu thì hiện lỗi
    if (!email || !pass) {
        document.getElementById('sellerLoginErr').classList.add('show');
        return;
    }
    // Reload sellers mới nhất từ localStorage trước khi kiểm tra (admin có thể vừa thêm seller)
    allSellers = JSON.parse(localStorage.getItem('allSellers') || '[]');
    // .find=tìm người bán có email VÀ mật khẩu khớp | &&=VÀ, cả 2 điều kiện phải đúng
    const seller = allSellers.find(s => s.email === email && s.password === pass);
    // if(!seller)=nếu không tìm thấy thì báo lỗi
    if (!seller) {
        document.getElementById('sellerLoginErr').classList.add('show');
        return;
    }
    // xóa thông báo lỗi
    document.getElementById('sellerLoginErr').classList.remove('show');
    // đăng nhập với role='seller', lưu thêm sellerId để phân biệt shop
    loginSuccess({ name: seller.shopName, email: email, role: 'seller', sellerId: seller.id });
    // đóng modal đăng nhập người bán
    closeModal('sellerLoginOverlay');
    // chuyển sang trang seller dashboard
    showPage('seller');
}

// function=khai báo hàm | doSellerRegister=tên hàm "đăng ký người bán"
function doSellerRegister() {
    // lấy dữ liệu từ form đăng ký người bán
    const shopName = document.getElementById('srShop').value.trim();
    const name = document.getElementById('srName').value.trim();
    const email = document.getElementById('srEmail').value.trim();
    const pass = document.getElementById('srPass').value;
    // pass2=mật khẩu xác nhận lần 2
    const pass2 = document.getElementById('srPass2').value;
    // kiểm tra các trường bắt buộc không được rỗng
    if (!shopName || !name || !email || !pass) {
        document.getElementById('sellerRegErr').textContent = 'Vui lòng điền đầy đủ thông tin.';
        document.getElementById('sellerRegErr').classList.add('show');
        return;
    }
    // kiểm tra định dạng email hợp lệ
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('sellerRegErr').textContent = 'Email không đúng định dạng (ví dụ: abc@gmail.com).';
        document.getElementById('sellerRegErr').classList.add('show');
        return;
    }
    // kiểm tra mật khẩu tối thiểu 8 ký tự
    if (pass.length < 8) {
        document.getElementById('sellerRegErr').textContent = 'Mật khẩu phải có ít nhất 8 ký tự.';
        document.getElementById('sellerRegErr').classList.add('show');
        return;
    }
    // pass!==pass2=nếu 2 mật khẩu không bằng nhau thì báo lỗi
    if (pass !== pass2) {
        document.getElementById('sellerRegErr').textContent = 'Mật khẩu xác nhận không khớp.';
        document.getElementById('sellerRegErr').classList.add('show');
        return;
    }
    // kiểm tra email người bán đã tồn tại chưa
    if (allSellers.some(s => s.email === email)) {
        document.getElementById('sellerRegErr').textContent = 'Email này đã được đăng ký.';
        document.getElementById('sellerRegErr').classList.add('show');
        return;
    }
    // tạo id duy nhất bằng timestamp
    const sellerId = Date.now();
    // thêm người bán mới vào mảng
    allSellers.push({
        id: sellerId,
        shopName: shopName,
        name: name,
        email: email,
        password: pass,
        registerDate: new Date().toISOString().split('T')[0],
        // status='active'=tài khoản đang hoạt động
        status: 'active'
    });
    saveAllData();
    // hiện thông báo đăng ký thành công
    document.getElementById('sellerRegOk').classList.add('show');
    // sau 1 giây tự đăng nhập và chuyển sang trang seller
    setTimeout(() => {
        loginSuccess({ name: shopName, email: email, role: 'seller', sellerId: sellerId });
        closeModal('sellerRegOverlay');
        showPage('seller');
    }, 1000);
}

// function=khai báo hàm | loginSuccess=tên hàm "đăng nhập thành công" | user=object thông tin người dùng
function loginSuccess(user) {
    // currentUser=biến toàn cục lưu người đang đăng nhập | =user=gán thông tin vào
    currentUser = user;
    // gọi hàm cập nhật giao diện header theo trạng thái đăng nhập
    updateAuthUI();
}

// function=khai báo hàm | doLogout=tên hàm "thực hiện đăng xuất"
function doLogout() {
    // xóa thông tin người dùng
    currentUser = null;
    // xóa giỏ hàng
    cart = [];
    // xóa voucher đang áp dụng
    appliedVoucher = null;
    // cập nhật giao diện header
    updateAuthUI();
    // cập nhật số đỏ trên icon giỏ hàng về 0
    updateCartBadge();
    // querySelectorAll=tìm tất cả phần tử | '.user-dropdown'=class dropdown | .forEach=duyệt qua từng cái | .remove('show')=đóng dropdown
    document.querySelectorAll('.user-dropdown').forEach(d => d.classList.remove('show'));
    // về trang chủ
    showPage('home');
}

// function=khai báo hàm | updateAuthUI=tên hàm "cập nhật giao diện xác thực"
function updateAuthUI() {
    // lấy 2 vùng hiển thị thông tin đăng nhập trên header
    const topBar = document.getElementById('topBarAuth');
    const navArea = document.getElementById('navAuthArea');
    // if(currentUser)=nếu đã đăng nhập
    if (currentUser) {
        // .charAt(0)=lấy ký tự đầu tiên của tên | .toUpperCase()=chuyển thành chữ hoa → hiển thị avatar
        const initials = currentUser.name.charAt(0).toUpperCase();
        // isSeller=biến boolean | currentUser.role==='seller'=kiểm tra có phải người bán không
        const isSeller = currentUser.role === 'seller';
        // navArea.innerHTML=gán HTML vào vùng nav | template literal tạo avatar và dropdown menu
        navArea.innerHTML = `
            <div class="user-wrap">
                <div class="user-avatar ${isSeller ? 'seller-av' : ''}" onclick="toggleDropdown()">${initials}</div>
                <div class="user-dropdown" id="userDropdown">
                    <div class="user-dropdown-header">
                        <div class="ud-name">${currentUser.name}</div>
                        <div class="ud-email">${currentUser.email}</div>
                        <span class="ud-role ${isSeller ? 'role-seller' : 'role-buyer'}">${isSeller ? 'Người bán' : 'Khách hàng'}</span>
                    </div>
                    ${isSeller ? `<a class="seller-menu-item" onclick="showPage('seller');closeDropdown()">Quản lý gian hàng</a>` : ''}
                    <a onclick="showPage('orders');closeDropdown()">Đơn hàng của tôi</a>
                    <a class="logout-item" onclick="doLogout()">Đăng xuất</a>
                </div>
            </div>`;
    } else {
        // chưa đăng nhập → hiện nút Đăng Nhập / Đăng Ký
        topBar.innerHTML = `<a onclick="openModal('loginOverlay')">Đăng Nhập</a><a onclick="openModal('registerOverlay')">Đăng Ký</a>`;
        navArea.innerHTML = '';
    }
}

// function=khai báo hàm | toggleDropdown=tên hàm "bật/tắt dropdown"
function toggleDropdown() {
    // tìm dropdown | if(dd)=nếu tìm thấy | .toggle('show')=có thì xóa, không có thì thêm class 'show'
    const dd = document.getElementById('userDropdown');
    if (dd) dd.classList.toggle('show');
}
// function=khai báo hàm | closeDropdown=tên hàm "đóng dropdown"
function closeDropdown() {
    // tìm tất cả dropdown và đóng hết
    document.querySelectorAll('.user-dropdown').forEach(d => d.classList.remove('show'));
}
// document.addEventListener=lắng nghe sự kiện trên toàn trang | 'click'=sự kiện click chuột | e=đối tượng sự kiện
document.addEventListener('click', e => {
    // e.target=phần tử được click | .closest('.user-wrap')=tìm phần tử cha gần nhất có class user-wrap | nếu click ra ngoài user-wrap thì đóng dropdown
    if (!e.target.closest('.user-wrap')) closeDropdown();
});

// ============================================================
// HỖ TRỢ KHÁCH HÀNG
// ============================================================
// function=khai báo hàm | openSupportModal=tên hàm "mở modal hỗ trợ"
function openSupportModal() {
    // load danh sách ticket trước để hiện lịch sử yêu cầu
    loadSupportTickets();
    // mở modal hỗ trợ
    openModal('supportOverlay');
}

// function=khai báo hàm | loadSupportTickets=tên hàm "tải danh sách ticket hỗ trợ"
function loadSupportTickets() {
    // đọc danh sách ticket từ localStorage
    const tickets = JSON.parse(localStorage.getItem('supportTickets') || '[]');
    // lấy thẻ hiển thị danh sách ticket
    const listEl = document.getElementById('supportTicketList');
    // if(!listEl)=nếu không tìm thấy thẻ (modal chưa mở) thì thoát tránh lỗi
    if (!listEl) return;

    // currentUser?...:[]=toán tử 3 ngôi: nếu đã đăng nhập thì lọc ticket của mình, chưa đăng nhập thì mảng rỗng
    // .filter(t=>t.userEmail===currentUser.email)=chỉ lấy ticket của người đang đăng nhập
    const myTickets = currentUser
        ? tickets.filter(t => t.userEmail === currentUser.email)
        : [];

    // nếu không có ticket nào thì xóa nội dung và thoát
    if (myTickets.length === 0) {
        listEl.innerHTML = '';
        return;
    }

    // tạo HTML hiển thị danh sách ticket và phản hồi từ admin
    listEl.innerHTML = `
        <div style="margin-bottom:16px">
            <h4 style="font-size:13px;font-weight:700;color:#333;margin-bottom:10px">Yêu cầu của bạn</h4>
            ${myTickets.map(t => `
                <div style="border:1px solid #eee;border-radius:8px;padding:12px;margin-bottom:8px;background:${t.reply ? '#f0fff4' : '#fafafa'}">
                    <div style="display:flex;justify-content:space-between;margin-bottom:6px">
                        <span style="font-size:12px;font-weight:600;color:#333">${t.topic}</span>
                        <span style="font-size:11px;color:#999">${new Date(t.date).toLocaleDateString('vi-VN')}</span>
                    </div>
                    <div style="font-size:12px;color:#555;margin-bottom:6px">${t.message}</div>
                    ${t.reply ? `
                        <div style="background:#e8f5e9;border-radius:6px;padding:8px;margin-top:6px">
                            <div style="font-size:11px;font-weight:700;color:#2e7d32;margin-bottom:3px">Phản hồi từ Admin:</div>
                            <div style="font-size:12px;color:#333">${t.reply}</div>
                        </div>
                    ` : `<span style="font-size:11px;color:#ff9800;font-weight:600">Đang chờ phản hồi...</span>`}
                </div>
            `).join('')}
        </div>
        <hr style="margin-bottom:16px;border:none;border-top:1px solid #eee">
        <h4 style="font-size:13px;font-weight:700;color:#333;margin-bottom:10px">Gửi yêu cầu mới</h4>
    `;
}

// function=khai báo hàm | submitSupport=tên hàm "gửi yêu cầu hỗ trợ"
function submitSupport() {
    // nếu chưa đăng nhập thì đóng modal hỗ trợ và mở modal đăng nhập
    if (!currentUser) {
        closeModal('supportOverlay');
        openModal('loginOverlay');
        return;
    }

    // lấy giá trị của select chủ đề
    const topic = document.getElementById('supportTopic').value;
    // .options=mảng các option | .selectedIndex=vị trí option đang chọn | .text=chữ hiển thị của option đó
    const topicText = document.getElementById('supportTopic').options[document.getElementById('supportTopic').selectedIndex].text;
    // lấy nội dung yêu cầu
    const msg = document.getElementById('supportMsg').value.trim();

    // nếu nội dung rỗng thì báo lỗi
    if (!msg) return showToast('error', 'Vui lòng nhập nội dung yêu cầu');

    // đọc danh sách ticket hiện có
    const tickets = JSON.parse(localStorage.getItem('supportTickets') || '[]');
    // .unshift=thêm vào đầu mảng (ticket mới nhất hiện trước)
    tickets.unshift({
        // 'TK-'+String(Date.now()).slice(-6)=tạo mã ticket: TK- + 6 số cuối timestamp
        id: 'TK-' + String(Date.now()).slice(-6),
        userEmail: currentUser.email,
        userName: currentUser.name,
        topic: topicText,
        message: msg,
        // reply:null=chưa có phản hồi từ admin
        reply: null,
        // new Date().toISOString()=ngày giờ hiện tại dạng chuỗi chuẩn
        date: new Date().toISOString()
    });
    // lưu danh sách ticket vào localStorage
    localStorage.setItem('supportTickets', JSON.stringify(tickets));

    // xóa trắng ô nhập nội dung
    document.getElementById('supportMsg').value = '';
    showToast('success', 'Đã gửi yêu cầu hỗ trợ thành công!');
    // tải lại danh sách ticket để hiện ticket vừa gửi
    loadSupportTickets();
}

// ============================================================
// TÌM KIẾM SẢN PHẨM
// ============================================================
// function=khai báo hàm | doSearch=tên hàm "thực hiện tìm kiếm"
function doSearch() {
    // lấy từ khóa từ ô search | .toLowerCase()=chuyển thành chữ thường để tìm không phân biệt hoa thường
    const keyword = document.getElementById('searchInput').value.trim().toLowerCase();
    // nếu ô trống thì hiện lại tất cả sản phẩm
    if (!keyword) {
        refreshHomeProducts();
        showPage('home');
        return;
    }

    // .filter=lọc mảng | p.status==='active'=chỉ lấy sản phẩm đang bán | &&=VÀ | p.name.toLowerCase().includes(keyword)=tên sản phẩm có chứa từ khóa không
    const results = allProducts.filter(p =>
        p.status === 'active' &&
        p.name.toLowerCase().includes(keyword)
    );

    // chuyển về trang chủ để hiện kết quả
    showPage('home');

    // lấy vùng hiển thị sản phẩm
    const container = document.getElementById('objectProducts');
    // nếu không có kết quả thì hiện thông báo
    if (results.length === 0) {
        // grid-column:1/-1=chiếm toàn bộ chiều rộng grid
        container.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:40px;color:#999">
                <div style="font-size:40px;margin-bottom:12px">Không tìm thấy</div>
                <p>Không có sản phẩm nào khớp với "<strong>${keyword}</strong>"</p>
                <button onclick="clearSearch()" style="margin-top:14px;padding:8px 20px;background:#f57224;color:white;border:none;border-radius:6px;cursor:pointer">Xem tất cả sản phẩm</button>
            </div>`;
    } else {
        // results.map=chuyển mỗi sản phẩm thành HTML card | .join('')=nối lại thành chuỗi
        container.innerHTML = results.map(p => makeProductCard(p)).join('');
    }

    // document.querySelector=tìm phần tử đầu tiên khớp selector | '.lz-flash-header h3'=thẻ h3 trong flash header
    const flashHeader = document.querySelector('.lz-flash-header h3');
    // nếu tìm thấy thì đổi tiêu đề thành thông tin kết quả tìm kiếm
    if (flashHeader) flashHeader.textContent = `Kết quả tìm kiếm: "${keyword}" (${results.length} sản phẩm)`;
}

// function=khai báo hàm | clearSearch=tên hàm "xóa tìm kiếm"
function clearSearch() {
    // xóa trắng ô search
    document.getElementById('searchInput').value = '';
    // hiện lại tất cả sản phẩm
    refreshHomeProducts();
    // đổi tiêu đề về FLASH SALE
    const flashHeader = document.querySelector('.lz-flash-header h3');
    if (flashHeader) flashHeader.textContent = 'FLASH SALE';
}

// ============================================================
// CHUYỂN TRANG (SPA - Single Page Application)
// ============================================================
// function=khai báo hàm | showPage=tên hàm "hiện trang" | name=tên trang cần hiện
function showPage(name) {
    // querySelectorAll('.page')=tìm tất cả thẻ có class 'page' | .forEach=duyệt qua từng cái | .remove('active')=ẩn tất cả trang
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    // getElementById('page-'+name)=tìm trang theo id | .add('active')=hiện trang được chọn
    document.getElementById('page-' + name).classList.add('active');
    // lưu trang hiện tại vào biến
    currentPage = name;
    // nếu chuyển sang trang giỏ hàng thì vẽ lại giỏ hàng
    if (name === 'cart') renderCart();
    // nếu chuyển sang trang đơn hàng thì vẽ lại đơn hàng
    if (name === 'orders') renderOrders();
    // nếu chuyển sang trang người bán thì vẽ lại dashboard
    if (name === 'seller') renderSeller();
}

// ============================================================
// HIỂN THỊ SẢN PHẨM
// ============================================================
// function=khai báo hàm | makeProductCard=tên hàm "tạo thẻ sản phẩm" | p=object sản phẩm truyền vào
function makeProductCard(p) {
    // return=trả về chuỗi HTML | template literal dùng backtick để chèn biến
    return `<div class="lz-prod-card">
        <div class="lz-prod-img"><img src="${p.icon}" style="max-height:100%;max-width:100%"></div>
        <div class="lz-prod-info">
            <div class="lz-prod-name">${p.name}</div>
            <div style="display:flex;align-items:center;gap:4px">
                <span class="lz-prod-price">${fmt(p.price)}</span>
                <span class="lz-prod-disc">-${p.disc}%</span>
            </div>
            <div class="lz-prod-ori">${fmt(p.ori)}</div>
        </div>
        <button class="add-cart-btn" id="cart-btn-${p.id}" onclick="addToCart(${p.id})">+ Thêm vào giỏ</button>
    </div>`;
    // id="cart-btn-${p.id}"=mỗi nút có id riêng để sau đổi chữ "Đã thêm" | onclick="addToCart(${p.id})"=khi click gọi hàm thêm vào giỏ với id sản phẩm
}

// function=khai báo hàm | initProducts=tên hàm "khởi tạo sản phẩm" - chạy lần đầu khi trang load
function initProducts() {
    // .filter(p=>p.status==="active")=lọc chỉ lấy sản phẩm đang bán
    let actived = allProducts.filter(p => p.status === "active");
    // .map=chuyển mỗi sản phẩm thành HTML | .join('')=nối lại | innerHTML=nhét vào trang
    document.getElementById('objectProducts').innerHTML = actived.map(p => makeProductCard(p)).join('');
}

// function=khai báo hàm | refreshHomeProducts=tên hàm "làm mới sản phẩm trang chủ" - gọi khi có thay đổi
function refreshHomeProducts() {
    // fp=biến lưu thẻ chứa sản phẩm
    const fp = document.getElementById('objectProducts');
    let actived = allProducts.filter(p => p.status === "active");
    // fp.innerHTML=gán HTML mới vào thẻ, xóa nội dung cũ
    fp.innerHTML = actived.map(p => makeProductCard(p)).join('');
}

// ============================================================
// GIỎ HÀNG VÀ VOUCHER
// ============================================================
// function=khai báo hàm | addToCart=tên hàm "thêm vào giỏ" | pid=product id, id sản phẩm cần thêm
function addToCart(pid) {
    // .find(p=>p.id===pid)=tìm sản phẩm có id khớp trong danh sách
    const prod = allProducts.find(p => p.id === pid);
    // ex=existing, kiểm tra sản phẩm đã có trong giỏ chưa
    const ex = cart.find(c => c.product.id === pid);
    // nếu đã có thì tăng số lượng lên 1
    if (ex) ex.qty++;
    // nếu chưa có thì thêm mới với qty=1, checked=true (mặc định được tích chọn)
    else cart.push({ product: prod, qty: 1, checked: true });
    // cập nhật số đỏ trên icon giỏ hàng
    updateCartBadge();
    // tìm nút "Thêm vào giỏ" của sản phẩm vừa thêm
    const btn = document.getElementById('cart-btn-' + pid);
    if (btn) {
        // đổi chữ nút thành "Đã thêm"
        btn.textContent = 'Đã thêm';
        // thêm class 'added' để CSS tô màu xanh
        btn.classList.add('added');
        // sau 2 giây đổi lại chữ và màu như cũ
        setTimeout(() => { btn.textContent = '+ Thêm vào giỏ'; btn.classList.remove('added'); }, 2000);
    }
    // nếu đang ở trang giỏ hàng thì vẽ lại ngay
    if (currentPage === 'cart') renderCart();
}

// function=khai báo hàm | updateCartBadge=tên hàm "cập nhật số đỏ giỏ hàng"
function updateCartBadge() {
    // .reduce=tính tổng | s=tổng đang tích lũy | c=phần tử hiện tại | s+c.qty=cộng dồn số lượng | 0=giá trị khởi đầu
    const total = cart.reduce((s, c) => s + c.qty, 0);
    // cập nhật số hiển thị trên badge giỏ hàng
    document.getElementById('cartBadge').textContent = total;
}

// function=khai báo hàm | removeFromCart=tên hàm "xóa khỏi giỏ" | pid=id sản phẩm cần xóa
function removeFromCart(pid) {
    // .filter=giữ lại những sản phẩm có id KHÁC pid → tức là xóa sản phẩm có id=pid
    cart = cart.filter(c => c.product.id !== pid);
    updateCartBadge();
    renderCart();
}
// function=khai báo hàm | changeQty=tên hàm "thay đổi số lượng" | pid=id sản phẩm | d=delta (+1 tăng hoặc -1 giảm)
function changeQty(pid, d) {
    // tìm sản phẩm trong giỏ
    const i = cart.find(c => c.product.id === pid);
    // nếu không tìm thấy thì thoát
    if (!i) return;
    // cộng delta vào số lượng
    i.qty += d;
    // nếu số lượng về 0 hoặc âm thì xóa khỏi giỏ
    if (i.qty <= 0) removeFromCart(pid);
    // ngược lại vẽ lại giỏ hàng
    else renderCart();
}
// function=khai báo hàm | toggleCheck=tên hàm "bật/tắt tích chọn" | pid=id sản phẩm
function toggleCheck(pid) {
    const i = cart.find(c => c.product.id === pid);
    // !i.checked=đảo trạng thái: true→false, false→true
    if (i) i.checked = !i.checked;
    renderCart();
}
// function=khai báo hàm | toggleAll=tên hàm "chọn/bỏ chọn tất cả" | v=true (chọn tất cả) hoặc false (bỏ chọn)
function toggleAll(v) {
    // .forEach=duyệt qua từng sản phẩm | c.checked=v=gán trạng thái
    cart.forEach(c => c.checked = v);
    renderCart();
}

// function=khai báo hàm | applyVoucher=tên hàm "áp dụng voucher"
function applyVoucher() {
    // Reload vouchers mới nhất từ localStorage vì admin có thể vừa tạo voucher mới
    allVouchers = JSON.parse(localStorage.getItem('allVouchers') || '[]');
    // lấy mã voucher | .toUpperCase()=chuyển thành CHỮ HOA để "sale20" và "SALE20" là một
    const code = document.getElementById('voucherInput').value.trim().toUpperCase();
    // nếu ô trống thì báo lỗi
    if (!code) {
        showToast('error', 'Vui lòng nhập mã voucher');
        return;
    }
    // tìm voucher có code khớp VÀ đang active (bật)
    const voucher = allVouchers.find(v => v.code === code && v.active);
    // nếu không tìm thấy thì báo lỗi
    if (!voucher) {
        showToast('error', 'Mã voucher không hợp lệ hoặc đã hết hạn');
        return;
    }
    // lưu voucher đang áp dụng vào biến toàn cục
    appliedVoucher = voucher;
    showToast('success', 'Áp dụng voucher ' + code + ' giảm ' + voucher.discount + '%');
    // vẽ lại giỏ hàng để hiện số tiền giảm
    renderCart();
}

// ============================================================
// VẼ GIỎ HÀNG
// ============================================================
// function=khai báo hàm | renderCart=tên hàm "vẽ giỏ hàng"
function renderCart() {
    // lấy vùng hiển thị nội dung giỏ hàng
    const box = document.getElementById('cartContent');
    // cart.length===0=nếu giỏ hàng trống
    if (cart.length === 0) {
        // hiện thông báo giỏ trống
        box.innerHTML = `
            <div style="max-width:1200px;margin:0 auto;padding:8px">
                <div class="cart-empty-box">
                    <p style="font-size:18px;color:#666">Giỏ hàng của bạn đang trống</p>
                    <button onclick="showPage('home')" style="margin-top:15px;padding:10px 20px;background:#f57224;color:white;border:none;border-radius:6px;cursor:pointer">Tiếp tục mua sắm</button>
                </div>
            </div>`;
        // thoát hàm, không chạy tiếp
        return;
    }

    // lọc những sản phẩm được tích chọn
    const checkedItems = cart.filter(c => c.checked);
    // .reduce=tính tổng | sum=tổng đang tích lũy | c.product.price*c.qty=giá × số lượng | 0=khởi đầu từ 0
    let subtotal = checkedItems.reduce((sum, c) => sum + c.product.price * c.qty, 0);
    // discount=tiền giảm giá, mặc định 0
    let discount = 0;
    // nếu có voucher đang áp dụng thì tính tiền giảm
    if (appliedVoucher) {
        // Math.round=làm tròn | subtotal*(discount/100)=tổng × phần trăm giảm
        discount = Math.round(subtotal * (appliedVoucher.discount / 100));
    }
    // tổng tiền hàng sau giảm giá (chưa tính phí ship)
    const total = subtotal - discount;

    // tạo HTML cho từng sản phẩm trong giỏ
    let itemsHTML = '';
    // .forEach=duyệt qua từng sản phẩm trong giỏ
    cart.forEach(c => {
        itemsHTML += `
            <div class="cart-item">
                <input type="checkbox" class="item-cb" ${c.checked ? 'checked' : ''} onchange="toggleCheck(${c.product.id})">
                <div class="cart-img"><img src="${c.product.icon}" style="max-height:100%;max-width:100%;border-radius:6px"></div>
                <div class="cart-info">
                    <div class="ci-name">${c.product.name}</div>
                    <div><span class="ci-price">${fmt(c.product.price)}</span></div>
                </div>
                <div class="qty-ctrl">
                    <button class="qty-btn" onclick="changeQty(${c.product.id}, -1)">−</button>
                    <input class="qty-val" type="text" value="${c.qty}" readonly>
                    <button class="qty-btn" onclick="changeQty(${c.product.id}, 1)">+</button>
                </div>
                <div class="ci-total">${fmt(c.product.price * c.qty)}</div>
                <button class="rm-btn" onclick="removeFromCart(${c.product.id})">×</button>
            </div>`;
    });

    // cart.every(c=>c.checked)=kiểm tra TẤT CẢ sản phẩm có được tích không → nếu có thì tích checkbox "chọn tất cả"
    box.innerHTML = `
        <div class="cart-wrap">
            <div>
                <div class="cart-items-box">
                    <div class="select-all-row">
                        <input type="checkbox" class="item-cb" ${cart.every(c => c.checked) ? 'checked' : ''} onchange="toggleAll(this.checked)">
                        <label>Chọn tất cả (${cart.length} sản phẩm)</label>
                    </div>
                    ${itemsHTML}
                </div>
            </div>
            
            <div>
                <div class="cart-summary-box">
                    <h3>Thanh toán</h3>
                    <div class="sum-row"><span>Tạm tính (${checkedItems.length} sp)</span><span>${fmt(subtotal)}</span></div>
                    
                    ${appliedVoucher ? `
                    <div class="sum-row" style="color:#00b14f">
                        <span>Voucher ${appliedVoucher.code}</span>
                        <span>-${fmt(discount)}</span>
                    </div>` : ''}
                    
                    <div class="voucher-row">
                        <input type="text" id="voucherInput" placeholder="Nhập mã voucher" style="flex:1;padding:8px 12px;border:1px solid #ddd;border-radius:4px">
                        <button onclick="applyVoucher()" style="padding:8px 16px;background:#00b14f;color:white;border:none;border-radius:6px;cursor:pointer;margin-left:5px">Áp dụng</button>
                    </div>
                    
                    <div class="sum-row" id="shipFeeRow"><span>Phí giao hàng</span><span id="shipFeeDisplay">${fmt(15000)}</span></div>
                    <div class="sum-row total"><span>Tổng cộng</span><span style="color:#f57224;font-size:16px" id="grandTotalDisplay">${fmt(total + 15000)}</span></div>

                    <div style="margin-top:14px;padding-top:14px;border-top:1px solid #f0f0f0">
                        <div style="font-weight:700;font-size:13px;margin-bottom:10px;color:#333">Thông tin giao hàng</div>
                        <input type="text" id="shipName" placeholder="Họ tên người nhận *" style="width:100%;padding:8px 12px;border:1.5px solid #e0e0e0;border-radius:6px;font-size:13px;margin-bottom:8px;outline:none">
                        <input type="text" id="shipPhone" placeholder="Số điện thoại *" style="width:100%;padding:8px 12px;border:1.5px solid #e0e0e0;border-radius:6px;font-size:13px;margin-bottom:8px;outline:none">
                        <input type="text" id="shipAddress" placeholder="Địa chỉ giao hàng *" style="width:100%;padding:8px 12px;border:1.5px solid #e0e0e0;border-radius:6px;font-size:13px;margin-bottom:8px;outline:none">
                        <select id="shipMethod" onchange="updateShipFee(${total})" style="width:100%;padding:8px 12px;border:1.5px solid #e0e0e0;border-radius:6px;font-size:13px;outline:none;background:#fff">
                            <option value="standard">Giao hàng tiêu chuẩn (2-3 ngày) - 15.000₫</option>
                            <option value="express">Giao hàng nhanh (1 ngày) - 35.000₫</option>
                        </select>
                    </div>

                    <button class="checkout-btn" onclick="doCheckout()" style="width:100%;padding:12px;background:linear-gradient(90deg,#f57224,#f05b5a);color:white;border:none;border-radius:6px;font-weight:700;cursor:pointer;font-size:15px;margin-top:12px">Đặt Hàng</button>
                </div>
            </div>
        </div>
    `;
}

// function=khai báo hàm | updateShipFee=tên hàm "cập nhật phí ship" | subtotalAfterDiscount=tổng tiền sau giảm giá
function updateShipFee(subtotalAfterDiscount) {
    // lấy hình thức giao hàng đang chọn
    const method = document.getElementById('shipMethod').value;
    // method==='express'?35000:15000=nếu giao nhanh thì 35k, ngược lại 15k
    const fee = method === 'express' ? 35000 : 15000;
    // cập nhật dòng phí giao hàng
    document.getElementById('shipFeeDisplay').textContent = fmt(fee);
    // cập nhật tổng cộng = tiền hàng + phí ship
    document.getElementById('grandTotalDisplay').textContent = fmt(subtotalAfterDiscount + fee);
}

// function=khai báo hàm | doCheckout=tên hàm "thực hiện đặt hàng"
function doCheckout() {
    // lọc sản phẩm được tích chọn
    const checked = cart.filter(c => c.checked);
    // nếu không có sản phẩm nào được chọn thì báo lỗi và thoát
    if (!checked.length) return showToast('error', 'Chọn sản phẩm để đặt hàng');
    // nếu chưa đăng nhập thì mở modal đăng nhập
    if (!currentUser) return openModal('loginOverlay');

    // Lấy thông tin giao hàng từ các ô input
    const shipName = document.getElementById('shipName').value.trim();
    const shipPhone = document.getElementById('shipPhone').value.trim();
    const shipAddress = document.getElementById('shipAddress').value.trim();
    const shipMethod = document.getElementById('shipMethod').value;

    // Validate thông tin giao hàng - kiểm tra từng trường
    if (!shipName) return showToast('error', 'Vui lòng nhập họ tên người nhận');
    if (!shipPhone) return showToast('error', 'Vui lòng nhập số điện thoại');
    // !/^[0-9]{9,11}$/.test(shipPhone)=regex kiểm tra SĐT: chỉ số 0-9, dài 9-11 ký tự | !=phủ định, không khớp thì báo lỗi
    if (!/^[0-9]{9,11}$/.test(shipPhone)) return showToast('error', 'Số điện thoại không hợp lệ');
    if (!shipAddress) return showToast('error', 'Vui lòng nhập địa chỉ giao hàng');

    // tính tổng tiền hàng của các sản phẩm được chọn
    let subtotal = checked.reduce((s, c) => s + c.product.price * c.qty, 0);
    let discount = 0;
    let voucherCode = null;
    // nếu có voucher thì tính tiền giảm
    if (appliedVoucher) {
        discount = Math.round(subtotal * (appliedVoucher.discount / 100));
        voucherCode = appliedVoucher.code;
    }
    // tính phí ship theo hình thức giao hàng
    const shipFee = shipMethod === 'express' ? 35000 : 15000;
    // tổng cuối = tiền hàng - giảm giá + phí ship
    const total = subtotal - discount + shipFee;

    // tạo object đơn hàng
    const order = {
        // 'ORD-'+String(Date.now()).slice(-8)=mã đơn: ORD- + 8 số cuối timestamp → VD: ORD-12345678
        id: 'ORD-' + String(Date.now()).slice(-8),
        buyerName: currentUser.name,
        buyerEmail: currentUser.email,
        shipName: shipName,
        shipPhone: shipPhone,
        shipAddress: shipAddress,
        // shipMethod==='express'?'Giao hàng nhanh':'Giao hàng tiêu chuẩn'=chuyển value thành tên hiển thị
        shipMethod: shipMethod === 'express' ? 'Giao hàng nhanh' : 'Giao hàng tiêu chuẩn',
        shipFee: shipFee,
        // checked.map=chuyển mỗi sản phẩm được chọn thành object gọn hơn
        items: checked.map(c => ({ name: c.product.name, price: c.product.price, qty: c.qty })),
        subtotal: subtotal,
        discount: discount,
        total: total,
        voucherCode: voucherCode,
        // new Date().toISOString()=ngày giờ hiện tại dạng chuỗi chuẩn quốc tế
        date: new Date().toISOString(),
        // trạng thái mặc định khi mới đặt
        status: 'Chờ xác nhận',
        // review:null=chưa có đánh giá
        review: null
    };

    // .unshift=thêm vào đầu mảng (đơn mới nhất hiện trước)
    allOrders.unshift(order);
    saveAllData();

    // xóa sản phẩm đã đặt khỏi giỏ, giữ lại sản phẩm chưa chọn
    cart = cart.filter(c => !c.checked);
    // xóa voucher đang áp dụng
    appliedVoucher = null;
    updateCartBadge();
    showToast('success', `Đặt hàng thành công! Tổng: ${fmt(total)}`);
    // sau 800ms chuyển sang trang đơn hàng
    setTimeout(() => { renderCart(); showPage('orders'); }, 800);
}

// ============================================================
// TRANG ĐƠN HÀNG
// ============================================================
// function=khai báo hàm | renderOrders=tên hàm "vẽ trang đơn hàng"
function renderOrders() {
    // lấy vùng hiển thị đơn hàng - dùng id riêng 'ordersContent' tránh trùng với 'cartContent'
    const box = document.getElementById('ordersContent');
    // nếu chưa đăng nhập thì hiện thông báo yêu cầu đăng nhập
    if (!currentUser) {
        box.innerHTML = `<div class="orders-wrap"><h3>Bạn cần đăng nhập</h3><button onclick="openModal('loginOverlay')" style="padding:10px 20px;background:#f57224;color:white;border:none;border-radius:6px;cursor:pointer;margin-top:10px">Đăng nhập</button></div>`;
        return;
    }

    // Reload đơn hàng mới nhất từ localStorage mỗi lần mở trang để thấy trạng thái admin vừa cập nhật
    allOrders = JSON.parse(localStorage.getItem('allOrders') || '[]');
    // lọc chỉ lấy đơn hàng của người đang đăng nhập
    const userOrders = allOrders.filter(o => o.buyerEmail === currentUser.email);

    // object lưu màu nền và màu chữ cho từng trạng thái đơn hàng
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

    let html = `<div class="orders-wrap"><h2>Đơn Hàng Của Tôi</h2>`;
    if (userOrders.length === 0) {
        html += `<p style="color:#666;margin-top:20px">Bạn chưa có đơn hàng nào.</p>`;
    } else {
        // duyệt qua từng đơn hàng
        userOrders.forEach((o) => {
            // lấy style màu sắc theo trạng thái, nếu không có thì dùng màu xám mặc định
            const st = statusStyle[o.status] || { bg: '#f5f5f5', color: '#999' };
            // .findIndex=tìm vị trí (index) của đơn hàng trong mảng allOrders để cập nhật sau này
            const orderIdx = allOrders.findIndex(x => x.id === o.id);
            // mảng 4 bước tiến trình đơn hàng
            const steps = ['Chờ xác nhận', 'Đang chuẩn bị', 'Đang giao', 'Đã giao'];
            // .indexOf=tìm vị trí trạng thái hiện tại trong mảng steps (-1 nếu không có)
            const currentStep = steps.indexOf(o.status);

            // Thanh tiến trình - chỉ hiện khi không phải trạng thái đặc biệt
            const progressHTML = (o.status !== 'Đã hủy' && o.status !== 'Yêu cầu hoàn' && o.status !== 'Đã hoàn tiền') ? `
                <div style="padding:14px 16px;border-top:1px solid #eee;background:#fafafa">
                    <div style="display:flex;justify-content:space-between;position:relative;padding:0 10px">
                        <div style="position:absolute;top:10px;left:10px;right:10px;height:3px;background:#eee;z-index:0"></div>
                        <div style="position:absolute;top:10px;left:10px;height:3px;background:#f57224;z-index:1;width:${currentStep < 0 ? 0 : Math.min(100, (currentStep / 3) * 100)}%"></div>
                        ${steps.map((s, i) => `
                            <div style="display:flex;flex-direction:column;align-items:center;z-index:2">
                                <div style="width:22px;height:22px;border-radius:50%;background:${i <= currentStep ? '#f57224' : '#eee'};border:2px solid ${i <= currentStep ? '#f57224' : '#ddd'};display:flex;align-items:center;justify-content:center;font-size:11px;color:white;font-weight:700">
                                    ${i <= currentStep ? '✓' : ''}
                                </div>
                                <div style="font-size:10px;color:${i <= currentStep ? '#f57224' : '#999'};margin-top:4px;text-align:center;font-weight:${i === currentStep ? '700' : '400'};white-space:nowrap">${s}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>` : `
                <div style="padding:8px 16px;border-top:1px solid #eee;background:#fce4ec">
                    <span style="font-size:12px;font-weight:600;color:#c62828">${o.status === 'Yêu cầu hoàn' ? 'Đang xử lý yêu cầu hoàn hàng...' : o.status === 'Đã hoàn tiền' ? 'Đã hoàn tiền thành công' : 'Đơn hàng đã hủy'}</span>
                </div>`;
            // currentStep<0?0:Math.min(100,(currentStep/3)*100)=tính % độ rộng thanh tiến trình: bước0=0%, bước1=33%, bước2=66%, bước3=100%

            // Nút hoàn hàng - chỉ hiện khi đơn đã giao và chưa yêu cầu hoàn
            const returnBtn = o.status === 'Đã giao' ? `
                <button onclick="requestReturn('${o.id}', ${orderIdx})" style="padding:6px 14px;background:#fff;border:1.5px solid #f44336;color:#f44336;border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;margin-left:8px">
                    Hoàn hàng
                </button>` : '';

            // Form đánh giá - chỉ hiện khi đơn đã giao
            const reviewHTML = o.status === 'Đã giao' ? `
                <div style="padding:12px 16px;border-top:1px solid #eee;background:#fffdf0">
                    ${o.review ? `
                        <div style="font-size:12px">
                            <strong style="color:#333">Đánh giá của bạn:</strong>
                            <span style="color:#f57224;font-size:16px;margin-left:6px">${'★'.repeat(o.review.stars)}${'☆'.repeat(5 - o.review.stars)}</span>
                            <span style="color:#888">(${o.review.stars}/5)</span>
                            <div style="margin-top:4px;color:#555;font-style:italic">"${o.review.comment}"</div>
                        </div>
                    ` : `
                        <div style="font-size:12px;font-weight:700;color:#333;margin-bottom:8px">Đánh giá đơn hàng này</div>
                        <div style="display:flex;gap:4px;margin-bottom:8px">
                            ${[1,2,3,4,5].map(s => `
                                <span onclick="selectStar('${o.id}', ${s})" id="star-${o.id}-${s}"
                                    style="font-size:28px;cursor:pointer;color:#ddd;transition:color 0.15s;line-height:1">★</span>
                            `).join('')}
                        </div>
                        <textarea id="review-${o.id}" rows="2" placeholder="Chia sẻ trải nghiệm của bạn..." style="width:100%;padding:8px;border:1.5px solid #eee;border-radius:6px;font-size:12px;resize:none;outline:none;margin-bottom:8px"></textarea>
                        <button onclick="submitReview('${o.id}', ${orderIdx})" style="padding:6px 16px;background:#f57224;color:white;border:none;border-radius:6px;cursor:pointer;font-size:12px;font-weight:600">Gửi đánh giá</button>
                    `}
                </div>` : '';

            html += `
                <div class="order-card" style="margin-bottom:16px">
                    <div class="order-hdr" style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:#fafafa;border-bottom:1px solid #f0f0f0">
                        <span style="font-size:13px;font-weight:700;color:#333">Đơn #${o.id}</span>
                        <div style="display:flex;align-items:center">
                            <span style="padding:3px 12px;border-radius:20px;font-size:12px;font-weight:700;background:${st.bg};color:${st.color}">${o.status}</span>
                            ${returnBtn}
                        </div>
                    </div>
                    ${progressHTML}
                    <div style="padding:12px 16px;border-top:1px solid #eee">
                        ${o.items.map(i => `<div style="margin-bottom:5px;font-size:13px;color:#444">${i.name} × ${i.qty} = <strong>${fmt(i.price * i.qty)}</strong></div>`).join('')}
                    </div>
                    ${o.shipName ? `
                        <div style="padding:8px 16px;background:#f8f9fa;font-size:12px;color:#555;border-top:1px solid #eee">
                            Giao cho: <strong>${o.shipName}</strong> — ${o.shipPhone}<br>
                            Địa chỉ: ${o.shipAddress}<br>
                            Hình thức: ${o.shipMethod} — Phí ship: <strong>${fmt(o.shipFee || 15000)}</strong>
                        </div>` : ''}
                    <div class="order-footer" style="padding:10px 16px;display:flex;justify-content:space-between;align-items:center">
                        <span style="font-size:13px">Tổng: <strong style="color:#f57224;font-size:15px">${fmt(o.total)}</strong></span>
                        <span style="font-size:12px;color:#888">${new Date(o.date).toLocaleDateString('vi-VN')}</span>
                    </div>
                    ${o.voucherCode ? `<div style="padding:6px 16px;background:#f0fff4;color:#00b14f;font-size:12px;border-top:1px solid #eee">Voucher: ${o.voucherCode} (−${fmt(o.discount)})</div>` : ''}
                    ${o.returnReason ? `<div style="padding:8px 16px;background:#fff8e1;font-size:12px;color:#f57f17;border-top:1px solid #eee">Lý do hoàn: ${o.returnReason}</div>` : ''}
                    ${reviewHTML}
                </div>`;
        });
    }
    html += '</div>';
    // nhét toàn bộ HTML vào trang
    box.innerHTML = html;
}

// let=tạo biến | selectedStars=object lưu số sao đã chọn cho từng đơn | {}=object rỗng
let selectedStars = {};

// function=khai báo hàm | selectStar=tên hàm "chọn sao" | orderId=id đơn hàng | star=số sao được chọn (1-5)
function selectStar(orderId, star) {
    // lưu số sao vào object theo id đơn hàng
    selectedStars[orderId] = star;
    // duyệt qua 5 ngôi sao
    for (let i = 1; i <= 5; i++) {
        // tìm thẻ ngôi sao theo id
        const el = document.getElementById(`star-${orderId}-${i}`);
        // i<=star=nếu sao này nhỏ hơn hoặc bằng số đã chọn thì tô màu cam, ngược lại màu xám
        if (el) el.style.color = i <= star ? '#f57224' : '#ddd';
    }
}

// function=khai báo hàm | submitReview=tên hàm "gửi đánh giá" | orderId=id đơn hàng | orderIdx=vị trí trong mảng
function submitReview(orderId, orderIdx) {
    // lấy số sao đã chọn, nếu chưa chọn thì mặc định 0
    const stars = selectedStars[orderId] || 0;
    // lấy nội dung nhận xét
    const comment = document.getElementById(`review-${orderId}`).value.trim();
    // validate: phải chọn sao
    if (!stars) return showToast('error', 'Vui lòng chọn số sao');
    // validate: phải nhập nhận xét
    if (!comment) return showToast('error', 'Vui lòng nhập nhận xét');
    // lưu đánh giá vào đơn hàng tại vị trí orderIdx
    allOrders[orderIdx].review = {
        stars: stars,
        comment: comment,
        date: new Date().toISOString(),
        userName: currentUser.name
    };
    saveAllData();
    showToast('success', 'Cảm ơn bạn đã đánh giá!');
    // vẽ lại trang đơn hàng để hiện đánh giá vừa gửi
    renderOrders();
}

// function=khai báo hàm | requestReturn=tên hàm "yêu cầu hoàn hàng" | orderId=id đơn | orderIdx=vị trí trong mảng
function requestReturn(orderId, orderIdx) {
    // prompt=hộp thoại nhập liệu, yêu cầu nhập lý do hoàn hàng
    const reason = prompt('Vui lòng nhập lý do hoàn hàng:');
    // nếu không nhập hoặc bấm Cancel thì thoát
    if (!reason || !reason.trim()) return;
    // đổi trạng thái đơn hàng thành "Yêu cầu hoàn"
    allOrders[orderIdx].status = 'Yêu cầu hoàn';
    // lưu lý do hoàn hàng
    allOrders[orderIdx].returnReason = reason.trim();
    // lưu ngày yêu cầu hoàn
    allOrders[orderIdx].returnDate = new Date().toISOString();
    saveAllData();
    showToast('success', 'Đã gửi yêu cầu hoàn hàng. Chờ admin xử lý.');
    renderOrders();
}

// ============================================================
// SELLER DASHBOARD
// ============================================================
function renderSeller() {
    if (!currentUser || currentUser.role !== 'seller') {
        document.getElementById('sellerContent').innerHTML = `
            <div style="max-width:500px;margin:60px auto;background:#fff;border-radius:14px;padding:40px;text-align:center;box-shadow:0 4px 20px rgba(0,0,0,0.1)">
                <h3 style="font-size:20px;font-weight:700;color:#003d1a;margin-bottom:10px">Kênh Người Bán</h3>
                <p style="font-size:13px;color:#888;line-height:1.6;margin-bottom:24px">Đăng nhập hoặc đăng ký tài khoản người bán để quản lý gian hàng của bạn.</p>
                <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
                    <button onclick="openModal('sellerLoginOverlay')" style="padding:12px 28px;background:#00b14f;border:none;color:#fff;border-radius:8px;font-size:14px;font-weight:700;cursor:pointer">Đăng Nhập</button>
                    <button onclick="openModal('sellerRegOverlay')" style="padding:12px 28px;background:#fff;border:2px solid #00b14f;color:#00b14f;border-radius:8px;font-size:14px;font-weight:700;cursor:pointer">Đăng Ký</button>
                </div>
                <div style="margin-top:20px">
                    <a onclick="showPage('home')" style="font-size:12px;color:#888;cursor:pointer;text-decoration:underline">← Quay về trang mua sắm</a>
                </div>
            </div>`;
        return;
    }
    
    let html = `
        <div style="max-width:1200px;margin:0 auto;padding:20px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
                <h2>${currentUser.name}</h2>
                <button onclick="doLogout()" style="padding:8px 16px;background:#f05b5a;color:white;border:none;border-radius:6px;cursor:pointer">Đăng xuất</button>
            </div>
            <div style="display:flex;gap:10px;margin-bottom:20px">
                <button onclick="sellerTab='dashboard'; renderSeller()" style="padding:10px 20px;background:${sellerTab==='dashboard'?'#00b14f':'#ddd'};color:${sellerTab==='dashboard'?'white':'black'};border:none;border-radius:6px;cursor:pointer;font-weight:600">Tong Quan</button>
                <button onclick="sellerTab='products'; renderSeller()" style="padding:10px 20px;background:${sellerTab==='products'?'#00b14f':'#ddd'};color:${sellerTab==='products'?'white':'black'};border:none;border-radius:6px;cursor:pointer;font-weight:600">San Pham</button>
                <button onclick="sellerTab='orders'; renderSeller()" style="padding:10px 20px;background:${sellerTab==='orders'?'#00b14f':'#ddd'};color:${sellerTab==='orders'?'white':'black'};border:none;border-radius:6px;cursor:pointer;font-weight:600">Don Hang</button>
            </div>
    `;

    if (sellerTab === 'dashboard') {
        const myProducts = allProducts.filter(p => p.sellerOwned && p.sellerId === currentUser.sellerId);
        const myOrders = allOrders.filter(o => o.items.some(item => myProducts.some(p => p.name === item.name)));
        const totalSales = myOrders.reduce((sum, o) => sum + o.total, 0);
        html += `
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:15px">
                <div style="background:#fff;border:1px solid #eee;padding:20px;border-radius:8px">
                    <h3 style="color:#00b14f;margin-bottom:10px">San Pham</h3>
                    <p style="font-size:28px;font-weight:700;color:#333">${myProducts.length}</p>
                </div>
                <div style="background:#fff;border:1px solid #eee;padding:20px;border-radius:8px">
                    <h3 style="color:#00b14f;margin-bottom:10px">Don Hang</h3>
                    <p style="font-size:28px;font-weight:700;color:#333">${myOrders.length}</p>
                </div>
                <div style="background:#fff;border:1px solid #eee;padding:20px;border-radius:8px">
                    <h3 style="color:#00b14f;margin-bottom:10px">Doanh Thu</h3>
                    <p style="font-size:28px;font-weight:700;color:#333">${fmt(totalSales)}</p>
                </div>
            </div>
        `;
    } else if (sellerTab === 'products') {
        const myProducts = allProducts.filter(p => p.sellerOwned && p.sellerId === currentUser.sellerId);
        html += `
            <div style="background:#fff;padding:20px;border-radius:8px">
                <button onclick="openModal('productFormOverlay'); editingProductId=null; document.getElementById('pfTitle').textContent='Thêm Sản Phẩm Mới'" style="padding:10px 20px;background:#00b14f;color:white;border:none;border-radius:6px;cursor:pointer;margin-bottom:20px;font-weight:600">Thêm Sản Phẩm</button>
                <table style="width:100%;border-collapse:collapse">
                    <thead>
                        <tr style="border-bottom:2px solid #eee">
                            <th style="text-align:left;padding:12px">Tên sản phẩm</th>
                            <th style="text-align:left;padding:12px">Giá</th>
                            <th style="text-align:left;padding:12px">Giá gốc</th>
                            <th style="text-align:left;padding:12px">Trạng thái</th>
                            <th style="text-align:center;padding:12px">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        if (myProducts.length === 0) {
            html += `<tr><td colspan="5" style="padding:20px;text-align:center;color:#999">Bạn chưa có sản phẩm nào</td></tr>`;
        } else {
            myProducts.forEach(p => {
                html += `
                    <tr style="border-bottom:1px solid #eee">
                        <td style="padding:12px">${p.name}</td>
                        <td style="padding:12px">${fmt(p.price)}</td>
                        <td style="padding:12px">${fmt(p.ori)}</td>
                        <td style="padding:12px"><span style="background:${p.status==='active'?'#e8f5e9':'#fce4ec'};color:${p.status==='active'?'#2e7d32':'#c62828'};padding:4px 12px;border-radius:20px;font-size:12px;font-weight:600">${p.status==='active'?'Đang bán':'Ngưng bán'}</span></td>
                        <td style="padding:12px;text-align:center">
                            <button onclick="toggleSellerProductStatus(${p.id})" style="padding:6px 12px;background:${p.status==='active'?'#ff9800':'#4caf50'};color:white;border:none;border-radius:4px;cursor:pointer;margin-right:5px;font-size:12px">${p.status==='active'?'Ngừng bán':'Bán tiếp'}</button>
                            <button onclick="editProduct(${p.id})" style="padding:6px 12px;background:#0066cc;color:white;border:none;border-radius:4px;cursor:pointer;margin-right:5px;font-size:12px">Sửa</button>
                            <button onclick="confirmDelete(${p.id})" style="padding:6px 12px;background:#f44336;color:white;border:none;border-radius:4px;cursor:pointer;font-size:12px">Xóa</button>
                        </td>
                    </tr>
                `;
            });
        }
        html += `
                    </tbody>
                </table>
            </div>
        `;
    } else if (sellerTab === 'orders') {
        const myProducts = allProducts.filter(p => p.sellerOwned && p.sellerId === currentUser.sellerId);
        const myOrders = allOrders.filter(o => o.items.some(item => myProducts.some(p => p.name === item.name)));
        html += `
            <div style="background:#fff;padding:20px;border-radius:8px">
                <h3 style="margin-bottom:15px">Đơn hàng của bạn</h3>
        `;
        if (myOrders.length === 0) {
            html += `<p style="color:#999">Chưa có đơn hàng nào</p>`;
        } else {
            myOrders.forEach(o => {
                html += `
                    <div style="border:1px solid #eee;padding:15px;margin-bottom:10px;border-radius:6px">
                        <div style="display:flex;justify-content:space-between;margin-bottom:10px">
                            <strong>Đơn #${o.id}</strong>
                            <span>${new Date(o.date).toLocaleDateString('vi-VN')}</span>
                        </div>
                        <div style="font-size:13px;color:#666;margin-bottom:10px">
                            Khách: <strong>${o.buyerName}</strong> (${o.buyerEmail})
                        </div>
                        <div style="margin-bottom:10px">
                            ${o.items.map(i => `<div style="font-size:13px">• ${i.name} × ${i.qty} = ${fmt(i.price * i.qty)}</div>`).join('')}
                        </div>
                        <div style="border-top:1px solid #eee;padding-top:10px;text-align:right">
                            <strong>Tổng: ${fmt(o.total)}</strong>
                            ${o.voucherCode ? `<div style="color:#00b14f;font-size:12px">Voucher: ${o.voucherCode}</div>` : ''}
                        </div>
                    </div>
                `;
            });
        }
        html += `</div>`;
    }

    html += '</div>';
    document.getElementById('sellerContent').innerHTML = html;
}

function editProduct(pid) {
    editingProductId = pid;
    const p = allProducts.find(pr => pr.id === pid);
    if (p) {
        document.getElementById('pfName').value = p.name;
        document.getElementById('pfImage').value = p.icon;
        document.getElementById('pfPrice').value = p.price;
        document.getElementById('pfOri').value = p.ori;
        document.getElementById('pfTitle').textContent = 'Sửa Sản Phẩm';
        openModal('productFormOverlay');
    }
}

function saveProduct() {
    const name = document.getElementById('pfName').value.trim();
    const icon = document.getElementById('pfImage').value.trim();
    const price = parseInt(document.getElementById('pfPrice').value) || 0;
    const ori = parseInt(document.getElementById('pfOri').value) || 0;
    
    if (!name || !icon || !price || !ori) {
        showToast('error', 'Vui lòng điền đầy đủ thông tin');
        return;
    }

    if (price <= 0) {
        showToast('error', 'Giá bán phải lớn hơn 0');
        return;
    }
    if (ori <= 0) {
        showToast('error', 'Giá gốc phải lớn hơn 0');
        return;
    }
    if (price > ori) {
        showToast('error', 'Giá bán không được lớn hơn giá gốc');
        return;
    }

    if (editingProductId) {
        const p = allProducts.find(pr => pr.id === editingProductId);
        if (p) {
            p.name = name;
            p.icon = icon;
            p.price = price;
            p.ori = ori;
            p.disc = calcDisc(price, ori);
            showToast('success', 'Cập nhật sản phẩm thành công');
        }
    } else {
        allProducts.push({
            id: nextProductId++,
            name, icon, price, ori,
            disc: calcDisc(price, ori),
            status: 'active',
            sellerOwned: true,
            sellerId: currentUser.sellerId
        });
        showToast('success', 'Thêm sản phẩm thành công');
    }

    saveAllData();
    closeModal('productFormOverlay');
    renderSeller();
    refreshHomeProducts();
}

function confirmDelete(pid) {
    if (confirm('Bạn chắc chắn muốn xóa sản phẩm này?')) {
        allProducts = allProducts.filter(p => p.id !== pid);
        saveAllData();
        showToast('success', 'Xóa sản phẩm thành công');
        renderSeller();
        refreshHomeProducts();
    }
}

function toggleSellerProductStatus(productId) {
    const p = allProducts.find(p => p.id === productId);
    if (!p) return;
    p.status = p.status === 'active' ? 'inactive' : 'active';
    saveAllData();
    renderSeller();
    refreshHomeProducts();
    showToast('success', p.status === 'active' ? 'Đã bật bán sản phẩm' : 'Đã ngừng bán sản phẩm');
}

// ============================================================
// THÔNG BÁO HỆ THỐNG (NOTIFICATION BAR)
// ============================================================
// function=khai báo hàm | showNotificationsBar=tên hàm "hiện thanh thông báo"
function showNotificationsBar() {
    // lọc chỉ lấy thông báo đang bật (active=true)
    const active = notifications.filter(n => n.active);
    // nếu không có thông báo nào đang bật thì ẩn thanh thông báo
    if (active.length === 0) {
        document.getElementById('notificationBar').style.display = 'none';
        return;
    }
    // lấy thông báo đầu tiên (mới nhất) đang bật
    const latest = active[0];
    const notifBar = document.getElementById('notificationBar');
    // tạo HTML thanh thông báo với nút X để đóng
    notifBar.innerHTML = `
        <div>
            <span>${latest.message}</span>
            <button onclick="document.getElementById('notificationBar').style.display='none'">✕</button>
        </div>
    `;
    // hiện thanh thông báo
    notifBar.style.display = 'block';
}

// ============================================================
// TIÊU ĐỀ BANNER
// ============================================================
// function=khai báo hàm | applyBannerTitle=tên hàm "áp dụng tiêu đề banner"
function applyBannerTitle() {
    // đọc tiêu đề banner admin đã lưu
    const saved = localStorage.getItem('admin_bannerTitle');
    // nếu có tiêu đề đã lưu thì cập nhật lên banner
    if (saved) {
        // document.querySelector=tìm phần tử đầu tiên khớp selector | '.lz-banner-text h2'=thẻ h2 trong banner
        const el = document.querySelector('.lz-banner-text h2');
        // nếu tìm thấy thì đổi chữ
        if (el) el.textContent = saved;
    }
}

// ============================================================
// ĐẾM NGƯỢC FLASH SALE
// ============================================================
// function=khai báo hàm | startCountdown=tên hàm "bắt đầu đếm ngược"
function startCountdown() {
    // đọc thời gian kết thúc đã lưu từ localStorage để F5 không reset
    let endTime = localStorage.getItem('flashSaleEnd');
    // nếu chưa có hoặc đã hết hạn thì tạo mới 2 tiếng
    if (!endTime || Date.now() > Number(endTime)) {
        // Date.now()=thời gian hiện tại (ms) | +2*60*60*1000=cộng thêm 2 tiếng (2×60phút×60giây×1000ms)
        endTime = Date.now() + 2 * 60 * 60 * 1000;
        // lưu thời gian kết thúc vào localStorage
        localStorage.setItem('flashSaleEnd', endTime);
    }
    // Number(endTime)=chuyển chuỗi thành số
    endTime = Number(endTime);

    // hàm update chạy mỗi giây
    function update() {
        // Date.now()=thời gian hiện tại
        const now = Date.now();
        // Math.max(0,endTime-now)=thời gian còn lại, tối thiểu 0 (không âm)
        let remaining = Math.max(0, endTime - now);

        // Math.floor=làm tròn xuống | /1000/60/60=chia để ra giờ
        const hours = Math.floor(remaining / (1000 * 60 * 60));
        // trừ đi phần giờ đã tính
        remaining -= hours * 1000 * 60 * 60;
        // tính phút từ phần còn lại
        const minutes = Math.floor(remaining / (1000 * 60));
        remaining -= minutes * 1000 * 60;
        // tính giây từ phần còn lại
        const seconds = Math.floor(remaining / 1000);

        // lấy 3 thẻ hiển thị giờ, phút, giây
        const th = document.getElementById('th');
        const tm = document.getElementById('tm');
        const ts = document.getElementById('ts');

        // String(...).padStart(2,'0')=chuyển thành chuỗi, đảm bảo 2 chữ số (VD: 5 → "05")
        if (th) th.textContent = String(hours).padStart(2, '0');
        if (tm) tm.textContent = String(minutes).padStart(2, '0');
        if (ts) ts.textContent = String(seconds).padStart(2, '0');

        // nếu còn thời gian thì gọi lại update sau 1 giây
        if (remaining > 0) {
            setTimeout(update, 1000);
        } else {
            // hết giờ thì hiện 00:00:00
            if (th) th.textContent = '00';
            if (tm) tm.textContent = '00';
            if (ts) ts.textContent = '00';
        }
    }

    // gọi update lần đầu ngay lập tức
    update();
}

// ============================================================
// KHỞI ĐỘNG - CHẠY KHI TRANG LOAD XONG
// ============================================================
// window=cửa sổ trình duyệt | .onload=sự kiện khi trang load xong | =()=>{}=gán arrow function vào sự kiện
window.onload = () => {
    // đọc tất cả dữ liệu từ localStorage vào các biến
    loadAllData();
    // hiển thị 30 sản phẩm lên trang chủ
    initProducts();
    // cập nhật giao diện header theo trạng thái đăng nhập
    updateAuthUI();
    // cập nhật số đỏ trên icon giỏ hàng
    updateCartBadge();
    // hiện thanh thông báo từ admin nếu có
    showNotificationsBar();
    // áp dụng tiêu đề banner admin đã chỉnh
    applyBannerTitle();
    // bắt đầu đồng hồ đếm ngược flash sale
    startCountdown();
};


