// Q08 (Workload operation 9): How can an existing student be enrolled in a course?
const database = db.getSiblingDB("weblearn_midterm");
const student = database.students.findOne({
    _id: "student301"
});
const course = database.courses.findOne({
    _id: "course001"
});

if (!student || !course) {
    throw new Error("Student or course not found.");
}

const result = database.enrollments.insertOne({
    _id: "enrollment301",
    studentId: student._id,
    courseId: course._id,
    courseTitle: course.title,
    enrolledAt: new Date(),
    status: "active",
    averageScore: 0,
    completedTasks: 0
});

printjson(result);

printjson(
    database.enrollments.findOne({
        _id: "enrollment301"
    })
);