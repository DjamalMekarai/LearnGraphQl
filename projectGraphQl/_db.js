let games = [
    {id : 1, title: "Game One", platforme: ["PC", "PS5"]},
    {id : 2, title: "Game Two", platforme: ["Xbox", "Switch"]},
    {id : 3, title: "Game Three", platforme: ["PC", "PS4"]},
    {id : 4, title: "Game Four", platforme: ["PS5", "Switch"]},
    {id : 5, title: "Game Five", platforme: ["Xbox", "PC"]},
]
 let author =[
    {id : 1, name: "Author One", verified: true},
    {id : 2, name: "Author Two", verified: false},
    {id : 3, name: "Author Three", verified: true},
 ]

 let reviews =[
    {id : 1, rating: 5, content: "Great game!" , authorId: 1, gameId: 1},
    {id : 2, rating: 4, content: "Enjoyed it a lot." , authorId: 2, gameId: 2},
    {id : 3, rating: 3, content: "It was okay." , authorId: 3, gameId: 3},
    {id : 4, rating: 2, content: "Not my favorite.", authorId: 1, gameId: 4},
    {id : 5, rating: 1, content: "Did not like it at all.",  authorId: 2, gameId: 5},
 ]
export const _db = {
    game: games,
    reviews: reviews,
    author: author
}