# 📊 LearnGraphQL Project

This project is a simple backend built with **GraphQL** and **Prisma ORM**, designed to demonstrate how to build and query a GraphQL API using queries and mutations.

## 🚀 Technologies Used

- **Node.js**
- **GraphQL**
- **Prisma** (ORM)
- **SQLite** (or your choice of DB)
- **Apollo Server** (optional)

---

## 🧠 Features

- ✅ Define GraphQL **Schema** using `Query` and `Mutation` types.
- ✅ Connect to database using **Prisma ORM**.
- ✅ Perform CRUD operations via GraphQL.
- ✅ Modular and clean codebase for learning and extension.

---

## 🔍 GraphQL Schema Overview

### 📥 Queries

- `getUsers` – Get list of all users.
- `getUser(id: ID!)` – Get a single user by ID.
- `getPosts` – Get list of all posts.

### ✍️ Mutations

- `createUser(name: String!, email: String!)` – Create a new user.
- `updateUser(id: ID!, name: String)` – Update an existing user.
- `deleteUser(id: ID!)` – Delete a user.
- `createPost(title: String!, content: String, authorId: ID!)` – Create a post linked to a user.

---

## 🛠️ How to Run

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Run migrations (if schema.prisma is updated)
npx prisma migrate dev --name init

# 4. Start the server
npm start
