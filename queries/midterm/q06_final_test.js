const database = db.getSiblingDB("weblearn_midterm");
const result = database.courses.findOne(
    {
        _id: "course001",
        "finalTest.questionsCount": {
            $gt: 0
        }
    },
    {
        _id: 0,
        title: 1,
        finalTest: 1
    }
);
printjson(result);