import "./style.css";
import "iconify-icon";
import { input, ul, inputContainer, booksContainerWrapper, prevButton, nextButton, bookModal, closeModalButton, favoritesButton, randomButton } from "./ui/tags";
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
  console.log(filteredCategories);
  buildDropdown(filteredCategories);
  const isEmpty = input.value.trim().length === 0;
  setDropdownOpen(!isEmpty && filteredCategories.length > 0);
  if (input.value.length > 3) {
    await getSearchedCategory(input.value.toLowerCase().trim());
  }
});

// click su una voce
ul.addEventListener("mouseup", (e): void => {
  const li = (e.target as HTMLElement).closest("li");
  if (!li) return;

  selectCategory(li.dataset.category ?? "");
});

// Invio su una voce che ha il focus (ci arrivi con Tab)
ul.addEventListener("keydown", (e): void => {
  if (e.key !== "Enter") return;
  const li = (e.target as HTMLElement).closest("li");
  if (!li) return;
  setTimeout(() => {
    selectCategory(li.dataset.category ?? "");
  }, 300);
});

// click fuori da input e lista: chiude la tendina
document.addEventListener("mousedown", (e): void => {
  const target = e.target as Node;
  if (input.contains(target) || ul.contains(target)) return;
  setDropdownOpen(false);
});

// Invio nell'input: sceglie la prima voce della lista
input.addEventListener("keydown", (e): void => {
  if (e.key !== "Enter" || ul.classList.contains("invisible")) return;
  const firstLi = ul.querySelector("li");
  if (!firstLi) return;
  selectCategory(firstLi.dataset.category ?? "");
});

// sposta la ricerca in alto e mostra il contenitore dei libri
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

// categoria a caso
randomButton.addEventListener("click", (): void => {
  const current = input.value.toLowerCase().trim();
  const others = categories.filter(
    (category) => category.name.toLowerCase() !== current,
  );
  selectCategory(others[Math.floor(Math.random() * others.length)].name);
});


prevButton.addEventListener("click", (): void => changePage(-1));
nextButton.addEventListener("click", (): void => changePage(1));

// chiude la modale
closeModalButton.addEventListener("click", (): void => bookModal.close());

// all'apertura riprende categoria e pagina dall'indirizzo
const startParams = new URLSearchParams(location.search);
const startCategory = startParams.get("category");
const startPage = Number(startParams.get("page")) || 1;
if (startCategory) selectCategory(startCategory, startPage);
if (startParams.get("view") === "favorites") {
  showBooksContainer();
  showFavorites(startPage);
}
