// Tipi della risposta di https://openlibrary.org/subjects/{categoria}.json
// Contengono solo i campi che usa l'app: la risposta vera ne ha di più,
// ma TypeScript non si lamenta dei campi in più.

// Un autore dentro un libro
export type Author = {
  key: string; // es. "/authors/OL22098A"
  name: string; // es. "Lewis Carroll"
};

// Un libro (Open Library lo chiama "work", cioè "opera")
export type Work = {
  key: string; // es. "/works/OL138052W": serve per chiamare /works/{key}.json
  title: string;
  cover_id: number | null; // null se il libro non ha copertina
  authors: Author[]; // può essere un array vuoto
  first_publish_year?: number; // il "?" vuol dire che per alcuni libri manca
  edition_count: number;
  details?: BookDetails; // non arriva con la lista: lo aggiunge getBookDetails
};

// I dettagli di un libro, già puliti e pronti per l'app
export type BookDetails = {
  description: string; // "" se manca
};

// La risposta di https://openlibrary.org/works/{key}.json
export type WorkResponse = {
  description?: string | { value: string }; // può essere un testo, un oggetto o mancare
};

// La risposta intera della chiamata
export type SubjectResponse = {
  key: string; // es. "/subjects/fantasy"
  name: string; // es. "fantasy"
  work_count: number; // quanti libri ci sono in totale nella categoria
  works: Work[]; // i libri di questa pagina (quanti ne chiedi con limit)
};
