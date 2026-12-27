import type { Work, WorkResponse } from "../types/openLibrary";

export async function getDescription(work: Work): Promise<string> {
  if (work.description !== undefined) return work.description;

  const response = await fetch(`https://openlibrary.org${work.key}.json`);
  if (!response.ok) throw new Error("error while fetching the description");
  const data: WorkResponse = await response.json();

  // the API returns a string, an object or nothing
  let text = "";
  if (typeof data.description === "string") {
    text = data.description;
  } else if (data.description) {
    text = data.description.value;
  }

  work.description = text.replaceAll("*", "").trim();
  return work.description;
}
