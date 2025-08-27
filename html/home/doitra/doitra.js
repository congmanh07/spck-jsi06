document
  .getElementById("doiTraForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const maHang = document.getElementById("maHang").value;
    const tenHang = document.getElementById("tenHang").value;
    const soLuong = parseInt(document.getElementById("soLuong").value);
    const lyDo = document.getElementById("lyDo").value;
    const ngayDoiTra = document.getElementById("ngayDoiTra").value;

    const tableBody = document.querySelector("#doiTraTable tbody");

    const row = document.createElement("tr");
    row.innerHTML = `
    <td>${maHang}</td>
    <td>${tenHang}</td>
    <td>${soLuong}</td>
    <td>${lyDo}</td>
    <td>${ngayDoiTra}</td>
  `;

    tableBody.appendChild(row);

    // cập nhật tổng số lượng
    const tongSoLuong = document.getElementById("tongSoLuong");
    tongSoLuong.textContent = parseInt(tongSoLuong.textContent) + soLuong;

    // reset form
    document.getElementById("doiTraForm").reset();
  });
