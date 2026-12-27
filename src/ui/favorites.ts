import { state } from "../state/state";
import { getFavorites } from "../state/favorites";
import { cancelSearch } from "../api/books";
import updateLoaderState, { updateBooks } from "./booksContainer";
import { getTotalPages, updatePagination } from "./pagination";

export function showFavorites(page = 1): void {
  cancelSearch();
  const works = getFavorites();
  state.view = "favorites";
  state.fetchedData = { key: "", name: "favorites", work_count: works.length, works };
  state.page = Math.max(1, Math.min(page, getTotalPages(works.length)));

  updateLoaderState({ container: "Loading" });
  updateBooks(state);
  updatePagination(state);
  history.replaceState(null, "", `?view=favorites&page=${state.page}`);
}
