// Q10 (Related to workload operation 3): How can we delete an incorrect submission and recalculate student progress?
const database = db.getSiblingDB("weblearn_midterm");
const filter = {
    studentId: "student301",
    courseId: "course001"
};
const deleteResult = database.submissions.deleteOne({
    _id: "submission_demo001",
    ...filter
});

print("Deleted submission:");
printjson(deleteResult);

if (deleteResult.deletedCount !== 1) {
    throw new Error("Demo submission not found.");
}

const progress = database.submissions.aggregate([
    {
        $match: filter
    },
    {
        $group: {
            _id: null,
            average: {
                $avg: "$score"
            },
            completed: {
                $sum: 1
            }
        }
    }
]).toArray()[0];

const averageScore = progress
    ? Number(progress.average.toFixed(2))
    : 0;

const completedTasks = progress
    ? progress.completed
    : 0;

const updateResult = database.enrollments.updateOne(
    filter,
    {
        $set: {
            averageScore: averageScore,
            completedTasks: completedTasks
        }
    }
);

print("Updated progress:");
printjson(updateResult);

printjson(
    database.enrollments.findOne(filter)
);