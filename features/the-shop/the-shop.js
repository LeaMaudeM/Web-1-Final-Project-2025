"use strict"; // Love it ❤️
// Import the items from the items.js script.
import { ITEMS } from "../../constants/items.js";

let moneyEarned = Number(localStorage.getItem("moneyEarned")) || 0;

const moneyDisplay = document.querySelector("#moneyEarned");
moneyDisplay.textContent = Number(localStorage.getItem("moneyEarned")) || 0;

const shop = $("#shop");

function updateMoneyDisplay() {
  moneyDisplay.textContent = moneyEarned.toFixed(2);
  localStorage.setItem("moneyEarned", moneyEarned);
}

// Create the items DYNAMICALLY - Almost no HTML in the HTML file!
// Using strict.
ITEMS.forEach((itemData) => {
  const div = $("<div>").addClass("shop-item");

  const img = $("<img>")
    .attr("data-src", itemData.image)
    .addClass("item-image")
    .attr("alt", itemData.title);

  const info = $("<div>").addClass("item-info");
  const title = $("<div>").addClass("item-title").text(itemData.title);
  const desc = $("<div>").addClass("item-desc").text(itemData.description);
  info.append(title, desc);

  const bottom = $("<div>").addClass("item-bottom");
  const priceRating = $("<div>").addClass("price-rating");
  const price = $("<div>")
    .addClass("price")
    .text(`$${itemData.price.toFixed(2)}`);
  const rating = $("<div>")
    .addClass("rating")
    .text(`⭐ ${itemData.rating.rate}`);
  const reviews = $("<div>")
    .addClass("reviews")
    .text(`(${itemData.rating.count} reviews)`);
  priceRating.append(price, rating, reviews);

  const button = $("<button>")
    .addClass("purchase")
    .text("Buy")
    .data("price", itemData.price)
    .data("item", itemData);
  bottom.append(priceRating, button);

  div.append(img, info, bottom);
  shop.append(div);

  div.data({
    img: img,
    info: info,
  });
});

// I looked at Demo 25-Lazy-Loading to do the below!
// For the options object, I put all the thresholds needed, een if it not for the same elements.
// * Step 0.5: Create an options object
const options = {
  threshold: [0, 0.25, 0.75],
};

// * Step 1: Create the Intersection Observer
const observer = new IntersectionObserver((entries) => {
  // * Step 3: Make a callback function.
  entries.forEach((entry) => {
    // Avoid repetition.
    const target = $(entry.target);
    const img = target.data("img");
    const info = target.data("info");

    // For the image - When it ENTERS the viewport.
    if (entry.intersectionRatio > 0) {
      const src = img.attr("data-src");
      img.attr("src", src).addClass("loaded");
    }

    // For the product information - When it is 25% IN the viewport.
    if (entry.intersectionRatio >= 0.25) {
      info.addClass("visible");
    }

    // For the product information - When it is 75% OUT of the viewport.
    if (entry.intersectionRatio < 0.75) {
      info.removeClass("visible");
    }
  });
}, options);

$(".shop-item").each(function () {
  observer.observe(this);
});

// To go back to Main Menu
$("#go-back").on("click", () => {
  window.location.href = "../main-menu/main-menu.html";
});

$("#shop").on("click", ".purchase", function () {
  const price = $(this).data("price");
  const item = $(this).data("item");

  if (moneyEarned < price) {
    alert("❌ Not enough money!");
    return;
  }

  // Spend money
  moneyEarned -= price;
  updateMoneyDisplay();

  // Save to cart
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));

  alert(`✅ ${item.title} added to cart!`);
});
