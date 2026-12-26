const database = db.getSiblingDB("weblearn_midterm");

// Check validators for all collections

database.getCollectionInfos().forEach(collection => {
    print(
        collection.name +
        " | Validation level: " +
        collection.options.validationLevel +
        " | Validation action: " +
        collection.options.validationAction
    );
});

// Test invalid submission

print("\nTesting invalid submission with score 150:");

let rejected = false;

try {
    database.submissions.insertOne({
        _id: "validation_test",
        studentId: "student001",
        courseId: "course001",
        taskType: "Quiz",
        taskTitle: "Quiz Week 1",
        score: 150,
        submittedAt: new Date()
    });
} catch (error) {
    if (error.code !== 121) {
        throw error;
    }

    rejected = true;

    print("Invalid document rejected successfully.");
    print("Error code: " + error.code);
    print("Error message: " + error.message);
    printjson(error.errInfo);
}

if (!rejected) {
    database.submissions.deleteOne({
        _id: "validation_test"
    });

    throw new Error("Validation test failed.");
}

print("\nValidation test passed.");