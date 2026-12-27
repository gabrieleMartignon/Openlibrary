import { bookImgTag, booksContainer, pagination } from "./tags";
import { getBookDetails } from "../api/bookDetails";
import {
  createBookLink,
  createCover,
  createFavoriteButton,
  getAuthorNames,
} from "./bookInfo";
import { openBookModal } from "./bookModal";
import type { stateType } from "../state/state";
import type { Work } from "../types/openLibrary";

export const booksPerPage = 6;
let loadingId = 0;

const cardStyle =
  "w-full max-w-md h-58 md:w-80 md:h-60 xl:w-88 2xl:w-100 group z-10 border border-line rounded-lg overflow-hidden flex bg-surface shadow-sm cursor-pointer hover:border-accent hover:shadow-lg scale-100 opacity-100 starting:scale-90 starting:opacity-0 transition-all ease-out duration-500";

export default function updateLoaderState(state: stateType) {
  switch (state.container) {
    case "Loading":
      loadingId++;
      booksContainer.replaceChildren();
      pagination.classList.add("invisible");
      bookImgTag?.classList.add("animate-fast-pulse");
      break;
    case "Error":
      bookImgTag?.classList.remove("animate-fast-pulse");
      booksContainer.textContent = "Caricamento fallito";
      break;
    case "Success":
      bookImgTag?.classList.remove("animate-fast-pulse");
      bookImgTag?.classList.add("opacity-20");
      break;
  }
}

// la descrizione arriva dopo, con un'altra chiamata
async function fillDescription(
  description: HTMLParagraphElement,
  work: Work,
): Promise<void> {
  try {
    const details = await getBookDetails(work);
    description.textContent = details.description;
  } catch (e: unknown) {
    console.error(e);
  }
}

function createCard(work: Work): HTMLElement {
  const card = document.createElement("article");
  card.className = cardStyle;
  card.addEventListener("click", () => openBookModal(work));

  const coverBox = document.createElement("div");
  coverBox.className = "w-2/5 h-full shrink-0 overflow-hidden bg-accent-soft";
  coverBox.append(createCover(work));

  const title = document.createElement("h2");
  title.className = "text-base font-bold";
  const titleButton = document.createElement("button");
  titleButton.type = "button";
  titleButton.className = "text-left cursor-pointer";
  const titleText = document.createElement("span");
  titleText.className = "line-clamp-2";
  titleText.textContent = work.title;
  titleButton.append(titleText);
  title.append(titleButton);

  const authors = document.createElement("p");
  authors.className = "text-sm text-ink-muted line-clamp-1";
  authors.textContent = getAuthorNames(work);

  const description = document.createElement("p");
  description.className = "text-sm line-clamp-3";
  fillDescription(description, work);

  const actions = document.createElement("div");
  actions.className = "mt-auto flex justify-end gap-2";
  actions.append(createFavoriteButton(work), createBookLink(work));

  const info = document.createElement("div");
  info.className = "grow flex flex-col gap-2 p-4 pb-2 min-w-0 wrap-break-word";
  info.append(title, authors, description, actions);

  card.append(coverBox, info);
  return card;
}

// aspetta che le copertine siano caricate
async function waitForCovers(cards: HTMLElement[]): Promise<void> {
  const covers = cards.flatMap((card) => [...card.querySelectorAll("img")]);
  await Promise.allSettled(covers.map((cover) => cover.decode()));
}

export async function updateBooks(state: stateType): Promise<void> {
  const works = state.fetchedData?.works ?? [];
  if (works.length === 0) {
    updateLoaderState({ container: "Success" });
    booksContainer.textContent =
      state.view === "favorites"
        ? "Non hai ancora libri nei preferiti"
        : "Nessun libro trovato";
    return;
  }

  const start = ((state.page ?? 1) - 1) * booksPerPage;
  const cards = works
    .slice(start, start + booksPerPage)
    .map((work) => createCard(work));

  const currentId = loadingId;
  await waitForCovers(cards);
  // è partita un'altra ricerca, queste card non servono più
  if (currentId !== loadingId) return;

  updateLoaderState({ container: "Success" });
  booksContainer.replaceChildren(...cards);
}
