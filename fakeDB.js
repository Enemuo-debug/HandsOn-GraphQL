let games = [
    { id: "1", title: "Reef", platform: ["Switch"] },
    { id: "2", title: "Maze Craze", platform: ["PS5", "XBOX"] },
    { id: "3", title: "Cubix", platform: ["PS5", "XBOX"] },
    { id: "4", title: "VECNA-Reborn", platform: ["PS5", "XBOX", "PC"] },
    { id: "5", title: "Elden Rings", platform: ["Switch"] },
]

let authors = [
    { id: "1", name: "Zurus", verified: true },
    { id: "2", name: "Icebear", verified: false },
    { id: "3", name: "Peter", verified: false },
]

// The reviews have foreign keys to authors and games but we didn't use them in our typeDefs
// Why? 
let reviews = [
    { id: "1", rating: 9, content: "lorem ipsum", author_id: "1", game_id: "2" },
    { id: "2", rating: 6, content: "lorem ipsum", author_id: "2", game_id: "1" },
    { id: "3", rating: 8, content: "lorem ipsum", author_id: "3", game_id: "3" },
    { id: "4", rating: 5, content: "lorem ipsum", author_id: "2", game_id: "4" },
    { id: "5", rating: 4, content: "lorem ipsum", author_id: "2", game_id: "5" },
    { id: "6", rating: 8, content: "lorem ipsum", author_id: "1", game_id: "2" },
    { id: "7", rating: 9, content: "lorem ipsum", author_id: "3", game_id: "1" }
    // We don't include author_id/game_id in the GraphQL typeDefs because GraphQL models relationships as object fields
    // (e.g., review.author: Author, review.game: Game). Resolvers use these DB foreign keys to fetch related objects,
    // so exposing raw IDs in the public schema isn't necessary and keeps the API cleaner.
]

export default {
    reviews, games, authors
}