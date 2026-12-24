# WebLearn — MongoDB Design Patterns

## 1. Embedding Pattern

The Embedding Pattern is used in the Courses collection.

Lectures and the final test are stored directly inside the course document as embedded data.

**Example:**
```json
{
  "_id": "course001",
  "title": "Web Technologies",
  "lectures": [
    {
      "lectureNumber": 1,
      "title": "Introduction to HTML"
    },
    {
      "lectureNumber": 2,
      "title": "Introduction to CSS"
    }
  ],
  "finalTest": {
    "title": "Web Technologies Final Test",
    "questionsCount": 30
  }
}
```

**Reason:**

Lectures and the final test belong to one course. They are usually accessed together with course information. Embedding reduces the need for additional queries.

## 2. Referencing Pattern

The Referencing Pattern connects different collections using IDs.

For example:
- `instructorId` connects Courses with Instructors.
- `studentId` connects Enrollments and Submissions with Students.
- `courseId` connects Enrollments and Submissions with Courses.

**Example:**
```json
{
  "_id": "enrollment001",
  "studentId": "student001",
  "courseId": "course001",
  "status": "active"
}
```

**Reason:**

Students can enroll in different courses, and courses can have many students. References avoid unnecessary duplication of student and course information.

## 3. Computed Pattern

The Computed Pattern stores previously calculated values to make frequent reads faster.

In WebLearn, the Enrollments collection stores:
- `averageScore`
- `completedTasks`

**Example:**
```json
{
  "_id": "enrollment001",
  "studentId": "student001",
  "courseId": "course001",
  "averageScore": 85,
  "completedTasks": 12
}
```

**Reason:**

The platform can display a student's progress without calculating the average score and completed task count every time.

These values must be updated when a student submits a new task or receives a new score.

## Conclusion

WebLearn uses three MongoDB design patterns. Embedding stores course-related information together. Referencing connects separate collections without unnecessary duplication. The Computed Pattern improves progress-reading performance by storing calculated values. Together, these patterns support the main operations of the university learning platform.