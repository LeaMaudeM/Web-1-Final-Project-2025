import { PLAYER_ONE, PLAYER_TWO } from "../../constants/players.js";
import { fetchCharacters } from "../../services/character-api.js";
import { sortCharactersByName } from "../../utils/characters-sorters.js";

const p1Front = document.querySelector("#p1Front");
const p2Front = document.querySelector("#p2Front");

const form = document.querySelector("#character-form");

const error = document.querySelector(".error");

const slotFlips = document.querySelectorAll(".slot-flip");

const setupForms = document.querySelectorAll(".player-setup");

let p1SelectedName = "";
let p2SelectedName = "";

let p1Selected = null;
let p2Selected = null;

p1Front.style.backgroundImage = "";
p1Front.style.backgroundSize = "cover";
p1Front.style.backgroundPosition = "center";

p2Front.style.backgroundImage = "";
p2Front.style.backgroundSize = "cover";
p2Front.style.backgroundPosition = "center";

function loadSavedCharacters() {
  const savedP1 = JSON.parse(localStorage.getItem("p1Character"));
  const savedP2 = JSON.parse(localStorage.getItem("p2Character"));

  if (savedP1) {
    p1SelectedName = savedP1.name;
    p1Front.style.backgroundImage = `url('${savedP1.img}')`;
    p1Front.style.backgroundSize = "cover";

    let nameTag = p1Front.querySelector(".character-name");
    if (!nameTag) {
      nameTag = document.createElement("div");
      nameTag.className = "character-name";
      p1Front.appendChild(nameTag);
    }
    nameTag.textContent = savedP1.name;
  }

  if (savedP2) {
    p2SelectedName = savedP2.name;
    p2Front.style.backgroundImage = `url('${savedP2.img}')`;
    p2Front.style.backgroundSize = "cover";

    let nameTag = p2Front.querySelector(".character-name");
    if (!nameTag) {
      nameTag = document.createElement("div");
      nameTag.className = "character-name";
      p2Front.appendChild(nameTag);
    }
    nameTag.textContent = savedP2.name;
  }
}

loadSavedCharacters();

/**
 * Logic to dynamically display cute lil guys
 */
function renderCharacter(character) {
  return `
    <div class="card">
      <img src="${character.sprites.front_default}" class="avatar"></img>
      <div class="name">${character.name}</div>
    </div>
  `;
}

const characters = [
  "ditto",
  "pikachu",
  "bulbasaur",
  "charmander",
  "squirtle",
  "eevee",
  "jigglypuff",
  "meowth",
  "snorlax",
  "togepi",
  "magikarp",
  "mewtwo",
  "lapras",
  "gengar",
  "psyduck",
  "vulpix",
  "abra",
  "growlithe",
  "pidgey",
  "zubat",
  "onix",
  "cubone",
  "machop",
  "gastly",
];

function renderPage() {
  characters.forEach(async (character) => {
    const mySon = await fetchCharacters(character);
    const html = renderCharacter(mySon);
    document
      .querySelector(".character-grid")
      .insertAdjacentHTML("beforeend", html);
  });
}

sortCharactersByName(characters);
renderPage();

document.querySelector(".character-grid").addEventListener("click", (event) => {
  // Checks where the user clicked in the grid.
  // Looked online for this one. 😊
  const character = event.target.closest(".card");

  const currentSelector = document.querySelector(
    'input[name="playerSlot"]:checked'
  ).value;

  const characterName = character.querySelector(".name").textContent;
  const characterImage = character.querySelector(".avatar").src;

  error.textContent = "";

  if (currentSelector === "P1") {
    if (p1Selected) {
      p1Selected.style.background = "";
    }
    if (characterName === p2SelectedName) {
      error.textContent =
        "Player 2 already has this character! Choose another one 😎";
      return;
    }

    // To following 3 lines are used to put the character image in the player slot when chosen.
    p1Front.style.backgroundImage = `url('${characterImage}')`;
    p1Front.style.backgroundSize = "cover";
    p1Front.style.backgroundPosition = "center";

    character.style.background = "#e3b59c";

    p1Selected = character;
    p1SelectedName = characterName;

    localStorage.setItem(
      "p1Character",
      JSON.stringify({
        name: characterName,
        img: characterImage,
      })
    );
  } else if (currentSelector === "P2") {
    if (p2Selected) {
      p2Selected.style.background = "";
    }
    if (characterName === p1SelectedName) {
      error.textContent =
        "Player 1 already has this character! Choose another one 😎";
      return;
    }

    p2Front.style.backgroundImage = `url('${characterImage}')`;
    p2Front.style.backgroundSize = "cover";
    p2Front.style.backgroundPosition = "center";

    character.style.background = "#98b4d8";

    p2Selected = character;
    p2SelectedName = characterName;

    localStorage.setItem(
      "p2Character",
      JSON.stringify({
        name: characterName,
        img: characterImage,
      })
    );
  }

  const frontElement = currentSelector === "P1" ? p1Front : p2Front;
  let nameTag = frontElement.querySelector(".character-name");

  if (!nameTag) {
    nameTag = document.createElement("div");
    nameTag.className = "character-name";
    frontElement.appendChild(nameTag);
  }

  nameTag.textContent = characterName;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  error.textContent = "";

  if (p1SelectedName === "" && p2SelectedName === "") {
    error.textContent =
      "Please select a character for your player before starting playing! 🎮";
    return;
  }

  const p1AgeInput = document.querySelector("#p1Age");
  const p2AgeInput = document.querySelector("#p2Age");

  const p1Age = Number(p1AgeInput?.value || 0);
  const p2Age = Number(p2AgeInput?.value || 0);

  const selectedPlayer = document.querySelector(
    'input[name="playerSlot"]:checked'
  ).value;

  if (selectedPlayer === "P1") {
    if (p1Age < 16) {
      error.textContent = "Player 1 must be at least 16 years old! 🚫";
      return;
    }

    const p1Form = document.querySelector("#p1Slot .player-setup");

    const playerOneData = {
      name:
        p1SelectedName ||
        p1Form.querySelector('input[name="playerIdentifier"]').value ||
        PLAYER_ONE.playerIdentifier,
      img: p1Front.style.backgroundImage
        .replace(/^url\(["']?/, "")
        .replace(/["']?\)$/, ""),
      stats: {
        resilience: Number(
          p1Form.querySelector('input[name="resilience"]').value
        ),
        exhaustion: Number(
          p1Form.querySelector('input[name="exhaustion"]').value
        ),
        defense: Number(p1Form.querySelector('input[name="defense"]').value),
      },
      identifier:
        p1Form.querySelector('input[name="playerIdentifier"]').value ||
        PLAYER_ONE.playerIdentifier,
      age: p1Age,
    };

    localStorage.setItem("activePlayer", JSON.stringify(playerOneData));
  } else if (selectedPlayer === "P2") {
    if (p2Age < 16) {
      error.textContent = "Guest must be at least 16 years old! 🚫";
      return;
    }

    const p2Form = document.querySelector("#p2Slot .player-setup");

    const playerTwoData = {
      name:
        p2SelectedName ||
        p2Form.querySelector('input[name="playerIdentifier"]').value ||
        "Guest",
      img: p2Front.style.backgroundImage
        .replace(/^url\(["']?/, "")
        .replace(/["']?\)$/, ""),
      stats: {
        resilience: Number(
          p2Form.querySelector('input[name="resilience"]').value
        ),
        exhaustion: Number(
          p2Form.querySelector('input[name="exhaustion"]').value
        ),
        defense: Number(p2Form.querySelector('input[name="defense"]').value),
      },
      identifier:
        p2Form.querySelector('input[name="playerIdentifier"]').value || "Guest",
      age: p2Age,
    };

    localStorage.setItem("activePlayer", JSON.stringify(playerTwoData));
  }

  console.log("Starting game with selected character(s)...");
  window.location.href = "../main-menu/main-menu.html";
});

slotFlips.forEach((flip) => {
  flip.addEventListener("click", (event) => {
    if (event.target.tagName === "INPUT" || event.target.tagName === "SELECT")
      return;
    flip.classList.toggle("flipped");
  });
});

setupForms.forEach((form, index) => {
  const player = index === 0 ? PLAYER_ONE : PLAYER_TWO;
  form.addEventListener("input", (event) => {
    const { name, value } = event.target;
    if (name in player.stats) {
      player.stats[name] = Number(value);
    } else if (name === "playerIdentifier") {
      player.playerIdentifier = value;
    } else if (name === "age") {
      player.age = Number(value);
    }
  });
});

setupForms.forEach((form) => {
  form.addEventListener("click", (event) => {
    event.stopPropagation();
  });
});
