const dns = require("dns");

// Bypass the problematic default DNS resolver
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.DATABASE_URL);

async function test() {
    try {
        await client.connect();
        await client.db().command({ ping: 1 });
        console.log("SUCCESS: MongoDB connected!");
    } catch (error) {
        console.log("FAILED:", error.message);
        console.log("ERROR CODE:", error.code);
    } finally {
        await client.close();
    }
}

test();