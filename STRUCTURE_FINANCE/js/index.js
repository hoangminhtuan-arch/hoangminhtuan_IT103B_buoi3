document.addEventListener("DOMContentLoaded", () => {
  const currentUser = sessionStorage.getItem("currentUser");

  if (!currentUser) {
    window.location.href = "./login.html";
    return;
  }
});
//render du leu
let transactions = JSON.parse(localStorage.getItem("transactions")) || [
  { id: 1, content: "tiền phòng - đóng tiền phòng tháng 3", amount: 2000000 },
  { id: 2, content: "tiền xăng xe - đổ xăng 21/3", amount: 100000 },
  { id: 3, content: "tiền ăn - trà sữa", amount: 30000 },
  { id: 4, content: "tiền ăn - bánh mì", amount: 30000 },
  { id: 5, content: "tiền ăn - tiền nhậu", amount: 1000000 },
];
const saveToLocal = () => {
  localStorage.setItem("transactions", JSON.stringify(transactions));
};

const listElement = document.querySelector(".transaction-list");

const format = (number) => {
  return number.toLocaleString("vi-VN") + " VND";
};

const renderTransactions = () => {
  let transactionHtml = "";

  transactions.forEach((element) => {
    transactionHtml += `
      <li>
        ${element.id}. ${element.content}: ${format(element.amount)}
        <span onclick="handleDelete(${element.id})" class="delete">
          Xoá
        </span>
      </li>
    `;
  });
  listElement.innerHTML = transactionHtml;
};
renderTransactions();
saveToLocal();

document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.querySelector(".menu span:last-child");

  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem("currentUser");
    window.location.href = "./login.html";
  });
});
const user = JSON.parse(sessionStorage.getItem("currentUser"));
document.querySelector(".right p").textContent = user.email;
