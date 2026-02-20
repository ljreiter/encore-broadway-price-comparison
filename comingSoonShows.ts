export interface ComingSoonShow {
  id: string;
  title: string;
  previewDate: string;
  theater: string;
  genre?: string;
  description?: string;
}

export const comingSoonShows: ComingSoonShow[] = [
  {
    id: "every-brilliant-thing",
    title: "Every Brilliant Thing",
    previewDate: "February 21, 2026",
    theater: "Hudson Theatre",
    genre: "Play",
    description: "A one-person show about depression, the lengths we go to for those we love, and the unexpected things that keep us alive."
  },
  {
    id: "death-of-a-salesman",
    title: "Death of a Salesman",
    previewDate: "March 6, 2026",
    theater: "Winter Garden Theatre",
    genre: "Play",
    description: "Arthur Miller's Pulitzer Prize-winning masterpiece about the American Dream and its discontents."
  },
  {
    id: "dog-day-afternoon",
    title: "Dog Day Afternoon",
    previewDate: "March 10, 2026",
    theater: "August Wilson Theatre",
    genre: "Play",
    description: "Based on the true story of a Brooklyn bank robbery that captivated the nation."
  },
  {
    id: "giant",
    title: "Giant",
    previewDate: "March 11, 2026",
    theater: "Music Box Theatre",
    genre: "Musical",
    description: "An epic new musical based on Edna Ferber's sweeping novel about Texas, oil, and the American century."
  },
  {
    id: "cats-the-jellicle-ball",
    title: "Cats: The Jellicle Ball",
    previewDate: "March 18, 2026",
    theater: "Broadhurst Theatre",
    genre: "Musical",
    description: "A reimagined production of Andrew Lloyd Webber's beloved musical set in the world of ballroom culture."
  },
  {
    id: "becky-shaw",
    title: "Becky Shaw",
    previewDate: "March 18, 2026",
    theater: "Helen Hayes Theater",
    genre: "Play",
    description: "Gina Gionfriddo's dark comedy about a blind date gone horribly wrong."
  },
  {
    id: "the-fear-of-13",
    title: "The Fear of 13",
    previewDate: "March 19, 2026",
    theater: "James Earl Jones Theatre",
    genre: "Musical",
    description: "A gripping new musical based on the documentary about a death row inmate's extraordinary story."
  },
  {
    id: "the-rocky-horror-show",
    title: "The Rocky Horror Show",
    previewDate: "March 26, 2026",
    theater: "Studio 54",
    genre: "Musical",
    description: "The cult classic returns to Broadway with its celebration of hedonism and sexual liberation."
  },
  {
    id: "beaches",
    title: "Beaches",
    previewDate: "March 27, 2026",
    theater: "Majestic Theatre",
    genre: "Musical",
    description: "A new musical about the lifelong friendship between two women from different worlds."
  },
  {
    id: "the-lost-boys",
    title: "The Lost Boys: A New Musical",
    previewDate: "March 27, 2026",
    theater: "Palace Theatre",
    genre: "Musical",
    description: "The iconic 1987 vampire film comes to life as a thrilling new Broadway musical."
  },
  {
    id: "fallen-angels",
    title: "Fallen Angels",
    previewDate: "March 27, 2026",
    theater: "Todd Haimes Theatre",
    genre: "Play",
    description: "Noël Coward's sparkling comedy about two women, their French paramour, and a bottle of champagne."
  },
  {
    id: "joe-turners-come-and-gone",
    title: "Joe Turner's Come and Gone",
    previewDate: "March 30, 2026",
    theater: "Ethel Barrymore Theatre",
    genre: "Play",
    description: "August Wilson's poetic drama set in a Pittsburgh boarding house in 1911."
  },
  {
    id: "proof",
    title: "Proof",
    previewDate: "March 31, 2026",
    theater: "Booth Theatre",
    genre: "Play",
    description: "David Auburn's Pulitzer Prize-winning play about genius, madness, and the nature of proof."
  },
  {
    id: "the-balusters",
    title: "The Balusters",
    previewDate: "March 31, 2026",
    theater: "Samuel J. Friedman Theatre",
    genre: "Play",
    description: "A new work exploring family dynamics and long-buried secrets."
  },
  {
    id: "schmigadoon",
    title: "Schmigadoon!",
    previewDate: "April 4, 2026",
    theater: "Nederlander Theatre",
    genre: "Musical",
    description: "The beloved Apple TV+ musical comedy series makes its Broadway debut."
  }
].sort((a, b) => {
  // Sort by preview date
  const dateA = new Date(a.previewDate);
  const dateB = new Date(b.previewDate);
  return dateA.getTime() - dateB.getTime();
});
