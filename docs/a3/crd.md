
# WebLearn — Collection Relationship Diagram (CRD)

```mermaid
flowchart LR
    I["Instructors<br/>_id: string<br/>fullName<br/>email<br/>department"]
    S["Students<br/>_id: string<br/>fullName<br/>email<br/>group<br/>createdAt"]

    subgraph COURSES["Courses Collection"]
        C["Course document<br/>_id: string<br/>title<br/>description<br/>instructorId: string"]

        L["lectures array<br/>10 embedded documents<br/>lectureNumber<br/>title"]

        Q["quiz object<br/>title<br/>questionsCount"]

        LC["liveCoding object<br/>title<br/>language<br/>Weeks 1–9"]

        F["finalTest object<br/>title<br/>questionsCount<br/>maxScore"]

        C -->|"Embedded: 1 to 10"| L
        L -->|"Embedded: 1 to 1"| Q
        L -->|"Embedded: 1 to 0 or 1"| LC
        C -->|"Embedded: 1 to 1"| F
    end

  
    E["Enrollments<br/>_id: string<br/>studentId: string<br/>courseId: string<br/>courseTitle: string<br/>enrolledAt<br/>status<br/>averageScore<br/>completedTasks"]

    SUB["Submissions<br/>_id: string<br/>studentId: string<br/>courseId: string<br/>taskType<br/>taskTitle<br/>score<br/>submittedAt"]

    C -->|"N:1 instructorId"| I
    E -->|"N:1 studentId"| S
    E -->|"N:1 courseId"| C
    SUB -->|"N:1 studentId"| S
    SUB -->|"N:1 courseId"| C
```

## Embedding

We embed lectures, quizzes, live coding sections and the final test inside the courses collection because they belong to the same course and are frequently accessed together. The array is limited to ten lectures.

## Referencing

We use String-based references to connect students, instructors, courses, enrollments and submissions. These documents can be accessed and updated independently.

## Growth Control

Submissions are stored in a separate collection because their number grows as students complete assessments. We do not store an unlimited submissions array inside a student or course document.

## Collections

The database contains five collections:
- students
- instructors
- courses
- enrollments
- submissions
