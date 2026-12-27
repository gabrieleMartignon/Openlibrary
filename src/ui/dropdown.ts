import { input, ul } from "./tags";
import type { Category } from "../data/subjects";
import { getSearchedCategory } from "../api/books";

const liTagStyle =
  "flex items-center gap-2 active:scale-90 hover:bg-accent-soft px-7 py-1 mx-2 my-1 cursor-pointer rounded-md h-full focus:bg-accent-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent transition-all ease-in-out duration-150";

export function buildDropdown(filteredSubjects: Category[]): void {
  const liList: HTMLLIElement[] = [];

  filteredSubjects.forEach((subject) => {
    const injectedLi = document.createElement("li");
    injectedLi.className = liTagStyle;
    injectedLi.tabIndex = 0;
    injectedLi.dataset.category = subject.name;

    const icon = document.createElement("iconify-icon");
    icon.setAttribute("icon", subject.icon);
    icon.setAttribute("class", "text-lg shrink-0");
    icon.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.textContent = subject.name;

    injectedLi.append(icon, label);
    liList.push(injectedLi);
  });

  ul.replaceChildren(...liList);
}

export function setDropdownOpen(isOpen: boolean): void {
  ul.classList.toggle("invisible", !isOpen);
  ul.classList.toggle("max-h-0", !isOpen);
  ul.classList.toggle("max-h-64", isOpen);
  ul.classList.toggle("opacity-0", !isOpen);
  ul.classList.toggle("z-10", !isOpen);
}

export function selectCategory(category: string, page = 1): void {
  input.value = category;
  input.focus();
  setDropdownOpen(false);
  getSearchedCategory(category.toLowerCase(), page).catch((e) => {
    console.error(e);
  });
}
