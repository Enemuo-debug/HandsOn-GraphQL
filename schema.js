// Check very well, you'd find out that you're actually defining your GraphQL schema here
// Together with the functional relationships between different data types and the root Query type
// Basically writing out the functions too and these functions are called resolvers and are defined in app.js or another file
// Depending on what suits you best
export const typeDefs = `#graphql
    type Game {
        id: ID!,
        title: String!,
        platform: [String!]!,
        reviews: [Review!]
    }

    type Review {
        id: ID!,
        rating: Int!,
        content: String!
        author: Author!,
        game: Game!
    }

    type Author {
        id: ID!,
        name: String!,
        verified: Boolean!,
        reviews: [Review!]
    }

    type Query {
        reviews: [Review],
        review(id: ID!): Review,
        games: [Game],
        game(id: ID!): Game,
        authors: [Author],
        author(id: ID!): Author
    }

    type Mutation {
        deleteGame(id: ID!): [Game],
        addGame(input: CreateGameInput!): Game,
        updateGame(id: ID!, edits: EditGameInput!): Game
    }

    input CreateGameInput {
        title: String!,
        platform: [String!]!
    }

    input EditGameInput {
        title: String,
        platform: [String!]
    }
`

// GraphQL data types: Int, Float, String, Boolean, ID
// Required data fields should have a "!" beside it
// No adding data is trick and it is easier to use DTOs (Data Transfer Objects)
// So to create a kind of Dto in your schema, you can create an input type
// Example:
/*
    input CreateGameInput {
        title: String!,
        platform: [String!]!
    }

    Then you can use this input type in your mutation like so:
    type Mutation {
        createGame(input: CreateGameInput!): Game
    }
*/