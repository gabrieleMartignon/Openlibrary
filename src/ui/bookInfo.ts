import { isFavorite, toggleFavorite } from "../state/favorites";
import type { Work } from "../types/openLibrary";

const coverStyle =
  "w-full h-full object-cover transition-transform ease-out duration-500 group-hover:scale-110";
const noCoverStyle =
  "w-full h-full flex justify-center items-center text-accent text-5xl";

const actionStyle =
  "p-1 flex text-accent text-xl cursor-pointer hover:scale-120 transition-all ease-in-out duration-150";

// se manca la copertina metto un'icona
export function createCover(work: Work): HTMLElement {
  if (!work.cover_id) {
    const noCover = document.createElement("div");
    noCover.className = noCoverStyle;
    const icon = document.createElement("iconify-icon");
    icon.setAttribute("icon", "ph:book");
    icon.setAttribute("aria-hidden", "true");
    noCover.append(icon);
    return noCover;
  }

  const cover = document.createElement("img");
  cover.className = coverStyle;
  cover.src = `https://covers.openlibrary.org/b/id/${work.cover_id}-L.jpg`;
  cover.alt = `Copertina di ${work.title}`;
  return cover;
}

function updateStar(button: HTMLButtonElement, work: Work): void {
  const favorite = isFavorite(work);
  button
    .querySelector("iconify-icon")
    ?.setAttribute("icon", favorite ? "ph:star-fill" : "ph:star");
  button.setAttribute(
    "aria-label",
    favorite ? "Togli dai preferiti" : "Aggiungi ai preferiti",
  );
}

export function createFavoriteButton(work: Work): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = actionStyle;
  button.dataset.key = work.key;
  const icon = document.createElement("iconify-icon");
  icon.setAttribute("aria-hidden", "true");
  button.append(icon);

  updateStar(button, work);

  button.addEventListener("click", (e) => {
    e.stopPropagation(); // se no si apre la modale
    toggleFavorite(work);
    // lo stesso libro può avere due stelle: nella card e nella modale
    document
      .querySelectorAll<HTMLButtonElement>(`button[data-key="${work.key}"]`)
      .forEach((star) => updateStar(star, work));
  });
  return button;
}

export function createBookLink(work: Work): HTMLAnchorElement {
  const link = document.createElement("a");
  link.className = actionStyle;
  link.href = `https://openlibrary.org${work.key}`;
  link.target = "_blank";
  link.rel = "noopener";
  link.setAttribute("aria-label", `Apri ${work.title} su Open Library`);
  const icon = document.createElement("iconify-icon");
  icon.setAttribute("icon", "ph:arrow-up-right");
  icon.setAttribute("aria-hidden", "true");
  link.append(icon);
  link.addEventListener("click", (e) => e.stopPropagation());
  return link;
}

export function getAuthorNames(work: Work): string {
  return (
    work.authors.map((author) => author.name).join(", ") || "Autore sconosciuto"
  );
}
