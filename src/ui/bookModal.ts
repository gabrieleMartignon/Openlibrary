import { bookModal, bookModalActions, bookModalContent } from "./tags";
import { createBookLink, createCover, createFavoriteButton, getAuthorNames } from "./bookInfo";
import { getBookDetails } from "../api/bookDetails";
import type { Work } from "../types/openLibrary";

function createText(tag: string, className: string, text: string): HTMLElement {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

async function fillDescription(
  description: HTMLElement,
  work: Work,
): Promise<void> {
  try {
    const details = await getBookDetails(work);
    description.textContent =
      details.description || "Descrizione non disponibile";
  } catch (e: unknown) {
    description.textContent = "Non è stato possibile caricare la descrizione";
    console.error(e);
  }
}

export function openBookModal(work: Work): void {
  const coverBox = document.createElement("div");
  coverBox.className =
    "w-32 h-48 mx-auto md:mx-0 xl:w-40 xl:h-60 shrink-0 rounded-lg overflow-hidden bg-accent-soft shadow-lg";
  coverBox.append(createCover(work));

  const title = createText("h2", "text-xl md:text-2xl font-bold", work.title);
  title.id = "bookModalTitle";
  const authors = createText("p", "text-base text-ink-muted", getAuthorNames(work));

  const year = work.first_publish_year ?? "anno sconosciuto";
  const publication = createText(
    "p",
    "text-sm text-ink-muted",
    `Prima pubblicazione: ${year} · Edizioni: ${work.edition_count}`,
  );

  const description = createText(
    "p",
    "text-base leading-relaxed whitespace-pre-line",
    "Caricamento descrizione...",
  );
  fillDescription(description, work);

  const info = document.createElement("div");
  info.className = "flex flex-col gap-4 min-w-0 max-w-3xl wrap-break-word";
  info.append(title, authors, publication, description);

  bookModalActions.replaceChildren(createFavoriteButton(work), createBookLink(work));
  bookModalContent.replaceChildren(coverBox, info);
  bookModal.showModal();
  bookModalContent.scrollTop = 0;
}
