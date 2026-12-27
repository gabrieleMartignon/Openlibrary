export type Category = {
  name: string;
  icon: string; // nome dell'icona Iconify: "raccolta:icona"
};

const categories: Category[] = [
  { name: "Love", icon: "ph:heart" },
  { name: "Fantasy", icon: "ph:magic-wand" },
  { name: "Horror", icon: "ph:skull" },
  { name: "Romance", icon: "ph:hand-heart" },
  { name: "Poetry", icon: "ph:feather" },
  { name: "History", icon: "ph:bank" },
  { name: "Business", icon: "ph:briefcase" },
  { name: "Mystery", icon: "ph:magnifying-glass" },
  { name: "Cooking", icon: "ph:cooking-pot" },
  { name: "Literature", icon: "ph:book-open" },
  { name: "Film", icon: "ph:film-slate" },
  { name: "Self-help", icon: "ph:plant" },
  { name: "Religion", icon: "ph:church" },
  { name: "Textbooks", icon: "ph:graduation-cap" },
];

export default categories;
