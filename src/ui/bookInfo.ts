import { isFavorite, toggleFavorite } from "../state/favorites";
import type { Work } from "../types/openLibrary";

const coverStyle =
  "w-full h-full object-cover transition-transform ease-out duration-500 group-hover:scale-110";
const noCoverStyle =
  "w-full h-full flex justify-center items-center text-accent text-5xl";

const actionStyle =
  "p-1 flex text-accent text-xl cursor-pointer hover:scale-120 transition-all ease-in-out duration-150";


  // Factory Pattern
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
  cover.alt = `Cover of ${work.title}`;
  return cover;
}

function updateStar(button: HTMLButtonElement, work: Work): void {
  const favorite = isFavorite(work);
  button
    .querySelector("iconify-icon")
    ?.setAttribute("icon", favorite ? "ph:star-fill" : "ph:star");
  button.setAttribute(
    "aria-label",
    favorite ? "Remove from favourites" : "Add to favourites",
  );
}

export function createFavoriteButton(work: Work): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = actionStyle;
  const icon = document.createElement("iconify-icon");
  icon.setAttribute("aria-hidden", "true");
  button.append(icon);

  updateStar(button, work);

  button.addEventListener("click", () => {
    toggleFavorite(work);
    updateStar(button, work);
  });
  return button;
}

export function createBookLink(work: Work): HTMLAnchorElement {
  const link = document.createElement("a");
  link.className = actionStyle;
  link.href = `https://openlibrary.org${work.key}`;
  link.target = "_blank";
  link.rel = "noopener";
  link.setAttribute("aria-label", `Open ${work.title} on Open Library`);
  const icon = document.createElement("iconify-icon");
  icon.setAttribute("icon", "ph:arrow-up-right");
  icon.setAttribute("aria-hidden", "true");
  link.append(icon);
  return link;
}

export function getAuthorNames(work: Work): string {
  if (work.authors.length === 0) return "Unknown author";
  return work.authors.map((author) => author.name).join(", ");
}
