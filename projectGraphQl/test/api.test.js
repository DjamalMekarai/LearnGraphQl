import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApolloServer } from '@apollo/server';
import { typeDefs } from '../schema.js';
import { resolvers } from '../resolvers.js';

const server = new ApolloServer({ typeDefs, resolvers });
const run = async (query, variables) => {
  const { body } = await server.executeOperation({ query, variables });
  return JSON.parse(JSON.stringify(body.singleResult)); // plain objects for deepEqual
};

test('filters games by platform, case-insensitive', async () => {
  const { data } = await run('{ games(platform: "switch") { title } }');
  assert.deepEqual(data.games.map((g) => g.title), ['The Legend of Zelda: Tears of the Kingdom', 'Hades II']);
});

test('computes the average rating and review count', async () => {
  const { data } = await run('{ game(id: "2") { averageRating reviewCount } }');
  assert.deepEqual(data.game, { averageRating: 4.5, reviewCount: 2 });
});

test('addReview validates the rating and updates the average', async () => {
  const bad = await run('mutation { addReview(review: { gameId: "5", authorId: "1", rating: 9, content: "Wow" }) { id } }');
  assert.equal(bad.errors[0].extensions.code, 'BAD_USER_INPUT');
  const ok = await run('mutation { addReview(review: { gameId: "5", authorId: "1", rating: 5, content: "Gorgeous" }) { id game { averageRating } } }');
  assert.equal(ok.data.addReview.game.averageRating, 4);
});

test('topGames sorts by average rating', async () => {
  const { data } = await run('{ topGames(limit: 2) { title averageRating } }');
  assert.ok(data.topGames.every((g) => g.averageRating === 5));
});

test('updateGame returns the updated game and deleteGame really deletes', async () => {
  const up = await run('mutation { updateGame(id: "4", game: { releaseYear: 2024 }) { title releaseYear } }');
  assert.deepEqual(up.data.updateGame, { title: 'Hades II', releaseYear: 2024 });
  const del = await run('mutation { deleteGame(id: "4") { id } }');
  assert.ok(!del.data.deleteGame.some((g) => g.id === '4'));
  const gone = await run('{ game(id: "4") { id } reviews { game { id } } }');
  assert.equal(gone.data.game, null);
});
