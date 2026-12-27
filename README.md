<div align="center">

<img src="src/assets/images/open-book.svg" alt="Open Library Search logo" width="200" />

# Open Library Search

Search books by category, read a short preview and save your favourites.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white)

**[Live demo](https://openlibrary-nu.vercel.app)**

<img src="docs/search.png" alt="Search results for the fantasy category" width="800" />

</div>

## Table of contents

- [About](#about)
- [Features](#features)
- [Screenshots](#screenshots)
- [Getting started](#getting-started)
- [Tests](#tests)
- [Project structure](#project-structure)
- [Author](#author)

## About

Open Library Search is a web app that uses the free [Open Library API](https://openlibrary.org/developers/api).
Type a category, like *fantasy* or *history*, and browse the books that belong to it.

It is written in TypeScript without any framework.

## Features

- **Search by category**, with suggestions while you type
- **Book cards** with cover, title, authors and a preview of the description
- **Pagination**, 6 books per page and up to 30 books per category
- **Favourites**, saved in the browser with `localStorage`
- **Shuffle**, to open a random category
- **Shareable url**: category and page are restored when you reload
- **Responsive layout**, from mobile to desktop

## Screenshots

| Favourites | Mobile |
| :---: | :---: |
| <img src="docs/favourites.png" alt="List of favourite books" width="560" /> | <img src="docs/mobile.png" alt="Mobile layout" width="180" /> |

## Getting started

You need [Node.js](https://nodejs.org/) 22.12 or later.

```bash
git clone https://github.com/gabrieleMartignon/Openlibrary.git
cd Openlibrary
npm install
npm run dev
```

Then open <http://localhost:5173>. No API key is needed.

| Command | What it does |
| --- | --- |
| `npm run dev` | starts the development server |
| `npm run build` | checks the types and creates the production build in `dist` |
| `npm run preview` | shows the production build locally |
| `npm test` | runs the tests |

## Tests

The tests use [Vitest](https://vitest.dev/) and cover the data logic:

- reading the description, which the API can return as a string, as an object or not at all
- adding and removing favourites
- calculating the number of pages

The API calls are mocked, so the tests also work offline.

## Project structure

```
src
├── api      calls to Open Library
├── assets   images
├── data     list of the suggested categories
├── state    app state and favourites
├── types    types of the API responses
├── ui       cards, dropdown and pagination
└── main.ts  event listeners and app start
tests        unit tests
```

# Author

**Gabriele Martignon** | FullStack Web & Web3 Developer

-  [LinkedIn](https://www.linkedin.com/in/gabrielemartignon)
-  [Email](gabrielemartignon@gmail.com)
-  [GitHub](https://github.com/gabrieleMartignon)



## Credits

Book data and covers by [Open Library](https://openlibrary.org/), icons by [Phosphor](https://phosphoricons.com/) through [Iconify](https://iconify.design/).
