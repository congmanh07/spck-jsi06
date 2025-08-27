// Giả lập dữ liệu sản phẩm trong kho với vị trí
const duLieuKho = [
  { ten: "Sản phẩm A", viTri: "A1" },
  { ten: "Sản phẩm B", viTri: "B2" },
  { ten: "Sản phẩm C", viTri: "C3" },
];

document
  .getElementById("xemViTriForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const maViTri = document
      .getElementById("maViTri")
      .value.trim()
      .toUpperCase();
    const ketQuaDiv = document.getElementById("ketQua");

    // Tìm sản phẩm ở vị trí vừa nhập
    const sp = duLieuKho.find((item) => item.viTri === maViTri);

    if (sp) {
      ketQuaDiv.textContent = `Vị trí ${maViTri} đang chứa: ${sp.ten}`;
    } else {
      ketQuaDiv.textContent = `Không tìm thấy sản phẩm nào ở vị trí ${maViTri}`;
    }
  });
