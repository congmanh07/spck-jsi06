document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault(); // Ngăn reload

    // Lấy dữ liệu người dùng nhập
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const country = document.getElementById("country").value;
    const language = document.getElementById("language").value;
    const size = document.getElementById("size").value;
    const purpose = document.getElementById("purpose").value;

    // Regex kiểm tra email hợp lệ
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Kiểm tra các trường bắt buộc
    if (!fullName || !email || !country || !language || !size || !purpose) {
      alert("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    // Kiểm tra định dạng email
    if (!emailRegex.test(email)) {
      alert("Email không hợp lệ!");
      return;
    }

    // Nếu hợp lệ, chuyển sang trang home.html
    window.location.href = "./html/index.html";
  });
