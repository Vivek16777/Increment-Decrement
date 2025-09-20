let incbtn = document.getElementById("incbtn");
let decbtn = document.getElementById("decbtn");
let resetbtn = document.getElementById("rstbtn");
let count = document.getElementById("textContent");
let num = 0;
incbtn.onclick = function () {
  num++;
  document.getElementById("textContent").textContent = num;
};
decbtn.onclick = function () {
  num--;
  document.getElementById("textContent").textContent = num;
};
resetbtn.onclick = function () {
  num = 0;
  document.getElementById("textContent").textContent = num;
};
