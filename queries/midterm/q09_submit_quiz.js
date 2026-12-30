// Q09 (Workload operation 3): How can we save a quiz result and update student progress?
const database = db.getSiblingDB("weblearn_midterm");
const enrollmentFilter = {
    studentId: "student301",
    courseId: "course001",
    status: "active"
};

const enrollment = database.enrollments.findOne(
    enrollmentFilter
);

if (!enrollment) {
    throw new Error("Active enrollment not found.");
}

const submission = {
    _id: "submission_demo001",
    studentId: "student301",
    courseId: "course001",
    taskType: "Quiz",
    taskTitle: "Quiz Week 1",
    score: 88,
    submittedAt: new Date()
};

const existing = database.submissions.findOne({
    studentId: submission.studentId,
    courseId: submission.courseId,
    taskType: submission.taskType,
    taskTitle: submission.taskTitle
});

if (existing) {
    throw new Error("Quiz result already exists.");
}


const insertResult = database.submissions.insertOne(
    submission
);

print("Inserted quiz result:");
printjson(insertResult);

const progress = database.submissions.aggregate([
    {
        $match: {
            studentId: "student301",
            courseId: "course001"
        }
    },
    {
        $group: {
            _id: null,
            average: {
                $avg: "$score"
            }
        }
    }
]).toArray()[0];

// Update enrollment

const updateResult = database.enrollments.updateOne(
    enrollmentFilter,
    {
        $set: {
            averageScore: Number(
                progress.average.toFixed(2)
            )
        },
        $inc: {
            completedTasks: 1
        }
    }
);

print("Updated enrollment:");
printjson(updateResult);

printjson(
    database.enrollments.findOne(
        enrollmentFilter
    )
);