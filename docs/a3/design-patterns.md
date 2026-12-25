
# WebLearn — MongoDB Design Patterns

## 1. Computed Pattern

We use the Computed Pattern in our enrollments collection to store student progress.

### Before

```json
{
  "_id": "enrollment001",
  "studentId": "student001",
  "courseId": "course001"
}
```

### After

```json
{
  "_id": "enrollment001",
  "studentId": "student001",
  "courseId": "course001",
  "averageScore": 87.5,
  "completedTasks": 2
}
```

The average score is calculated from two submissions:

(90 + 85) / 2 = 87.5

Optimized operation: viewing student progress, estimated at 200 requests per day.

Advantage: we can display progress without recalculating the scores every time.

Trade-off: when a submission is added, updated or removed, we must update the calculated values in the enrollment document.

## 2. Extended Reference Pattern

We use the Extended Reference Pattern to store a copy of the course title inside an enrollment document.

### Before

```json
{
  "_id": "enrollment001",
  "studentId": "student001",
  "courseId": "course001",
  "averageScore": 87.5,
  "completedTasks": 2
}
```

### After

```json
{
  "_id": "enrollment001",
  "studentId": "student001",
  "courseId": "course001",
  "courseTitle": "Web Technologies-1",
  "averageScore": 87.5,
  "completedTasks": 2
}
```

Optimized operation: viewing student progress with the course title.

Advantage: we can retrieve the course title and student progress in one query without using $lookup.

Trade-off: the course title is duplicated. If the original title changes, we must also update its copies in enrollments.

## Conclusion

We selected these two patterns because students frequently need to view their progress. The Computed Pattern avoids repeated calculations, while the Extended Reference Pattern reduces additional queries.

The original submissions and courses collections remain the main sources of data. The application must keep the copied and calculated values consistent.
