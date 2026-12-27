import type { Work } from "../types/openLibrary";

const storageKey = "favorites";

export function getFavorites(): Work[] {
  return JSON.parse(localStorage.getItem(storageKey) ?? "[]");
}

export function isFavorite(work: Work): boolean {
  return getFavorites().some((favorite) => favorite.key === work.key);
}

export function toggleFavorite(work: Work): void {
  const favorites = getFavorites();
  if (isFavorite(work)) {
    const others = favorites.filter((favorite) => favorite.key !== work.key);
    localStorage.setItem(storageKey, JSON.stringify(others));
    return;
  }

  const { key, title, cover_id, authors, first_publish_year, edition_count } = work;
  favorites.push({ key, title, cover_id, authors, first_publish_year, edition_count });
  localStorage.setItem(storageKey, JSON.stringify(favorites));
}
