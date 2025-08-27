document.getElementById("loiForm").addEventListener("submit", function (event) {
  event.preventDefault();

  let maSP = document.getElementById("maSP").value;
  let tenSP = document.getElementById("tenSP").value;
  let soLuong = document.getElementById("soLuong").value;
  let lyDo = document.getElementById("lyDo").value;

  let table = document
    .getElementById("loiTable")
    .getElementsByTagName("tbody")[0];
  let newRow = table.insertRow();

  newRow.insertCell(0).textContent = maSP;
  newRow.insertCell(1).textContent = tenSP;
  newRow.insertCell(2).textContent = soLuong;
  newRow.insertCell(3).textContent = lyDo;

  // Reset form
  document.getElementById("loiForm").reset();
});
