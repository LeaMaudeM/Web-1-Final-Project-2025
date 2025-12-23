export function getMoney() {
  return Number(localStorage.getItem("moneyEarned")) || 0;
}

export function setMoney(amount) {
  localStorage.setItem("moneyEarned", amount);
}
