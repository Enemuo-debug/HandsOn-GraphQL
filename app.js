import { ApolloServer } from "@apollo/server"
import { startStandaloneServer } from "@apollo/server/standalone"
// Import type definitions from GraphQL schema
import { typeDefs } from "./schema.js";
// Import fake DB
import fDB from "./fakeDB.js";
import { nanoid } from "nanoid";

/**
 * GraphQL Resolvers for Event Program
 * 
 * Defines resolver functions that fetch and return data for GraphQL queries and nested fields.
 * The resolvers map GraphQL schema types to their corresponding data resolution logic.
 * 
 * @typedef {Object} Resolvers
 * 
 * @property {Object} Query - Root query resolvers
 * @property {Function} Query.games - Returns all games from the database
 * @property {Function} Query.game - Returns a single game by ID
 * @property {Function} Query.authors - Returns all authors from the database
 * @property {Function} Query.author - Returns a single author by ID (note: queries fDB.reviews)
 * @property {Function} Query.reviews - Returns all reviews from the database
 * @property {Function} Query.review - Returns a single review by ID
 * 
 * @property {Object} Game - Field resolvers for Game type
 * @property {Function} Game.reviews - Returns all reviews associated with a game via game_id relationship
 * 
 * @property {Object} Review - Field resolvers for Review type
 * @property {Function} Review.author - Resolves the author for a review using parent.author_id
 * @property {Function} Review.game - Resolves the game for a review using parent.game_id
 * 
 * @property {Object} Author - Field resolvers for Author type
 * @property {Function} Author.reviews - Returns all reviews associated with an author via author_id relationship
 * 
 * @note Review objects in fDB.reviews contain author_id and game_id fields that establish
 * relationships to Author and Game types, even if these fields aren't explicitly defined
 * in the Review schema. These fields are used for nested field resolution.
 */
const resolvers = {
    // For the root Query type ie "Query" in schema.js
    Query: {
        games() {
            return fDB.games
        },
        game(_, args) {
            return fDB.games.find((game) => game.id === args.id);
        },
        authors() {
            return fDB.authors
        },
        author(_, args) {
            return fDB.reviews.find((author) => author.id === args.id);
        },
        reviews() {
            return fDB.reviews
        },
        review(_, args) {
            return fDB.reviews.find((review) => review.id === args.id);
        }
    },
    // You can add more resolvers for other types if needed, basically used for nested queries
    Game: {
        // Example: if Game had a field that needed special resolution
        reviews(parent, args) {
            return fDB.reviews.filter((review) => review.game_id === parent.id);
        }
    },
    Review: {
        author(parent) {
            return fDB.authors.find((author) => author.id === parent.author_id);
        },
        game(parent) {
            return fDB.games.find((game) => game.id === parent.game_id);
        }
    },
    Author: {
        reviews(parent) {
            return fDB.reviews.filter((review) => review.author_id === parent.id);
        }
    },
    Mutation: {
        deleteGame(_, args) {
            fDB.games = fDB.games.filter(g => g.id !== args.id)

            return fDB.games;
        },
        addGame(_, args) {
            const newGame = {
                id: nanoid(10),
                ...args.input
            }
            fDB.games.push(newGame)
            return newGame
        },
        updateGame(_, args) {
            fDB.games = fDB.games.map((g)=>{
                if (g.id === args.id)
                {
                    g.title = args.edits.title
                    g.platform = args.edits.platform
                    return g;
                }
                return g
            })

            return fDB.games.find(u => u.id === args.id)
        }
    }
}

const server = new ApolloServer({
    // type Definitions: definition of our data-types exposed on our graphql and their relation with other data types
    typeDefs,
    // resolvers: how we resond to queries and mutations
    resolvers
})

const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 }
})

console.log("Server ready @ port", 4000, "\nURL:", url);