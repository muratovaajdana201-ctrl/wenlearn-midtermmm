// Q12 (Workload operation 5): How can we save a live coding result and update student progress?
const database = db.getSiblingDB("weblearn_midterm");
const filter = { studentId: "student301", courseId: "course001" };

if (!database.enrollments.findOne({ ...filter, status: "active" })) {
    throw new Error("Active enrollment not found. Run Q07 and Q08 first.");
}

if (database.submissions.findOne({ ...filter, taskTitle: "Live Coding Week 1" })) {
    throw new Error("Live coding result already exists.");
}

printjson(database.submissions.insertOne({
    _id: "submission_demo002",
    ...filter,
    taskType: "Live Coding",
    taskTitle: "Live Coding Week 1",
    score: 90,
    submittedAt: new Date()
}));

const progress = database.submissions.aggregate([
    { $match: filter },
    { $group: { _id: null, average: { $avg: "$score" } } }
]).toArray()[0];

printjson(database.enrollments.updateOne(filter, {
    $set: { averageScore: Number(progress.average.toFixed(2)) },
    $inc: { completedTasks: 1 }
}));

printjson(database.enrollments.findOne(filter));
