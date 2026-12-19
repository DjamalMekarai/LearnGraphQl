// In-memory sample data (it resets on every restart).
let games = [
  { id: "1", title: "The Legend of Zelda: Tears of the Kingdom", platforme: ["Switch"], genre: "Adventure", releaseYear: 2023 },
  { id: "2", title: "Elden Ring", platforme: ["PC", "PS5", "Xbox"], genre: "Action RPG", releaseYear: 2022 },
  { id: "3", title: "Baldur's Gate 3", platforme: ["PC", "PS5"], genre: "RPG", releaseYear: 2023 },
  { id: "4", title: "Hades II", platforme: ["PC", "Switch"], genre: "Roguelike", releaseYear: 2025 },
  { id: "5", title: "Forza Horizon 5", platforme: ["PC", "Xbox"], genre: "Racing", releaseYear: 2021 },
];

let authors = [
  { id: "1", name: "Sara Benali", verified: true },
  { id: "2", name: "Karim Haddad", verified: false },
  { id: "3", name: "Lina Meziane", verified: true },
];

let reviews = [
  { id: "1", rating: 5, content: "A huge, creative sandbox. Building is pure joy.", authorId: "1", gameId: "1" },
  { id: "2", rating: 5, content: "Hard but fair, and the open world is stunning.", authorId: "3", gameId: "2" },
  { id: "3", rating: 4, content: "Great bosses, a bit too punishing at first.", authorId: "2", gameId: "2" },
  { id: "4", rating: 5, content: "Every choice matters. Best RPG in years.", authorId: "1", gameId: "3" },
  { id: "5", rating: 4, content: "Fast, stylish runs with a great soundtrack.", authorId: "3", gameId: "4" },
  { id: "6", rating: 3, content: "Beautiful, but the career mode gets repetitive.", authorId: "2", gameId: "5" },
];

// Getters and setters, so resolvers that replace a list (filter, map) update the shared data.
export const _db = {
  get game() { return games; },
  set game(value) { games = value; },
  get reviews() { return reviews; },
  set reviews(value) { reviews = value; },
  get author() { return authors; },
  set author(value) { authors = value; },
};
