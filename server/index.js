const express=require('express');
const {ApolloServer}=require('@apollo/server');
const bodyParser=require('body-parser');
const { expressMiddleware } = require("@as-integrations/express4");
const cors=require('cors');
// const {defaults:axios}=require("axios");
const axios = require("axios");

const PORT=3000;

async function startServer(){
    const app=express();
    const server=new ApolloServer({
        typeDefs:`
            type Todo{
                id:ID!
                title:String!
                completed: Boolean
            }

            type Query {
                getTodos:[Todo]
            }
        `,
        resolvers:{
            Query:{
                getTodos: async ()=>{
                    const res=await axios.get("https://jsonplaceholder.typicode.com/todos")
                    return res.data
                }
            }
        },
    });
    
    await server.start();

    app.use(express.json());
    app.use(cors());


    app.use("/graphql",expressMiddleware(server));

    app.listen(PORT,()=>{
        console.log(`server started at port ${PORT}`);
    })
}


startServer();