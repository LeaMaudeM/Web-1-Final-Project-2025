const moneyDisplay = document.querySelector("#moneyEarned");
moneyDisplay.textContent = Number(localStorage.getItem("moneyEarned")) || 0;
