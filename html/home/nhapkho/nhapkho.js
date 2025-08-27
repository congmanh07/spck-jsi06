const form = document.getElementById("nhapKhoForm");
const tableBody = document.querySelector("#nhapKhoTable tbody");
const tongSoLuongEl = document.getElementById("tongSoLuong");

let tongSoLuong = 0;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const maHang = document.getElementById("maHang").value;
  const tenHang = document.getElementById("tenHang").value;
  const soLuong = parseInt(document.getElementById("soLuong").value);
  const ngayNhap = document.getElementById("ngayNhap").value;

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${maHang}</td>
    <td>${tenHang}</td>
    <td>${soLuong}</td>
    <td>${ngayNhap}</td>
    <td><button class="delete-btn">Xóa</button></td>
  `;

  row.querySelector(".delete-btn").addEventListener("click", function () {
    tableBody.removeChild(row);
    tongSoLuong -= soLuong;
    tongSoLuongEl.textContent = tongSoLuong;
  });

  tableBody.appendChild(row);

  tongSoLuong += soLuong;
  tongSoLuongEl.textContent = tongSoLuong;

  form.reset();
});
