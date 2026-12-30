// Q05 (Workload operation 6): How can an administrator find a student account and its enrollment information?
const database = db.getSiblingDB("weblearn_midterm");
const result = database.students.aggregate([
    {
        $match: {
            email: "student001@example.com"
        }
    },
    {
        $lookup: {
            from: "enrollments",
            localField: "_id",
            foreignField: "studentId",
            as: "enrollments"
        }
    },
    {
        $project: {
            _id: 0,
            fullName: 1,
            email: 1,
            group: 1,
            "enrollments.courseTitle": 1,
            "enrollments.status": 1,
            "enrollments.averageScore": 1
        }
    }
]).toArray();
printjson(result);