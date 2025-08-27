// Giả lập dữ liệu sản phẩm trong kho
const sanPhamTrongKho = [
  { ten: "Gạo ST25", soLuong: 50, viTri: "A1" },
  { ten: "Đường trắng", soLuong: 30, viTri: "B2" },
  { ten: "Nước mắm", soLuong: 20, viTri: "C3" },
  { ten: "Bánh tráng", soLuong: 40, viTri: "D1" },
];

document.getElementById("searchForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let tenNhap = document
    .getElementById("tenSanPham")
    .value.trim()
    .toLowerCase();
  let ketQuaDiv = document.getElementById("ketQua");

  // Tìm sản phẩm theo tên
  let sp = sanPhamTrongKho.find((item) => item.ten.toLowerCase() === tenNhap);

  if (sp) {
    ketQuaDiv.innerHTML = `
      <h3>Kết quả:</h3>
      <p><b>Sản phẩm:</b> ${sp.ten}</p>
      <p><b>Số lượng:</b> ${sp.soLuong}</p>
      <p><b>Vị trí:</b> ${sp.viTri}</p>
    `;
  } else {
    ketQuaDiv.innerHTML = `<p style="color:red;">Không tìm thấy sản phẩm!</p>`;
  }
});
