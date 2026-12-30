// Q02 (Workload operation 2): Which quiz in Weeks 1 and 2 contains more than 10 and no more than 15 questions?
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