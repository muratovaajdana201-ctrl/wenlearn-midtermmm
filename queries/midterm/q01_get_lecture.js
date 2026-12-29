const database = db.getSiblingDB("weblearn_midterm");
const result = database.courses.findOne(
    {
        _id: "course001",
        "lectures.lectureNumber": 1
    },
    {
        _id: 0,
        title: 1,
        lectures: {
            $elemMatch: {
                lectureNumber: 1
            }
        }
    }
);
printjson(result);