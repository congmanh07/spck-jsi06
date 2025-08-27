document.addEventListener("DOMContentLoaded", function () {
  const dropdownBtn = document.getElementById("dropdownButton");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const dropdownWrapper = document.getElementById("dropdownWrapper");

  // Toggle menu on click (fallback for mobile or touch devices)
  dropdownBtn.addEventListener("click", function (e) {
    e.stopPropagation(); // Prevent click from closing immediately
    dropdownMenu.classList.toggle("hidden");
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", function (e) {
    if (!dropdownWrapper.contains(e.target)) {
      dropdownMenu.classList.add("hidden");
    }
  });
});
