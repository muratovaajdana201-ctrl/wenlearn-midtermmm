const database = db.getSiblingDB("weblearn_midterm");
function createCollection(name, schema) {
    const options = {
        validator: {
            $jsonSchema: schema
        },
        validationLevel: "strict",
        validationAction: "error"
    };
     if (database.getCollectionNames().includes(name)) {
        const result = database.runCommand({
            collMod: name,
            ...options
        });

        if (result.ok !== 1) {
            throw new Error("Could not update " + name);
        }

        print("Validator updated: " + name);
    } else {
        database.createCollection(name, options);
        print("Collection created: " + name);
    }
}

createCollection("students", {
    bsonType: "object",
    required: [
        "_id",
        "fullName",
        "email",
        "group",
        "createdAt"
    ],
    additionalProperties: false,
    properties: {
        _id: {
            bsonType: "string",
            minLength: 1
        },
        fullName: {
            bsonType: "string",
            minLength: 2
        },
        email: {
            bsonType: "string",
            pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"
        },
        group: {
            bsonType: "string",
            minLength: 1
        },
        createdAt: {
            bsonType: "date"
        }
    }
});

createCollection("instructors", {
    bsonType: "object",
    required: [
        "_id",
        "fullName",
        "email",
        "department"
    ],
    additionalProperties: false,
    properties: {
        _id: {
            bsonType: "string",
            minLength: 1
        },
        fullName: {
            bsonType: "string",
            minLength: 2
        },
        email: {
            bsonType: "string",
            pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"
        },
        department: {
            bsonType: "string",
            minLength: 1
        }
    }
});

createCollection("courses", {
    bsonType: "object",
    required: [
        "_id",
        "title",
        "description",
        "instructorId",
        "lectures",
        "finalTest"
    ],
    additionalProperties: false,
    properties: {
        _id: {
            bsonType: "string",
            minLength: 1
        },
        title: {
            bsonType: "string",
            minLength: 2
        },
        description: {
            bsonType: "string",
            minLength: 1
        },
        instructorId: {
            bsonType: "string",
            minLength: 1
        },
        lectures: {
            bsonType: "array",
            minItems: 10,
            maxItems: 10,
            items: {
                bsonType: "object",
                required: [
                    "lectureNumber",
                    "title",
                    "quiz"
                ],
                additionalProperties: false,
                properties: {
                    lectureNumber: {
                        bsonType: "number",
                        multipleOf: 1,
                        minimum: 1,
                        maximum: 10
                    },
                    title: {
                        bsonType: "string",
                        minLength: 1
                    },
                    quiz: {
                        bsonType: "object",
                        required: [
                            "title",
                            "questionsCount"
                        ],
                        additionalProperties: false,
                        properties: {
                            title: {
                                bsonType: "string",
                                minLength: 1
                            },
                            questionsCount: {
                                bsonType: "number",
                                multipleOf: 1,
                                minimum: 1
                            }
                        }
                    },
                    liveCoding: {
                        bsonType: "object",
                        required: [
                            "title",
                            "language"
                        ],
                        additionalProperties: false,
                        properties: {
                            title: {
                                bsonType: "string",
                                minLength: 1
                            },
                            language: {
                                bsonType: "string",
                                minLength: 1
                            }
                        }
                    }
                }
            }
        },
        finalTest: {
            bsonType: "object",
            required: [
                "title",
                "questionsCount",
                "maxScore"
            ],
            additionalProperties: false,
            properties: {
                title: {
                    bsonType: "string",
                    minLength: 1
                },
                questionsCount: {
                    bsonType: "number",
                    multipleOf: 1,
                    minimum: 1
                },
                maxScore: {
                    bsonType: "number",
                    minimum: 100,
                    maximum: 100
                }
            }
        }
    }
});

createCollection("enrollments", {
    bsonType: "object",
    required: [
        "_id",
        "studentId",
        "courseId",
        "courseTitle",
        "enrolledAt",
        "status",
        "averageScore",
        "completedTasks"
    ],
    additionalProperties: false,
    properties: {
        _id: {
            bsonType: "string",
            minLength: 1
        },
        studentId: {
            bsonType: "string",
            minLength: 1
        },
        courseId: {
            bsonType: "string",
            minLength: 1
        },
        courseTitle: {
            bsonType: "string",
            minLength: 1
        },
        enrolledAt: {
            bsonType: "date"
        },
        status: {
            enum: [
                "active",
                "completed",
                "withdrawn"
            ]
        },
        averageScore: {
            bsonType: "number",
            minimum: 0,
            maximum: 100
        },
        completedTasks: {
            bsonType: "number",
            multipleOf: 1,
            minimum: 0,
            maximum: 20
        }
    }
});

createCollection("submissions", {
    bsonType: "object",
    required: [
        "_id",
        "studentId",
        "courseId",
        "taskType",
        "taskTitle",
        "score",
        "submittedAt"
    ],
    additionalProperties: false,
    properties: {
        _id: {
            bsonType: "string",
            minLength: 1
        },
        studentId: {
            bsonType: "string",
            minLength: 1
        },
        courseId: {
            bsonType: "string",
            minLength: 1
        },
        taskType: {
            enum: [
                "Quiz",
                "Live Coding",
                "Final Test"
            ]
        },
        taskTitle: {
            bsonType: "string",
            minLength: 1
        },
        score: {
            bsonType: "number",
            multipleOf: 1,
            minimum: 0,
            maximum: 100
        },
        submittedAt: {
            bsonType: "date"
        }
    }
});

database.students.createIndex(
    { email: 1 },
    { unique: true }
);

database.enrollments.createIndex(
    { studentId: 1, courseId: 1 },
    { unique: true }
);

database.submissions.createIndex(
    { studentId: 1, courseId: 1, submittedAt: -1 }
);

database.submissions.createIndex(
    { courseId: 1, taskType: 1 }
);

print("Indexes created.");
print("Database: " + database.getName());
print("Collections:");
printjson(database.getCollectionNames());