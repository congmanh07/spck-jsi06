document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("luanChuyenForm");
  const tableBody = document.querySelector("#luanChuyenTable tbody");
  const tongSoLuongEl = document.getElementById("tongSoLuong");

  let tongSoLuong = 0;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const tenSanPham = document.getElementById("tenSanPham").value;
    const viTriCu = document.getElementById("viTriCu").value;
    const viTriMoi = document.getElementById("viTriMoi").value;
    const soLuong = parseInt(document.getElementById("soLuong").value);

    // thêm dòng vào bảng
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${tenSanPham}</td>
      <td>${viTriCu}</td>
      <td>${viTriMoi}</td>
      <td>${soLuong}</td>
    `;
    tableBody.appendChild(row);

    // cập nhật tổng số lượng
    tongSoLuong += soLuong;
    tongSoLuongEl.textContent = tongSoLuong;

    // reset form
    form.reset();
  });
});
