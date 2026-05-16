// DEPENDENCIES
const express = require("express");
const app = express();
const { MongoClient } = require("mongodb");

require("dotenv").config();
const port = process.env.PORT || 1738;
const uri = process.env.MONGODB_URI;


// MIDDLEWARE
const client = new MongoClient(uri);

// ROUTES
app.get("/", async (req, res) => {

    try {
        await client.connect();
        console.log("The database has successfully connected.");

        const db = client.db("socialMediaApi");
        console.log(`Connected to the ${db.databaseName} database.`);

        // Create structured response that can be better handled on the frontend.
        res.json({ message: `Successfully connected to the database, ${db.databaseName}.` });
    } catch (error) {
        console.error("Database connection error: ", error);

        res.status(500).json({
            message: "Failed to connect to the database."
        });
    } finally {
        await client.close();
    }
});

// PORT
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}.`);
});