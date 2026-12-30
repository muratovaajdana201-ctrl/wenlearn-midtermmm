// Q04 (Workload operation 4): What are the student's latest five qualifying quiz and live coding results?
const database = db.getSiblingDB("weblearn_midterm");
const result = database.submissions.find(
    {
        studentId: "student250",
        courseId: "course001",
        taskType: {
            $in: ["Quiz", "Live Coding"]
        },
        score: {
            $not: {
                $lt: 60
            }
        },
        $nor: [
            {
                taskTitle: "Quiz Week 1"
            },
            {
                taskTitle: "Live Coding Week 1"
            }
        ]
    },
    {
        _id: 0,
        studentId: 1,
        taskTitle: 1,
        score: 1,
        submittedAt: 1
    }
).sort({
    submittedAt: -1
}).limit(5).toArray();
printjson(result);