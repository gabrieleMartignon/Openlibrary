import "./style.css";
import "iconify-icon";
import { input, ul, inputContainer, booksContainerWrapper, prevButton, nextButton, favoritesButton, randomButton } from "./ui/tags";
import categories from "./data/subjects";
import type { Category } from "./data/subjects";
import { getSearchedCategory } from "./api/books";
import { buildDropdown, setDropdownOpen, selectCategory } from "./ui/dropdown";
import { changePage } from "./ui/pagination";
import { showFavorites } from "./ui/favorites";

buildDropdown(categories);

input.addEventListener("input", async (): Promise<void> => {
  const filteredCategories: Category[] = categories.filter((category) => {
    return category.name
      .toLowerCase()
      .includes(input.value.toLowerCase().trim());
  });
  buildDropdown(filteredCategories);
  const isEmpty = input.value.trim().length === 0;
  setDropdownOpen(!isEmpty && filteredCategories.length > 0);
  if (input.value.length > 3) {
    await getSearchedCategory(input.value.toLowerCase().trim());
  }
});

ul.addEventListener("mouseup", (e): void => {
  const li = (e.target as HTMLElement).closest("li");
  if (!li) return;

  selectCategory(li.dataset.category ?? "");
});

ul.addEventListener("keydown", (e): void => {
  if (e.key !== "Enter") return;
  const li = (e.target as HTMLElement).closest("li");
  if (!li) return;
  setTimeout(() => {
    selectCategory(li.dataset.category ?? "");
  }, 300);
});

// close the dropdown when clicking outside
document.addEventListener("mousedown", (e): void => {
  const target = e.target as Node;
  if (input.contains(target) || ul.contains(target)) return;
  setDropdownOpen(false);
});

// Enter selects the first category of the list
input.addEventListener("keydown", (e): void => {
  if (e.key !== "Enter" || ul.classList.contains("invisible")) return;
  const firstLi = ul.querySelector("li");
  if (!firstLi) return;
  selectCategory(firstLi.dataset.category ?? "");
});

function showBooksContainer(): void {
  inputContainer.classList.add("-translate-y-[30vh]");
  inputContainer.classList.replace("scale-125", "scale-110");
  inputContainer.classList.replace("md:scale-200", "md:scale-140");
  booksContainerWrapper?.classList.replace("opacity-0", "opacity-100");
  booksContainerWrapper?.classList.remove("invisible");
}
inputContainer.addEventListener("focusin", showBooksContainer);

favoritesButton.addEventListener("click", (): void => {
  input.value = "";
  showBooksContainer();
  showFavorites();
});

randomButton.addEventListener("click", (): void => {
  const current = input.value.toLowerCase().trim();
  const others = categories.filter(
    (category) => category.name.toLowerCase() !== current,
  );
  selectCategory(others[Math.floor(Math.random() * others.length)].name);
});

prevButton.addEventListener("click", (): void => changePage(-1));
nextButton.addEventListener("click", (): void => changePage(1));

// restore the last search from the url
const startParams = new URLSearchParams(location.search);
const startCategory = startParams.get("category");
const startPage = Number(startParams.get("page")) || 1;
if (startCategory) selectCategory(startCategory, startPage);
if (startParams.get("view") === "favorites") {
  showBooksContainer();
  showFavorites(startPage);
}
