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

  favorites.push({
    key: work.key,
    title: work.title,
    cover_id: work.cover_id,
    authors: work.authors,
  });
  localStorage.setItem(storageKey, JSON.stringify(favorites));
}
