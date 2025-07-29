import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema.js';
import { _db } from './_db.js';

 const resolvers = {
    Query :{
        games (){
            return _db.game
        },
        reviews (){
            return _db.reviews
        },
        authors() {
            return _db.author
        },
        review(_, args ) {
           
            return _db.reviews.find(review => review.id == args.id); 
        },
        game(_,args){
            return _db.game.find(game => game.id == args.id);
        },
        author(_,args){
            return _db.author.find(author => author.id == args.id);
        }
        

    },
    Game: {
        reviews(game) {
            return _db.reviews.filter(review => review.gameId == game.id);
        }
    },
    Review: {
        game(review) {
            return _db.game.find(game => game.id == review.gameId);
        },
        author(review) {
            return _db.author.find(author => author.id == review.authorId);
        }
    },
    Mutation: {
        deleteGame(_,args){
            _db.game = _db.game.filter(game => game.id !== args.id);
            return _db.game;
        },
        addGame(_,  args ) {
            console.log(args);
            
            let game = {
                ...args.game,
                id: Math.floor(Math.random() * 1000) // simple id generation
            };
            _db.game.push(game);
            return game;
        },
        updateGame(_,args){
            _db.game = _db.game.map(game => {
                if (game.id == args.id) {
                    return {
                        ...game,
                        ...args.game
                    };
                }
                return game;
            });

        }
    }
}; // <-- Close the resolvers object

//server steup
const server = new ApolloServer({
 //typeDefs -- defenition of data 
 typeDefs,resolvers
 //resolvers

});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
 });
 console.log(`Server ready to port at `+ 4000);

  // module.exports = prisma;