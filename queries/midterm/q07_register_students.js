// Q07 (Workload operation 10): How can an administrator register multiple students at once?
const database = db.getSiblingDB("weblearn_midterm");
const result = database.students.insertMany([
    {
        _id: "student301",
        fullName: "Demo Student 301",
        email: "student301@example.com",
        group: "SE-2539",
        createdAt: new Date()
    },
    {
        _id: "student302",
        fullName: "Demo Student 302",
        email: "student302@example.com",
        group: "SE-2539",
        createdAt: new Date()
    }
]);

printjson(result);

print(
    "Total students: " +
    database.students.countDocuments()
);