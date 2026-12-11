import {MongoClient} from "mongodb";
//mongodb atlas connection
const url="mongodb+srv://harshitgts777_db_user:<5MArlIvTOa7d0Ito>@cluster0.9evajtq.mongodb.net/"
const client= new MongoClient(url);
//database name
const dbnName="fsd";
async function dbConnect(){
    try{
     await client.connect();
        console.log("connected to mongodb atlas");

    }
    catch(error){
        console.log("error while connecting to mongodb atlas",error);

    };
}