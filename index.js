const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());
app.use(cors());

app.post("/save", (req, res) => {
    const url = "mongodb+srv://<db_username>:fglC4kZ5xi777P6A@cluster0.c5rqp4r.mongodb.net/?appName=Cluster0";
    const con = new MongoClient(url);
    const db = con.db("rating27june26");
    const coll = db.collection("rating");
    const doc = {"name": req.body.name, "ratings": req.body.ratings};

    coll.insertOne(doc)
    .then(response => {
        res.send(response);
    })
    .catch(error => {
        res.send(error);
    });
});

app.listen(9000, () => {
    console.log("ready @ 9000");
});