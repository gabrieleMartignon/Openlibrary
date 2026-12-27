import { beforeEach, describe, expect, test, vi } from "vitest";
import {
  getFavorites,
  isFavorite,
  toggleFavorite,
} from "../src/state/favorites";
import type { Work } from "../src/types/openLibrary";

const alice: Work = {
  key: "/works/OL1W",
  title: "Alice",
  cover_id: 1,
  authors: [{ key: "/authors/OL1A", name: "Lewis Carroll" }],
};
const dracula: Work = {
  key: "/works/OL2W",
  title: "Dracula",
  cover_id: null,
  authors: [],
};

// localStorage does not exist in Node, so we use a simple fake one
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
});

describe("favorites", () => {
  test("the list is empty at the beginning", () => {
    expect(getFavorites()).toEqual([]);
    expect(isFavorite(alice)).toBe(false);
  });

  test("adds a book", () => {
    toggleFavorite(alice);
    expect(getFavorites()).toEqual([alice]);
    expect(isFavorite(alice)).toBe(true);
  });

  test("removes only the selected book", () => {
    toggleFavorite(alice);
    toggleFavorite(dracula);
    toggleFavorite(alice);
    expect(getFavorites()).toEqual([dracula]);
  });

  test("does not save the description", () => {
    toggleFavorite({ ...alice, description: "A long text" });
    expect(getFavorites()[0].description).toBeUndefined();
  });
});
