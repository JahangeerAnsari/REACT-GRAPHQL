import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
const users = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    age: 28,
    isMarried: false,
  },
  {
    id: 2,
    name: "Ankit Verma",
    email: "ankit.verma@example.com",
    age: 32,
    isMarried: true,
  },
  {
    id: 3,
    name: "Priya Singh",
    email: "priya.singh@example.com",
    age: 26,
    isMarried: false,
  },
  {
    id: 4,
    name: "Neha Gupta",
    email: "neha.gupta@example.com",
    age: 30,
    isMarried: true,
  },
  {
    id: 5,
    name: "Amit Kumar",
    email: "amit.kumar@example.com",
    age: 35,
    isMarried: true,
  },
  {
    id: 6,
    name: "Pooja Mishra",
    email: "pooja.mishra@example.com",
    age: 24,
    isMarried: false,
  },
  {
    id: 7,
    name: "Vikas Yadav",
    email: "vikas.yadav@example.com",
    age: 29,
    isMarried: false,
  },
  {
    id: 8,
    name: "Sneha Patel",
    email: "sneha.patel@example.com",
    age: 31,
    isMarried: true,
  },
  {
    id: 9,
    name: "Rohit Meena",
    email: "rohit.meena@example.com",
    age: 27,
    isMarried: false,
  },
  {
    id: 10,
    name: "Kavita Joshi",
    email: "kavita.joshi@example.com",
    age: 34,
    isMarried: true,
  },
];

// creating a server
const typeDefs = `
 type Query{
   getUsers:[User]
   getUserById(id:ID!):User
 }
 type Mutation{
  createUser(name:String!,age:Int, isMarried:Boolean):User
 }
 type User {
  id:ID
  name:String
  age:Int
  isMarried:Boolean
  email:String
 }
`
const resolvers = {
  Query:{
    getUsers:() =>{
      return users;
    },
    getUserById:(parent,args) =>{
     const id = args.id;
     return users.find((user) => user.id === id)
    }
  },
  Mutation:{
   createUser:(parent,args) =>{
   const {name,age,isMarried} = args;
   const newUser ={
      id:(users.length +1),
      name,
      age,
      isMarried,
      email
    
   };
   users.push(newUser)
   }
  }
}
const server = new ApolloServer({
typeDefs,resolvers
});
//Extract the server
 const {url} = await startStandaloneServer(server,{
    listen:{port:4000}
 });
 console.log(`Server is running at: ${url}`);
 