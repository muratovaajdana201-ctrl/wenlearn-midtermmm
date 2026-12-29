const database = db.getSiblingDB("weblearn_midterm");
const lectureFilter = {
    lectureNumber: {
        $in: [1, 2]
    },
    "quiz.questionsCount": {
        $gt: 10,
        $lte: 15
    }
};
const result = database.courses.findOne(
    {
        _id: "course001",
        lectures: {
            $elemMatch: lectureFilter
        }
    },
    {
        _id: 0,
        title: 1,
        lectures: {
            $elemMatch: lectureFilter
        }
    }
);

printjson(result);