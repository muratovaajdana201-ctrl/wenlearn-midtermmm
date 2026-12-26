const database = db.getSiblingDB("weblearn_midterm");

// Check orphan references

function checkReferences(source, field, target) {
    const result = database.getCollection(source).aggregate([
        {
            $lookup: {
                from: target,
                localField: field,
                foreignField: "_id",
                as: "matchedDocuments"
            }
        },
        {
            $match: {
                "matchedDocuments.0": {
                    $exists: false
                }
            }
        },
        {
            $count: "orphans"
        }
    ]).toArray();

    const count = result.length
        ? result[0].orphans
        : 0;

    print(
        source + "." + field +
        " -> " + target +
        ": " + count + " orphan documents"
    );
}

print("REFERENCE INTEGRITY");

checkReferences(
    "courses", "instructorId", "instructors"
);

checkReferences(
    "enrollments", "studentId", "students"
);

checkReferences(
    "enrollments", "courseId", "courses"
);

checkReferences(
    "submissions", "studentId", "students"
);

checkReferences(
    "submissions", "courseId", "courses"
);

// Check submissions by month

print("\nSUBMISSIONS BY MONTH");

printjson(
    database.submissions.aggregate([
        {
            $group: {
                _id: {
                    $dateToString: {
                        format: "%Y-%m",
                        date: "$submittedAt"
                    }
                },
                total: { $sum: 1 }
            }
        },
        {
            $sort: { _id: 1 }
        }
    ]).toArray()
);

// Check assessment distribution

print("\nASSESSMENT DISTRIBUTION");

printjson(
    database.submissions.aggregate([
        {
            $group: {
                _id: "$taskType",
                total: { $sum: 1 }
            }
        },
        {
            $sort: { total: -1 }
        }
    ]).toArray()
);

// Check score distribution

print("\nSCORE STATISTICS");

printjson(
    database.submissions.aggregate([
        {
            $group: {
                _id: null,
                minimum: { $min: "$score" },
                maximum: { $max: "$score" },
                average: { $avg: "$score" }
            }
        }
    ]).toArray()
);

// Check calculated enrollment progress

print("\nCOMPUTED PROGRESS VERIFICATION");

const incorrectProgress = database.enrollments.aggregate([
    {
        $lookup: {
            from: "submissions",
            let: {
                student: "$studentId",
                course: "$courseId"
            },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $and: [
                                {
                                    $eq: [
                                        "$studentId",
                                        "$$student"
                                    ]
                                },
                                {
                                    $eq: [
                                        "$courseId",
                                        "$$course"
                                    ]
                                }
                            ]
                        }
                    }
                },
                {
                    $group: {
                        _id: null,
                        actualAverage: {
                            $avg: "$score"
                        },
                        actualCompleted: {
                            $sum: 1
                        }
                    }
                }
            ],
            as: "actualProgress"
        }
    },
    {
        $match: {
            $expr: {
                $or: [
                    {
                        $ne: [
                            "$completedTasks",
                            {
                                $ifNull: [
                                    {
                                        $arrayElemAt: [
                                            "$actualProgress.actualCompleted",
                                            0
                                        ]
                                    },
                                    0
                                ]
                            }
                        ]
                    },
                    {
                        $gt: [
                            {
                                $abs: {
                                    $subtract: [
                                        "$averageScore",
                                        {
                                            $ifNull: [
                                                {
                                                    $arrayElemAt: [
                                                        "$actualProgress.actualAverage",
                                                        0
                                                    ]
                                                },
                                                0
                                            ]
                                        }
                                    ]
                                }
                            },
                            0.0051
                        ]
                    }
                ]
            }
        }
    },
    {
        $count: "incorrect"
    }
]).toArray();

print(
    "Incorrect enrollments: " +
    (
        incorrectProgress.length
            ? incorrectProgress[0].incorrect
            : 0
    )
);

// Check copied course titles

print("\nEXTENDED REFERENCE VERIFICATION");

const incorrectTitles = database.enrollments.aggregate([
    {
        $lookup: {
            from: "courses",
            localField: "courseId",
            foreignField: "_id",
            as: "course"
        }
    },
    {
        $match: {
            $expr: {
                $ne: [
                    "$courseTitle",
                    {
                        $arrayElemAt: [
                            "$course.title",
                            0
                        ]
                    }
                ]
            }
        }
    },
    {
        $count: "incorrect"
    }
]).toArray();

print(
    "Incorrect course titles: " +
    (
        incorrectTitles.length
            ? incorrectTitles[0].incorrect
            : 0
    )
);

print("\nData verification completed.");