
# WebLearn — Collection Relationship Diagram (CRD)

## MongoDB Collections

```mermaid
flowchart TD
    I["Instructors Collection"]
    C["Courses Collection"]
    S["Students Collection"]
    E["Enrollments Collection"]
    SUB["Submissions Collection"]

    I -->|"instructorId reference"| C
    S -->|"studentId reference"| E
    C -->|"courseId reference"| E
    S -->|"studentId reference"| SUB
    C -->|"courseId reference"| SUB

    C -->|"Embedded lectures array"| L["Lectures"]
    C -->|"Embedded finalTest"| F["Final Test"]
```

## Embedding

Lectures and the final test are embedded inside the Courses collection. They belong to one course and are usually accessed together with course information.

## Referencing

Students, instructors, courses, enrollments, and submissions are connected using String-based ID references. This avoids unnecessary duplication of data and ensures consistency with the sample JSON documents.

## Collection Overview

- Students: stores student information.
- Instructors: stores instructor information.
- Courses: stores course details, lectures, and final test.
- Enrollments: connects students with courses.
- Submissions: stores student task results.
