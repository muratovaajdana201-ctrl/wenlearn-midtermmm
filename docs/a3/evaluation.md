
# WebLearn — MongoDB Model Evaluation

## 1. Main MongoDB Queries

### Operation 1: View a lecture (500 reads per day)

```javascript
db.courses.findOne(
  { _id: "course001" },
  {
    title: 1,
    lectures: {
      $elemMatch: { lectureNumber: 1 }
    }
  }
);
```

This query retrieves the metadata for the first lecture. Since lectures are embedded inside courses, we do not need a separate lectures collection.

### Operation 2: Load quiz information (300 reads per day)

```javascript
db.courses.findOne(
  {
    _id: "course001",
    "lectures.lectureNumber": 1
  },
  {
    _id: 0,
    "lectures.$": 1
  }
);
```

This query returns the first lecture with its embedded quiz metadata, including the quiz title and number of questions. The actual quiz content currently remains in the HTML pages.

### Operation 3: Submit a quiz result (250 writes per day)

```javascript
db.submissions.insertOne({
  _id: "submission004",
  studentId: "student001",
  courseId: "course001",
  taskType: "Quiz",
  taskTitle: "Quiz Week 2",
  score: 88,
  submittedAt: new Date()
});
```

This example shows how a new quiz result can be stored in the submissions collection without making the course document larger.

After inserting a submission, the application must recalculate the corresponding enrollment progress.

### Additional query: View student progress (200 reads per day)

```javascript
db.enrollments.findOne(
  {
    studentId: "student001",
    courseId: "course001"
  },
  {
    _id: 0,
    courseTitle: 1,
    averageScore: 1,
    completedTasks: 1
  }
);
```

This query demonstrates the Computed and Extended Reference patterns together. It retrieves the course title and calculated progress without additional queries.

These queries are proposed examples for our database model. They have not yet been executed against a running MongoDB database.

## 2. Planned Indexes

### Students

```javascript
db.students.createIndex(
  { email: 1 },
  { unique: true }
);
```

This index supports student identification by email and prevents duplicate email addresses.

### Enrollments

```javascript
db.enrollments.createIndex(
  { studentId: 1, courseId: 1 },
  { unique: true }
);
```

This compound index improves progress queries and prevents duplicate course enrollments.

### Submissions

```javascript
db.submissions.createIndex(
  { studentId: 1, courseId: 1, submittedAt: -1 }
);
```

This index supports student submission history for a selected course.

```javascript
db.submissions.createIndex(
  { courseId: 1, taskType: 1 }
);
```

This index supports filtering course submissions by assessment type.

MongoDB automatically creates a unique index on the _id field, so we do not need to create it manually.

## 3. Comparison with a Relational Model

In a relational database, we would normally store courses, lectures, quizzes, live coding tasks and final tests in separate tables. Retrieving related learning information could require multiple JOIN operations.

In our MongoDB model, we store this related information inside course documents. This allows us to retrieve learning metadata from one collection.

We still use references for students, instructors, enrollments and submissions because these documents have independent lifecycles and their numbers can increase.

## 4. Advantages

- Course and lecture metadata can be retrieved together.
- The course structure remains small and bounded.
- Student progress can be retrieved without repeated calculations.
- Additional courses can be introduced without redesigning the entire database.
- Submissions can grow independently of course documents.

## 5. Limitations

- Referenced information may require additional queries.
- Computed progress values must be kept consistent with submissions.
- Copied course titles must be updated when the original title changes.
- Indexes require additional storage and increase write costs.
- References must be validated by the application.

## 6. Changing Workload

If a course grows from ten lectures to thousands of lectures, we would reconsider embedding and move lectures into a separate collection.

If student progress requests become much more frequent, keeping computed progress in enrollments becomes even more useful.

If submission writes increase significantly, we would consider updating computed progress asynchronously when immediate consistency is not required.

## 7. Conclusion

We selected a mixed approach that combines embedding and referencing. We also applied the Computed and Extended Reference patterns to improve frequent progress queries.

This approach fits our current WebLearn platform, which contains one course, and supports the planned addition of another course in the future.

We designed the model around the expected application operations instead of separating every entity into its own collection.
