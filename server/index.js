const express = require('express');
const { ApolloServer } = require('@apollo/server');
const bodyParser = require('body-parser');
const { expressMiddleware } = require("@as-integrations/express4");
const cors = require('cors');
// const {defaults:axios}=require("axios");
const axios = require("axios");

const PORT = 3000;

async function startServer() {
    const app = express();
    const server = new ApolloServer({
        typeDefs: `
            type User{
                id:ID!
                name:String!
                username:String!
                email:String
                phone:String
                website:String
            }
            type Todo{
                id:ID!
                title:String!
                completed: Boolean
                user:User
            }

            type Query {
                getTodos:[Todo]
                getAllUsers:[User]
                getUser(id:ID!):User
            }
        `,
        resolvers: {
            Todo: {
                user: async (todo) => {
                    const res = await axios.get(
                        `https://jsonplaceholder.typicode.com/users/${todo.userId}`
                    );
                    return res.data;
                }
            },
            Query: {
                getTodos: async () => {
                    const res = await axios.get("https://jsonplaceholder.typicode.com/todos")
                    return res.data
                },
                getAllUsers: async () => {
                    const res = await axios.get("https://jsonplaceholder.typicode.com/users")
                    return res.data
                },
                getUser: async (parent, { id }) => {
                    const res = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
                    return res.data
                }
            }
        },
    });

    await server.start();

    app.use(express.json());
    app.use(cors());


    app.use("/graphql", expressMiddleware(server));

    app.listen(PORT, () => {
        console.log(`server started at port ${PORT}`);
    })
}


startServer();