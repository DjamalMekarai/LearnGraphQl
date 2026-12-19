# 📊 LearnGraphQL: Game Reviews API

A GraphQL API built with **Apollo Server** to learn how queries, nested resolvers and mutations work. It serves video games, their reviewers and their reviews, from in-memory sample data.

## 🚀 Technologies

- **Node.js** (ES modules)
- **GraphQL** with **Apollo Server 5**
- **node:test** for the automated tests

## 🧠 Features

- Nested queries: a game → its reviews → each review's author → that author's other reviews
- Computed fields: `averageRating` and `reviewCount` on every game
- Filters and sorting: `games(platform: "PS5")`, `topGames(limit: 3)`
- Mutations: add, update and delete games; add and delete reviews
- Input validation with clear GraphQL errors (`BAD_USER_INPUT`, `NOT_FOUND`), e.g. a rating must be 1 to 5
- Deleting a game also deletes its reviews

## 🔍 Schema overview

### Queries

| Query | Returns |
|---|---|
| `games(platform: String)` | all games, or only those on one platform |
| `game(id: ID!)` | one game |
| `topGames(limit: Int = 3)` | best-rated games first |
| `reviews` / `review(id: ID!)` | reviews |
| `authors` / `author(id: ID!)` | reviewers |

### Mutations

| Mutation | What it does |
|---|---|
| `addGame(game: AddGameInput!)` | creates a game |
| `updateGame(id: ID!, game: UpdateGameInput!)` | changes a game and returns it |
| `deleteGame(id: ID!)` | deletes a game and its reviews, returns the remaining games |
| `addReview(review: AddReviewInput!)` | adds a review (rating 1 to 5) |
| `deleteReview(id: ID!)` | deletes a review, returns `true` if it existed |

### Example

```graphql
query GameReviews {
  topGames(limit: 3) {
    title
    platforme
    averageRating
    reviews {
      rating
      content
      author { name verified }
    }
  }
}
```

## 🛠️ How to run

```bash
cd projectGraphQl
npm install
npm start      # http://localhost:4000 (opens Apollo Sandbox in the browser)
npm test       # runs the API tests
```

Set `PORT` to use another port. The data is in memory, so it resets every time the server restarts.
