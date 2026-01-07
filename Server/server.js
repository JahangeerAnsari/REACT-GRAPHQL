import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

// 1. Data Source
const users = [
  { id: 1, name: "Rahul Sharma", email: "rahul.sharma@example.com", age: 28, isMarried: false },
  { id: 2, name: "Ankit Verma", email: "ankit.verma@example.com", age: 32, isMarried: true },
  { id: 3, name: "Priya Singh", email: "priya.singh@example.com", age: 26, isMarried: false },
  { id: 4, name: "Neha Gupta", email: "neha.gupta@example.com", age: 30, isMarried: true },
  { id: 5, name: "Amit Kumar", email: "amit.kumar@example.com", age: 35, isMarried: true },
  { id: 6, name: "Pooja Mishra", email: "pooja.mishra@example.com", age: 24, isMarried: false },
  { id: 7, name: "Vikas Yadav", email: "vikas.yadav@example.com", age: 29, isMarried: false },
  { id: 8, name: "Sneha Patel", email: "sneha.patel@example.com", age: 31, isMarried: true },
  { id: 10, name: "Kavita Joshi", email: "kavita.joshi@example.com", age: 34, isMarried: true },
];

// 2. Type Definitions (Schema)
const typeDefs = `
  type Query {
    getUsers: [User]
    getUserById(id: ID!): User
  }

  type Mutation {
    createUser(name: String!, age: Int, isMarried: Boolean, email: String): User
  }

  type User {
    id: ID
    name: String
    age: Int
    isMarried: Boolean
    email: String
  }
`;

// 3. Resolvers (Logic)
const resolvers = {
  Query: {
    getUsers: () => users,
    getUserById: (parent, args) => {
      // FIX: Standardize both to Strings to avoid Type Mismatch (4 vs "4")
      const foundUser = users.find((user) => String(user.id) === String(args.id));
      return foundUser || null;
    },
  },
  Mutation: {
    createUser: (parent, args) => {
      const { name, age, isMarried, email } = args;
      
      const newUser = {
        id: users.length + 1, // Simple auto-increment
        name,
        age,
        isMarried: isMarried || false,
        email: email || `${name.toLowerCase().replace(/\s/g, "")}@example.com`,
      };

      users.push(newUser);
      
      // IMPORTANT: You MUST return the object in a mutation
      return newUser;
    },
  },
};

// 4. Server Initialization
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀 Server ready at: ${url}`);
/*
query GetSingleUser {
  getUserById(id: 1) {
    id
    name
    email
  }
}
mutation {
  createUser(name: "John Doe", age: 25, isMarried: false) {
    id
    name
  }
}
  */