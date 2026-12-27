import { state } from "../state/state";
import updateLoaderState, { updateBooks }  from "../ui/booksContainer";
import type { SubjectResponse } from "../types/openLibrary";
import { getTotalPages, updatePagination } from "../ui/pagination";

const baseAPI = "https://openlibrary.org/subjects";
const limit = 30;
let controller: AbortController | null = null;

async function fetchCategory(
  category: string,
  signal: AbortSignal,
): Promise<SubjectResponse> {
  const response = await fetch(`${baseAPI}/${category}.json?limit=${limit}`, {
    signal,
  });
  if (!response.ok) throw new Error("error while fetching");
  return response.json();
}

export function cancelSearch(): void {
  controller?.abort();
}

// Loading data from API
export async function getSearchedCategory(category: string, page = 1) {
  state.container  = "Loading"
  controller?.abort();
  controller = new AbortController();
  if (category.length <= 3) return;
  try {
    updateLoaderState({ container: "Loading" });
    const params = new URLSearchParams( {category : category, page : String(page)})
    history.pushState(null, "", `?${params}`)
    const data = await fetchCategory(category, controller.signal);
    state.container = "Success";
    state.view = "category";
    state.fetchedData = data;
    state.page = Math.max(1, Math.min(page, getTotalPages(data.works.length)));
    updateBooks(state);
    updatePagination(state);
    return console.log("Dato richiesto", state.fetchedData);
  } catch (e: unknown) {
    // ricerca annullata, non è un errore
    if (e instanceof Error && e.name === "AbortError") return;
    state.container = "Error";
    updateLoaderState({ container: "Error" });
    console.error(e);
    throw e;
    
  }
}
