document.getElementById("xuatKhoForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Lấy dữ liệu từ form
  const maSP = document.getElementById("maSanPham").value;
  const tenSP = document.getElementById("tenSanPham").value;
  const soLuong = document.getElementById("soLuong").value;
  const ngayXuat = document.getElementById("ngayXuat").value;

  // Tạo hàng mới
  const tableBody = document.querySelector("#bangXuatKho tbody");
  const row = document.createElement("tr");

  row.innerHTML = `
        <td>${maSP}</td>
        <td>${tenSP}</td>
        <td>${soLuong}</td>
        <td>${ngayXuat}</td>
    `;

  tableBody.appendChild(row);

  // Xóa form
  document.getElementById("xuatKhoForm").reset();
});
