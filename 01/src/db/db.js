const mongoose = require('mongoose');

async function connectDB() {
    await mongoose.connect("mongodb+srv://dubey5ur4j_db_user:xoSYBxssQpipGbGt@cluster0.gp9m9nt.mongodb.net/Boom")

    console.log("Connected to MongoDB");
}
module.exports = connectDB;