
# WebLearn — Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    INSTRUCTORS ||--o{ COURSES : "teaches 0 to many"
    STUDENTS ||--o{ ENROLLMENTS : "has 0 to 2 in year 1"
    COURSES ||--o{ ENROLLMENTS : "has up to 600 in year 1"
    STUDENTS ||--o{ SUBMISSIONS : "makes up to 40 in year 1"
    COURSES ||--o{ SUBMISSIONS : "receives many"
    COURSES ||--|{ LECTURES : "contains 10"
    LECTURES ||--|| QUIZZES : "has 1"
    LECTURES ||--o| LIVE_CODING : "has 0 or 1"
    COURSES ||--|| FINAL_TEST : "has 1"

    STUDENTS {
        string _id PK
        string fullName
        string email
        string group
        date createdAt
    }

    INSTRUCTORS {
        string _id PK
        string fullName
        string email
        string department
    }

    COURSES {
        string _id PK
        string title
        string description
        string instructorId FK
    }

    LECTURES {
        int lectureNumber
        string title
    }

    QUIZZES {
        string title
        int questionsCount
    }

    LIVE_CODING {
        string title
        string language
    }

    FINAL_TEST {
        string title
        int questionsCount
        int maxScore
    }

    ENROLLMENTS {
        string _id PK
        string studentId FK
        string courseId FK
        date enrolledAt
        string status
        number averageScore
        int completedTasks
    }

    SUBMISSIONS {
        string _id PK
        string studentId FK
        string courseId FK
        string taskType
        string taskTitle
        int score
        date submittedAt
    }
```

## Relationships

- One instructor can teach multiple courses.
- Students and courses have a many-to-many relationship through enrollments.
- Students can make multiple submissions.
- Each course contains ten lectures and one final test.
- Each lecture contains one quiz.
- Lectures 1–9 contain one live coding section.
- Lecture 10 has no live coding section.

The estimated cardinalities are based on our current workload and the planned addition of a second course.
