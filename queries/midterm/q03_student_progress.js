// Q03 (Workload operation 4): Which students have an average score above 80 or have completed no more than 5 tasks?
const database = db.getSiblingDB("weblearn_midterm");
const result = database.enrollments.find(
    {
        $and: [
            {
                courseId: "course001"
            },
            {
                status: {
                    $ne: "withdrawn"
                }
            },
            {
                $or: [
                    {
                        averageScore: {
                            $gt: 80
                        }
                    },
                    {
                        completedTasks: {
                            $lte: 5
                        }
                    }
                ]
            }
        ]
    },
    {
        _id: 0,
        studentId: 1,
        courseTitle: 1,
        averageScore: 1,
        completedTasks: 1
    }
).sort({
    averageScore: -1,
    studentId: 1
}).limit(5).toArray();
printjson(result);