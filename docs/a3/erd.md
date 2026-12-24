
# WebLearn — Entity Relationship Diagram (ERD)

## Entities and Relationships

```mermaid
erDiagram
    INSTRUCTORS ||--o{ COURSES : teaches
    STUDENTS ||--o{ ENROLLMENTS : has
    COURSES ||--o{ ENROLLMENTS : includes
    STUDENTS ||--o{ SUBMISSIONS : makes
    COURSES ||--o{ SUBMISSIONS : contains

    INSTRUCTORS {
        ObjectId _id
        string fullName
        string email
        string department
    }

    COURSES {
        ObjectId _id
        string title
        string description
        ObjectId instructorId
        array lectures
        object finalTest
    }

    STUDENTS {
        ObjectId _id
        string fullName
        string email
        string group
        date createdAt
    }

    ENROLLMENTS {
        ObjectId _id
        ObjectId studentId
        ObjectId courseId
        date enrolledAt
        string status
    }

    SUBMISSIONS {
        ObjectId _id
        ObjectId studentId
        ObjectId courseId
        string taskType
        string taskTitle
        number score
        date submittedAt
    }
```

## Relationship Explanation

1. One instructor can teach many courses (1:N).
2. One student can enroll in many courses (1:N).
3. One course can have many students through Enrollments (1:N).
4. One student can make many submissions (1:N).
5. One course can contain many submissions (1:N).

## Design Decision

The relationship between Students and Courses is many-to-many (M:N). The Enrollments collection connects these two entities.

Lectures and the final test are embedded inside the Courses collection because they belong to one course.
