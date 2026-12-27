import { afterEach, describe, expect, test, vi } from "vitest";
import { getDescription } from "../src/api/bookDetails";
import type { Work } from "../src/types/openLibrary";

function createWork(): Work {
  return { key: "/works/OL1W", title: "Test book", cover_id: null, authors: [] };
}

function mockFetch(data: object, ok = true) {
  const fetchMock = vi.fn().mockResolvedValue({ ok, json: async () => data });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getDescription", () => {
  test("calls the right url", async () => {
    const fetchMock = mockFetch({ description: "A story" });
    await getDescription(createWork());
    expect(fetchMock).toHaveBeenCalledWith(
      "https://openlibrary.org/works/OL1W.json",
    );
  });

  test("reads a description that is a string", async () => {
    mockFetch({ description: "A story" });
    expect(await getDescription(createWork())).toBe("A story");
  });

  test("reads a description that is an object", async () => {
    mockFetch({ description: { type: "/type/text", value: "A story" } });
    expect(await getDescription(createWork())).toBe("A story");
  });

  test("returns an empty string when the description is missing", async () => {
    mockFetch({});
    expect(await getDescription(createWork())).toBe("");
  });

  test("removes the asterisks and the extra spaces", async () => {
    mockFetch({ description: " **A** *story* " });
    expect(await getDescription(createWork())).toBe("A story");
  });

  test("does not call the API twice for the same book", async () => {
    const fetchMock = mockFetch({ description: "A story" });
    const work = createWork();
    await getDescription(work);
    await getDescription(work);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  test("throws an error when the request fails", async () => {
    mockFetch({}, false);
    await expect(getDescription(createWork())).rejects.toThrow();
  });
});
