import { GraphQLError } from 'graphql';
import { _db } from './_db.js';

// IDs arrive as strings from GraphQL, so always compare them as strings.
const sameId = (a, b) => String(a) === String(b);
const nextId = (list) => String(list.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1);

const badInput = (message) => new GraphQLError(message, { extensions: { code: 'BAD_USER_INPUT' } });
const notFound = (what, id) => new GraphQLError(`${what} ${id} not found`, { extensions: { code: 'NOT_FOUND' } });

const reviewsOf = (game) => _db.reviews.filter((review) => sameId(review.gameId, game.id));
const average = (game) => {
    const list = reviewsOf(game);
    if (list.length === 0) return null;
    return Math.round((list.reduce((sum, review) => sum + review.rating, 0) / list.length) * 10) / 10;
};

export const resolvers = {
    Query: {
        games(_, { platform }) {
            if (!platform) return _db.game;
            const wanted = platform.toLowerCase();
            return _db.game.filter((game) => game.platforme.some((p) => p.toLowerCase() === wanted));
        },
        topGames(_, { limit }) {
            return [..._db.game]
                .sort((a, b) => (average(b) ?? 0) - (average(a) ?? 0) || reviewsOf(b).length - reviewsOf(a).length)
                .slice(0, Math.max(0, limit));
        },
        reviews() {
            return _db.reviews;
        },
        authors() {
            return _db.author;
        },
        review(_, args) {
            return _db.reviews.find((review) => sameId(review.id, args.id));
        },
        game(_, args) {
            return _db.game.find((game) => sameId(game.id, args.id));
        },
        author(_, args) {
            return _db.author.find((author) => sameId(author.id, args.id));
        },
    },
    Game: {
        reviews: reviewsOf,
        averageRating: average,
        reviewCount: (game) => reviewsOf(game).length,
    },
    Review: {
        game(review) {
            return _db.game.find((game) => sameId(game.id, review.gameId));
        },
        author(review) {
            return _db.author.find((author) => sameId(author.id, review.authorId));
        },
    },
    Author: {
        reviews(author) {
            return _db.reviews.filter((review) => sameId(review.authorId, author.id));
        },
    },
    Mutation: {
        deleteGame(_, args) {
            _db.game = _db.game.filter((game) => !sameId(game.id, args.id));
            _db.reviews = _db.reviews.filter((review) => !sameId(review.gameId, args.id));
            return _db.game;
        },
        addGame(_, { game }) {
            if (!game.title.trim()) throw badInput('The title cannot be empty');
            const created = { ...game, title: game.title.trim(), id: nextId(_db.game) };
            _db.game = [..._db.game, created];
            return created;
        },
        updateGame(_, args) {
            const existing = _db.game.find((game) => sameId(game.id, args.id));
            if (!existing) throw notFound('Game', args.id);
            const updated = { ...existing, ...args.game };
            _db.game = _db.game.map((game) => (sameId(game.id, args.id) ? updated : game));
            return updated;
        },
        addReview(_, { review }) {
            if (!_db.game.some((game) => sameId(game.id, review.gameId))) throw notFound('Game', review.gameId);
            if (!_db.author.some((author) => sameId(author.id, review.authorId))) throw notFound('Author', review.authorId);
            if (!Number.isInteger(review.rating) || review.rating < 1 || review.rating > 5) throw badInput('The rating must be a whole number from 1 to 5');
            if (!review.content.trim()) throw badInput('The review cannot be empty');
            const created = { ...review, content: review.content.trim(), id: nextId(_db.reviews) };
            _db.reviews = [..._db.reviews, created];
            return created;
        },
        deleteReview(_, { id }) {
            const before = _db.reviews.length;
            _db.reviews = _db.reviews.filter((review) => !sameId(review.id, id));
            return _db.reviews.length < before;
        },
    },
};
