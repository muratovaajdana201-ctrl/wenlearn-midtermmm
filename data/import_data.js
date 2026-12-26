const fs = require("fs");

const database = db.getSiblingDB("weblearn_midterm");

const collections = [
    "instructors",
    "courses",
    "enrollments",
    "submissions"
];

for (const name of collections) {
    const filePath = "data/generated/" + name + ".json";

    const documents = EJSON.parse(
        fs.readFileSync(filePath, "utf8")
    );

    const result = database
        .getCollection(name)
        .insertMany(documents);

    print(
        name + ": " +
        Object.keys(result.insertedIds).length +
        " documents inserted"
    );
}

print("\nData import completed.");

print("\nCollection counts:");

for (const name of database.getCollectionNames()) {
    print(
        name + ": " +
        database.getCollection(name).countDocuments()
    );
}