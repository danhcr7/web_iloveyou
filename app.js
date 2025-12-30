let btn1 = document.querySelector(".btn-1");
let btn2 = document.querySelector(".btn-2");
let result = document.querySelector(".result");
// Xây dựng hàm xử lý cho 2 nút:
const choGoi1 = () => {
  setTimeout(() => {
    result.innerHTML = "Anh yêu em";
  }, 3000);
};
btn1.addEventListener("click", choGoi1);
const choGoi2 = () => {
  setInterval(() => {
    result.innerHTML = "Anh ghét em";
  }, 3000);
};
btn2.addEventListener("click", choGoi2);
