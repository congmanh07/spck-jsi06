document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    // Giả lập xử lý đăng nhập
    if (email === "admin@example.com" && password === "123456") {
      alert("Đăng nhập thành công!");
      // window.location.href = "/dashboard"; // Chuyển hướng
    } else {
      alert("Email hoặc mật khẩu không đúng!");
    }
  });
});
