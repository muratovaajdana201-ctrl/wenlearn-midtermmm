const { createClient } = require("./db");

async function main() {
    const client = createClient();

    try {
        await client.connect();
        console.log("Connected to MongoDB.");

        const database = client.db(process.env.MONGODB_DB);

        const lecture = await database
            .collection("courses")
            .findOne(
                {
                    _id: "course001",
                    "lectures.lectureNumber": 1
                },
                {
                    projection: {
                        _id: 0,
                        title: 1,
                        lectures: {
                            $elemMatch: { lectureNumber: 1 }
                        }
                    }
                }
            );

        console.log("READ operation result:");
        console.log(JSON.stringify(lecture, null, 2));

    } finally {
        await client.close();
        console.log("Connection closed.");
    }
}

main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});