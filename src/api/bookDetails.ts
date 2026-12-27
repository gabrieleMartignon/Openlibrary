import type { BookDetails, Work, WorkResponse } from "../types/openLibrary";

export async function getBookDetails(work: Work): Promise<BookDetails> {
  if (work.details) return work.details;

  const response = await fetch(`https://openlibrary.org${work.key}.json`);
  if (!response.ok) throw new Error("error while fetching book details");
  const { description }: WorkResponse = await response.json();

  // description può essere stringa, oggetto o mancare
  const text =
    typeof description === "string" ? description : (description?.value ?? "");

  work.details = {
    description: text.replaceAll("*", "").trim(),
  };
  return work.details;
}
