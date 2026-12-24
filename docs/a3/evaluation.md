# WebLearn — MongoDB Model Evaluation

## 1. Indexes

Indexes improve query performance by helping MongoDB find documents faster.

The following indexes are recommended for WebLearn:

### Students Collection

```javascript
db.students.createIndex({ email: 1 }, { unique: true });
```

This index provides faster student searches by email and prevents duplicate email addresses.

### Courses Collection

```javascript
db.courses.createIndex({ title: 1 });
```

This index improves course searches by title.

### Enrollments Collection

```javascript
db.enrollments.createIndex(
  { studentId: 1, courseId: 1 },
  { unique: true }
);
```

This compound index helps find a student's enrollment in a specific course and prevents duplicate enrollments.

### Submissions Collection

```javascript
db.submissions.createIndex({ studentId: 1, submittedAt: -1 });
```

This index helps retrieve a student's submissions, with the newest submissions first.

```javascript
db.submissions.createIndex({ courseId: 1, taskType: 1 });
```

This index helps instructors find submissions by course and task type.

## 2. Strengths of the Model

- Embedding reduces additional queries when loading course information and lectures.
- Referencing reduces unnecessary duplication of student, instructor, and course data.
- The Computed Pattern makes student progress information faster to retrieve.
- Indexes improve the performance of frequently used queries.
- The model supports the main WebLearn operations.

## 3. Limitations

- Some operations require multiple queries or MongoDB `$lookup` to combine related collections.
- Computed values such as `averageScore` must be updated when new results are submitted.
- Large numbers of submissions may increase storage requirements.
- Indexes require additional storage and can make write operations slower.

## 4. Future Improvements

- Add more collections for announcements and course materials.
- Improve progress tracking with more detailed statistics.
- Monitor query performance and adjust indexes when necessary.
- Add validation rules to maintain consistent document structures.

## Conclusion

The proposed MongoDB model is suitable for the WebLearn university learning platform. It supports the main application operations and uses embedding, referencing, and computed values effectively. The selected indexes improve common queries and help maintain data consistency. The model can be extended in the future as the platform grows.