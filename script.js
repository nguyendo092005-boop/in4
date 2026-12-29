// =====================================================
//  CHỈ CẦN SỬA PHẦN NÀY
// =====================================================
const THONG_TIN = {
  ten: "Nguyễn Văn Đô", // thay bằng tên của bạn
  moTa: "Xin chào! Đây là trang cá nhân của tôi.", // thay bằng mô tả của bạn
  anh: "avatar.jpg", // đặt ảnh cùng thư mục với index.html
};

const LINK = {
  tiktok: "https://www.tiktok.com/@weo_weo.05", // thay bằng link TikTok của bạn
  facebook: "https://www.facebook.com/donguyen19/",
  instagram: "https://www.instagram.com/d0.who_/", // thay bằng link Instagram của bạn
  zalo: "https://zalo.me/0900000000", // thay bằng số Zalo của bạn
};

// =====================================================
//  PHẦN DƯỚI LÀ CODE HIỂN THỊ (không cần sửa)
// =====================================================
const MANG_XA_HOI = [
  { id: "tiktok", ten: "TikTok", icon: '<i class="fa-brands fa-tiktok"></i>' },
  {
    id: "facebook",
    ten: "Facebook",
    icon: '<i class="fa-brands fa-facebook"></i>',
  },
  {
    id: "instagram",
    ten: "Instagram",
    icon: '<i class="fa-brands fa-instagram"></i>',
  },
  {
    id: "zalo",
    ten: "Zalo",
    icon: '<span class="zalo-icon">Zalo</span>',
    anChu: true,
  },
];

document.title = THONG_TIN.ten;
document.getElementById("ten").textContent = THONG_TIN.ten;
document.getElementById("mo-ta").textContent = THONG_TIN.moTa;
document.getElementById("chu-cai").textContent = THONG_TIN.ten.charAt(0);

// Nếu không tìm thấy ảnh thì hiện chữ cái đầu của tên
const anh = document.getElementById("anh");
anh.onerror = () => anh.remove();
anh.onload = () => document.getElementById("chu-cai").remove();
anh.src = THONG_TIN.anh;

const danhSach = document.getElementById("danh-sach");
MANG_XA_HOI.forEach((mxh) => {
  const a = document.createElement("a");
  a.className = "nut " + mxh.id;
  a.href = LINK[mxh.id];
  a.target = "_blank"; // mở tab mới
  a.rel = "noopener noreferrer";
  a.innerHTML = mxh.icon + (mxh.anChu ? "" : "<span>" + mxh.ten + "</span>");
  a.setAttribute("aria-label", mxh.ten);
  danhSach.appendChild(a);
});
