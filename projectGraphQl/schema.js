export const typeDefs = `#graphql
type Query {
    reviews : [Review!]!
    review(id: ID!): Review
    "All games, or only the games on one platform (for example PS5)."
    games(platform: String) : [Game!]!
    game(id: ID!): Game
    "Best-rated games first."
    topGames(limit: Int = 3): [Game!]!
    authors : [Author!]!
    author(id: ID!): Author
}

type Game {
    id : ID!
    title: String!
    platforme: [String!]!
    genre: String
    releaseYear: Int
    reviews: [Review!]!
    "Average rating of the game's reviews, or null when it has none."
    averageRating: Float
    reviewCount: Int!
}

type Review {
    id :ID!
    rating : Int!
    content : String!
    game: Game!
    author: Author!
}

type Author {
    id : ID!
    name : String!
    verified : Boolean!
    reviews: [Review!]!
}

type Mutation {
    "Deletes a game and its reviews, and returns the remaining games."
    deleteGame(id: ID!): [Game!]!
    addGame(game: AddGameInput!): Game!
    updateGame(id: ID!, game: UpdateGameInput!): Game
    addReview(review: AddReviewInput!): Review!
    deleteReview(id: ID!): Boolean!
}

input AddGameInput {
    title : String!
    platforme: [String!]!
    genre: String
    releaseYear: Int
}

input UpdateGameInput {
    title : String
    platforme: [String!]
    genre: String
    releaseYear: Int
}

input AddReviewInput {
    gameId: ID!
    authorId: ID!
    "A whole number from 1 to 5."
    rating: Int!
    content: String!
}
`
