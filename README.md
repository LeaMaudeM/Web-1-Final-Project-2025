# The Interactive Chronicles

## Project Description

The Interactive Chronicles is a small world of browser mini-games for one or two players who want something quick and fun to play, with nothing to install and no account to create.

With The Interactive Chronicles you can:

- **Pick your characters**: each player types in a name, and the character is loaded live from [PokéAPI](https://pokeapi.co/)
- **Explore the village**: the main menu is a small village with three houses, each leading to a different place
- **Play Bake or Be Baked**: a two-player cookie game where you bake, smack and consume your way to the most cookies
- **Play Absolute Monopoly**: a candy-factory tycoon game. Buy raw ingredients, set your price, keep up with public demand, build factories and unlock achievements
- **Shop**: spend the coins you've earned on items in The Shop
- **Pick up where you left off**: your coins, characters and progress are saved in the browser

## Context

The Interactive Chronicles is my final project for Web Programming I, in the Computer Science program at John Abbott College (Fall 2025). It was a solo project: I did everything, from the Figma designs to the code.

## Purpose

The goal was to bring together everything we learned during the semester in one site: working with the DOM, organizing a multi-page project, fetching data from a public API, saving state in the browser, and designing the interface before coding it.

## How it's built

- **HTML, CSS and JavaScript** (ES modules), plus **jQuery** in the shop
- **[PokéAPI](https://pokeapi.co/)** for the characters, using `fetch` with `async`/`await` and error handling, so the game keeps working even if the API fails
- **localStorage** to keep coins, characters and the active player between pages and visits
- Shop items adapted from the [Fake Store API](https://fakestoreapi.com/) data format
- Designed first in **Figma**: [see the designs](https://www.figma.com/design/7EYSPxN6atjigAExgZU9ro/Web-1-Designs-%E2%80%93-December-2025?node-id=1-1019&p=f&t=8VoXWOPzJDp4DsmM-0)

## Running it locally

The project uses JavaScript modules, so it has to be served by a local server (opening `index.html` directly won't work).

1. Clone the repository
2. Open the folder in VS Code
3. Right-click `index.html` and choose **Open with Live Server** (Live Server extension)

## Repository structure

Each part of the game is its own feature folder, with its own HTML, CSS and JavaScript.

- `features/character-selection/`: pick characters (PokéAPI)
- `features/main-menu/`: the village with the three houses
- `features/cookie-clicker/`: Bake or Be Baked
- `features/absolute-monopoly/`: the candy-factory tycoon game
- `features/the-shop/`: spend your coins
- `services/`: API calls
- `utils/`: shared helpers (money, sorting, back button)
- `constants/`: players and shop items
- `public/`: images (backgrounds, houses, characters)

## What I'd improve next

- More mini-games, and more ways to use what you buy in the shop
- Better balancing of the money earned in each game
- More optimization.
