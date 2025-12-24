/**
 * A function to get the money earned from localStorage.
 * @returns {number} The amount of money earned.
 */

export function getMoney() {
  return Number(localStorage.getItem("moneyEarned")) || 0;
}

/**
 * A function to set the money earned in localStorage.
 * @param {number} amount
 */

export function setMoney(amount) {
  localStorage.setItem("moneyEarned", amount);
}
