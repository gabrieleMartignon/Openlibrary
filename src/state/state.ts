import type { SubjectResponse } from "../types/openLibrary";

type stateType = {
   container :  "Loading" | "Success" | "Error",
   fetchedData? : SubjectResponse | null,
   page? : number,
   view? : "category" | "favorites"
}

let state : stateType = {
  container : "Success",
  fetchedData : null,
  page : 1,
  view : "category"
}

export { state };
export type { stateType };
