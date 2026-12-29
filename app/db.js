const { MongoClient } = require("mongodb");

function createClient() {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error("MONGODB_URI is not configured.");
    }

    return new MongoClient(uri);
}

module.exports = { createClient };