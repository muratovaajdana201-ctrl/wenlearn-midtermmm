// Q11 (Related to workload operation 4): How can we update a course title and keep its copies in enrollments consistent?
const database = db.getSiblingDB("weblearn_midterm");
const courseId = "course001";
const course = database.courses.findOne({
    _id: courseId
});

if (!course) {
    throw new Error("Course not found.");
}

const originalTitle = course.title;
const newTitle = originalTitle + " (Demo Update)";

try {
    const courseResult = database.courses.updateOne(
        { _id: courseId },
        {
            $set: {
                title: newTitle
            }
        }
    );

    print("Updated course:");
    printjson(courseResult);
    const enrollmentResult =
        database.enrollments.updateMany(
            { courseId: courseId },
            {
                $set: {
                    courseTitle: newTitle
                }
            }
        );

    print("Updated enrollment copies:");
    printjson(enrollmentResult);
    const mismatches =
        database.enrollments.countDocuments({
            courseId: courseId,
            courseTitle: {
                $ne: newTitle
            }
        });

    print(
        "Incorrect copied titles: " +
        mismatches
    );

} finally {
    database.courses.updateOne(
        { _id: courseId },
        {
            $set: {
                title: originalTitle
            }
        }
    );

    database.enrollments.updateMany(
        { courseId: courseId },
        {
            $set: {
                courseTitle: originalTitle
            }
        }
    );

    print(
        "Original title restored: " +
        originalTitle
    );
}