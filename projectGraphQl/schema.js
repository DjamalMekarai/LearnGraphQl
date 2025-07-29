export const typeDefs = `#graphql
type Query {
    reviews : [Review!]!
    review(id: ID!): Review
    games  : [Game!]!
    game(id: ID!): Game
    authors : [Author!]!
    author(id: ID!): Author
}

type Game {
    id : ID!
    title: String!
    platforme: [String!]!
    reviews: [Review!]!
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
    deleteGame(id: ID!): [Game!]!
    # Add new mutations for adding games, reviews, and authors
    addGame(game: AddGameInput!): Game
    updateGame(id: ID!, game: UpdateGameInput!): Game
}

input AddGameInput {
  title : String!
  platforme: [String!]!
}
input UpdateGameInput {
    
    title : String
    platforme: [String!]
}
`