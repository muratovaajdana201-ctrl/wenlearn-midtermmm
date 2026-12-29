const { createClient } = require("./db");
const { randomUUID } = require("node:crypto");

async function main() {
    const client = createClient();

    try {
        await client.connect();
        console.log("Connected to MongoDB.");

        const database = client.db(process.env.MONGODB_DB);
        const students = database.collection("students");

        const id1 = "student-" + randomUUID();
        const id2 = "student-" + randomUUID();

        const result = await students.insertMany([
            {
                _id: id1,
                fullName: "Demo Student A",
                email: id1 + "@example.com",
                group: "SE-2539",
                createdAt: new Date()
            },
            {
                _id: id2,
                fullName: "Demo Student B",
                email: id2 + "@example.com",
                group: "SE-2539",
                createdAt: new Date()
            }
        ]);

        console.log("WRITE operation result:");
        console.log(result);

        console.log(
            "Total students:",
            await students.countDocuments()
        );

    } finally {
        await client.close();
        console.log("Connection closed.");
    }
}

main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});