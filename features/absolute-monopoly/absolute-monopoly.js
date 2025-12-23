// For Absolute Monopoly
// Game State
let startingFunds = 0;
let startingInventory = 0;
let startingPublicDemand = 100;
let startingPricePerItem = 0.1;
let startingRawMaterial = 100;
let unitsBought = 0;
let margin = 0.1; // Profit per item.
let factory = 0;
let factoryCost = (50).toFixed(2);

// Achievements
let reached100Dollars = false;
let reached500Dollars = false;
let reached1000Dollars = false;
let reached10000Dollars = false;

let made10Candies = false;
let made50Candies = false;
let made100Candies = false;
let made1000Candies = false;
let made10000Candies = false;

let buildOneFactory = false;
let buildFiveFactory = false;
let buildTenFactory = false;

// DOM Elements
const funds = document.querySelector("#funds");
const inventory = document.querySelector("#inventory");
const publicDemand = document.querySelector("#demand");
const pricePerItem = document.querySelector("#price");
const rawMaterial = document.querySelector("#cacao");
const factories = document.querySelector("#factory");

const makeItemBtn = document.querySelector(".make-item-btn");
const raisePriceBtn = document.querySelector(".raise-price-btn");
const lowerPriceBtn = document.querySelector(".lower-price-btn");
const purchaseMaterialBtn = document.querySelector(".purchase-RawMaterial-btn");
const purchaseFactoryBtn = document.querySelector(".purchase-Factory-btn");
const message = document.querySelector(".speech-bubble");

const activePlayer = JSON.parse(localStorage.getItem("activePlayer"));
const npcAvatar = document.querySelector(".npc-avatar");

const avatar = document.querySelector(".player-card .avatar");
const playerName = document.querySelector(".player-card h2");
const statsList = document.querySelector(".player-card .stats ul");

let moneyActive = true;
let moneyEarned = Number(localStorage.getItem("moneyEarned")) || 0;

const moneyDisplay = document.querySelector("#moneyEarned");
moneyDisplay.textContent = Number(localStorage.getItem("moneyEarned")) || 0;

// MOVE AFTERWARDS
let spellList = [];

// To fetch all spells from the DnD 5e API.
async function loadSpells() {
  try {
    const response = await fetch("https://www.dnd5eapi.co/api/spells");
    const data = await response.json();
    spellList = data.results;
    console.log("Spells loaded:", spellList.length);
  } catch (error) {
    console.error("Error loading spells:", error);
  }
}

loadSpells();

// To choose a random spell from the loaded spells.
function getRandomSpell() {
  if (spellList.length === 0) {
    return;
  }

  // Pick a random spell using Math.random()
  const randomIndex = Math.floor(Math.random() * spellList.length);
  const spell = spellList[randomIndex];

  showMessage(`Spell of the moment: ${spell.name}`);
}

if (activePlayer) {
  avatar.style.backgroundImage = `url(${activePlayer.img})`;
  avatar.style.backgroundSize = "cover";
  avatar.style.backgroundPosition = "center";
  playerName.textContent = activePlayer.identifier || activePlayer.name;

  const stats = [
    `Resilience: ${activePlayer.stats.resilience}`,
    `Exhaustion: ${activePlayer.stats.exhaustion}`,
    `Defense: ${activePlayer.stats.defense}`,
  ];

  while (statsList.firstChild) {
    statsList.removeChild(statsList.firstChild);
  }

  stats.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    statsList.appendChild(li);
  });
}

npcAvatar.style.backgroundImage = `url(../../public/Backgrounds/WizardImage.png)`;
npcAvatar.style.backgroundSize = "cover";
npcAvatar.style.backgroundPosition = "center";

function updateEarnedMoney() {
  moneyDisplay.textContent = moneyEarned;
  localStorage.setItem("moneyEarned", moneyEarned);
}

// .toFixed(2) is used to keep only two decimals.
function updateStats() {
  funds.textContent = `Available Funds: $ ${startingFunds.toFixed(2)}`;
  inventory.textContent = `Unsold Inventory: ${startingInventory}`;
  publicDemand.textContent = `Public Demand: ${startingPublicDemand.toFixed(
    2
  )}%`;
  pricePerItem.textContent = `Price Per Item: $ ${startingPricePerItem.toFixed(
    2
  )}`;
  rawMaterial.textContent = `Remaining Raw Ingredient: ${startingRawMaterial}`;
  factories.textContent = `Factories: ${factory}`;
  const cost = (20 + unitsBought * 5).toFixed(2);
  purchaseMaterialBtn.value = `Purchase ($ ${cost})`;
  purchaseFactoryBtn.value = `Purchase ($ ${factoryCost})`;
}

function updatePublicDemand() {
  const startingPrice = 0.1; // This is the reference price!
  const priceStretchPro = 50;
  const inventoryStretchPro = 0.5;
  // I made up a formula to make the public demand responsive and change dynamically depending of the game state.
  startingPublicDemand =
    100 -
    (startingPricePerItem - startingPrice) * priceStretchPro +
    startingInventory * inventoryStretchPro;
}

function makeItem() {
  if (startingRawMaterial > 0) {
    startingInventory++;
    startingRawMaterial--;
    updateStats();

    if (!made10Candies && startingInventory >= 10) {
      made10Candies = true;
      showMessage("First 10 candies made!🎉");
      setTimeout(() => {
        getRandomSpell();
      }, 2500);
    }
    if (!made50Candies && startingInventory >= 50) {
      made50Candies = true;
      showMessage("50 candies produced! No time to give up!💪");
      setTimeout(() => {
        getRandomSpell();
      }, 2500);
    }
    if (!made100Candies && startingInventory >= 100) {
      made100Candies = true;
      showMessage("100 candies created! You're thriving WOW!🏆");
      setTimeout(() => {
        getRandomSpell();
      }, 2500);
    }
    if (!made1000Candies && startingInventory >= 1000) {
      made1000Candies = true;
      showMessage("1000 candies! Hey, you're unstoppable🚀");
      setTimeout(() => {
        getRandomSpell();
      }, 2500);
    }
    if (!made10000Candies && startingInventory >= 10000) {
      made10000Candies = true;
      showMessage("👑 10,000 candies! You officially own the market!");
      setTimeout(() => {
        getRandomSpell();
      }, 2500);
    }
  }
}

function lowerPrice() {
  if (startingPricePerItem <= 0.01) {
    showMessage("Hey there! You can't lower the price below $0.");
    return;
  }
  startingPricePerItem -= 0.01;
  updatePublicDemand();
  updateStats();
}

function raisePrice() {
  startingPricePerItem += 0.01;
  updatePublicDemand();
  updateStats();
}

function purchaseRawIngredient() {
  const cost = 20 + unitsBought * 5;
  if (startingFunds < cost) {
    showMessage("You don't have enough funds to buy raw ingredients!");
    return;
  }

  if (startingFunds >= cost) {
    startingFunds -= cost;
    unitsBought++;
    startingRawMaterial += 100;
    updateStats();
  }
}

// Copy pasted from the OG Universal Paperclips game and modified afterwards.
function sellCandies() {
  if (startingInventory > 0) {
    updatePublicDemand();

    const itemsSold = Math.min(
      startingInventory,
      Math.floor(startingInventory * (startingPublicDemand / 100))
    );

    const transaction = itemsSold * startingPricePerItem;

    startingFunds += transaction;
    startingInventory -= itemsSold;

    if (moneyActive && itemsSold > 0) {
      moneyEarned += Math.floor(transaction);
      updateEarnedMoney();
    }

    updateStats();

    if (!reached100Dollars && startingFunds >= 100) {
      reached100Dollars = true;
      showMessage("You have reached $100! Great start !!💰");

      if (moneyActive) {
        moneyEarned += 1;
        updateEarnedMoney();
      }

      setTimeout(() => {
        getRandomSpell();
      }, 2500);
    }
    if (!reached500Dollars && startingFunds >= 500) {
      reached500Dollars = true;
      showMessage("$500 earned! Business is thriving !🔥");

      if (moneyActive) {
        moneyEarned += 5;
        updateEarnedMoney();
      }

      setTimeout(() => {
        getRandomSpell();
      }, 2500);
    }
    if (!reached1000Dollars && startingFunds >= 1000) {
      reached1000Dollars = true;
      showMessage("$1000 ! You are now an industrial master! 👩‍🏭");

      if (moneyActive) {
        moneyEarned += 10;
        updateEarnedMoney();
      }

      setTimeout(() => {
        getRandomSpell();
      }, 2500);
    }
    if (!reached10000Dollars && startingFunds >= 10000) {
      reached10000Dollars = true;
      showMessage("👑 $10 000 ! You are an ABSOLUTE MONOPOLY!");

      if (moneyActive) {
        moneyEarned += 20;
        updateEarnedMoney();
      }

      setTimeout(() => {
        getRandomSpell();
      }, 2500);
    }
  }
}

function buyFactory() {
  if (startingFunds < factoryCost) {
    showMessage(
      "You can't afford a factory yet! Still some manual work to do :)"
    );
    return;
  }

  if (startingFunds >= factoryCost) {
    startingFunds -= factoryCost;
    factory++;
    factoryCost = Math.floor(factoryCost * 1.15).toFixed(2);
    updateStats();

    if (!buildOneFactory && factory >= 1) {
      buildOneFactory = true;
      showMessage("🏭 Your first factory is up and running!");

      if (moneyActive) {
        moneyEarned += 1;
        updateEarnedMoney();
      }

      setTimeout(() => {
        getRandomSpell();
      }, 2500);
    }
    if (!buildFiveFactory && factory >= 5) {
      buildOneFactory = true;
      showMessage("Five factories producing nonstop! ⚙️");

      if (moneyActive) {
        moneyEarned += 5;
        updateEarnedMoney();
      }

      setTimeout(() => {
        getRandomSpell();
      }, 2500);
    }
    if (!buildTenFactory && factory >= 10) {
      buildOneFactory = true;
      showMessage("Ten factories! You’re an empire now! 🚨");

      if (moneyActive) {
        moneyEarned += 10;
        updateEarnedMoney();
      }

      setTimeout(() => {
        getRandomSpell();
      }, 2500);
    }
  }
}

function showMessage(text) {
  message.textContent = text;
  // This makes it disappears after 2.5 seconds!!
  setTimeout(() => {
    message.textContent =
      "I'll be there to guide you through mistakes & good moves!";
  }, 5000);
}

// The following are used to AUTOMATICALLY sell and create items (with the factories!) --> Really wanted to make my game look like the OG game! ;)
// Sell candies every 3 seconds.
setInterval(() => {
  sellCandies();
}, 2000);

setInterval(() => {
  if (factory > 0 && startingRawMaterial > 0) {
    const itemsProduced = Math.min(startingRawMaterial, factory * 10);
    startingInventory += itemsProduced;
    startingRawMaterial -= itemsProduced;
    updateStats();
  }
}, 1500);

// Event listeners!
makeItemBtn.addEventListener("click", makeItem);
lowerPriceBtn.addEventListener("click", lowerPrice);
raisePriceBtn.addEventListener("click", raisePrice);
purchaseMaterialBtn.addEventListener("click", purchaseRawIngredient);
purchaseFactoryBtn.addEventListener("click", buyFactory);

updateStats();

// To go back to Main Menu
$("#go-back").on("click", () => {
  window.location.href = "../main-menu/main-menu.html";
});
