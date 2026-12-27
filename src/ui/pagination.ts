import { pagination, prevButton, nextButton, pageLabel } from "./tags";
import updateLoaderState, { updateBooks, booksPerPage } from "./booksContainer";
import { state } from "../state/state";
import type { stateType } from "../state/state";

export function getTotalPages(booksCount: number): number {
  return Math.ceil(booksCount / booksPerPage);
}

export function updatePagination(state: stateType): void {
  const page = state.page ?? 1;
  const totalPages = getTotalPages(state.fetchedData?.works.length ?? 0);

  pageLabel.textContent = `Pagina ${page} di ${totalPages}`;
  prevButton.disabled = page <= 1;
  nextButton.disabled = page >= totalPages;
  // con una pagina sola la paginazione non serve
  pagination.classList.toggle("invisible", totalPages <= 1);
}

export function changePage(step: number): void {
  state.page = (state.page ?? 1) + step;
  updateLoaderState({ container: "Loading" });
  updateBooks(state);
  updatePagination(state);

  const params = new URLSearchParams(location.search);
  params.set("page", String(state.page));
  history.replaceState(null, "", `?${params}`);
}
