export type Author = {
  key: string;
  name: string;
};

export type Work = {
  key: string; // e.g. "/works/OL138052W"
  title: string;
  cover_id: number | null;
  authors: Author[];
  description?: string; // not in the list, added by getDescription
};

// response of /works/{key}.json
export type WorkResponse = {
  description?: string | { value: string };
};

// response of /subjects/{category}.json
export type SubjectResponse = {
  key: string;
  name: string;
  work_count: number;
  works: Work[];
};
