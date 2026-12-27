import { describe, expect, test, vi } from "vitest";
import { getTotalPages } from "../src/ui/pagination";

// tags.ts reads the page, which does not exist in the tests
vi.mock("../src/ui/tags", () => ({}));

describe("getTotalPages", () => {
  test("returns 0 without books", () => {
    expect(getTotalPages(0)).toBe(0);
  });

  test("shows 6 books per page", () => {
    expect(getTotalPages(6)).toBe(1);
    expect(getTotalPages(30)).toBe(5);
  });

  test("adds a page for the remaining books", () => {
    expect(getTotalPages(7)).toBe(2);
  });
});
