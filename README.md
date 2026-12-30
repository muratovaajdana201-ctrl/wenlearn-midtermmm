# NoSQL Midterm Project — WebLearn

## 1. Project Overview

WebLearn is an educational platform for students studying Web Technologies-1. Our website includes lectures, weekly quizzes, live coding exercises, and a final test. Students can study course materials and complete assessments.

For our NoSQL Midterm, we continued the database model from Assignment 3 and implemented it using MongoDB. Our main goal was to organize course information, student accounts, instructors, enrollments, and assessment results in one database.

The website itself is described in [WEB_README.md](WEB_README.md).

### Team Members

- Aidana Muratova
- Khanzada Nyshanbek
- Group: SE-2539
- Subject: Advanced Databases (NoSQL)

## 2. Technologies Used

| Technology | Version |
|---|---|
| MongoDB Server | 9.0.9 |
| MongoDB Shell (mongosh) | 2.14.3 |
| MongoDB Database Tools | 100.20.1 |
| Node.js | 26.14.0 |
| npm | 11.21.3 |
| MongoDB Node.js Driver | 8.0.0 |
| Git | 2.45.1 |
| Frontend | HTML, CSS, JavaScript, Bootstrap |

## 3. Database Design

Database name: `weblearn_midterm`

| Collection | Purpose | Initial documents |
|---|---|---:|
| students | Student accounts | 300 |
| instructors | Instructor information | 2 |
| courses | Course and assessment information | 1 |
| enrollments | Student enrollment and progress | 300 |
| submissions | Assessment results | 3300 |
| **Total** | | **3903** |

We currently have one course, Web Technologies-1. The database structure allows us to add more courses in the future.

### Embedding

We store lectures, quizzes, live coding information, and the final test inside the course document because students often access this information together. Our current course contains 10 lectures, 10 quizzes, 9 live coding exercises, and 1 final test.

### Referencing

Students, instructors, enrollments, and submissions are stored in separate collections and connected using String IDs. We do not embed submissions inside students or courses because the number of submissions increases over time.

## 4. Schema Design Patterns

### Computed Pattern

We store `averageScore` and `completedTasks` inside enrollment documents. This allows us to display student progress without calculating all submission results every time. When a submission is added or deleted, the enrollment progress must also be updated.

### Extended Reference Pattern

We store `courseTitle` inside enrollment documents together with `courseId`. This allows us to display the course name without a lookup. The disadvantage is that when a course title changes, its copies in enrollment documents must also be updated.

## 5. Schema Validation and Indexes

We use MongoDB `$jsonSchema` validation for all five collections. The rules cover required fields, String IDs, BSON data types, date fields, scores between 0 and 100, allowed assessment types, allowed enrollment statuses, and a lectures array of exactly 10 elements.

All collections use `validationLevel: "strict"` and `validationAction: "error"`.

We also created indexes for student emails, enrollments, and submission queries.

## 6. Repository Structure

```text
wenlearn-midtermmm/
├── app/
│   ├── db.js
│   ├── read_lecture.js
│   ├── register_students.js
│   ├── package.json
│   └── package-lock.json
├── data/
│   ├── samples/
│   ├── generated/
│   ├── generate.js
│   ├── import_data.js
│   └── verify_data.js
├── schema/
│   ├── create_collections.js
│   └── test_validation.js
├── queries/
│   └── midterm/
├── docs/
│   ├── a3/
│   └── midterm/
├── css/, js/, img/, *.html   (website)
├── .env.example
├── .gitignore
├── README.md
└── WEB_README.md
```

## 7. Installation and Database Setup

MongoDB Server, mongosh, MongoDB Database Tools, Node.js, npm, and Git must be installed. The commands below are for Windows CMD.

### Step 1. Clone the repository

```cmd
git clone https://github.com/muratovaajdana201-ctrl/wenlearn-midtermmm.git
cd wenlearn-midtermmm
```

### Step 2. Start a clean MongoDB instance

We use port 27018 so that the existing database on port 27017 is not changed.

```cmd
set "WEBLEARN_TEST_DIR=%TEMP%\weblearn-rebuild-%RANDOM%"
mkdir "%WEBLEARN_TEST_DIR%"
mongod --dbpath "%WEBLEARN_TEST_DIR%" --port 27018 --bind_ip 127.0.0.1
```

Keep this terminal open. Run all following commands in a second terminal, in the project directory.

### Step 3. Create collections, validators, and indexes

```cmd
mongosh --port 27018 --file schema/create_collections.js
```

### Step 4. Test schema validation

```cmd
mongosh --port 27018 --file schema/test_validation.js
```

The script tries to insert a submission with a score of 150. MongoDB must reject it with error code 121.

### Step 5. Generate the dataset

```cmd
node data/generate.js
```

The generator creates fictional students, instructors, enrollments, and assessment results. No real student data is used. A fixed random seed makes the results reproducible.

### Step 6. Import students with mongoimport

```cmd
mongoimport --port 27018 --db weblearn_midterm --collection students --file data/generated/students.json --jsonArray --stopOnError
```

Expected result: 300 documents imported.

### Step 7. Import the remaining collections

```cmd
mongosh --port 27018 --file data/import_data.js
```

This script uses `insertMany()` for instructors, courses, enrollments, and submissions. The database now contains 3903 documents.

### Step 8. Verify the dataset

```cmd
mongosh --port 27018 --file data/verify_data.js
```

| Verification | Expected result |
|---|---:|
| Missing references | 0 |
| Incorrect enrollment progress | 0 |
| Incorrect copied course titles | 0 |
| Minimum score | 35 |
| Maximum score | 100 |
| Average submission score | 72.40 |

| Month (2026) | Submissions |
|---|---:|
| September | 935 |
| October | 1562 |
| November | 776 |
| December | 27 |
| **Total** | **3300** |

The dataset is intentionally not distributed equally across months.

## 8. MongoDB Queries

| Query | Workload operation | What it does |
|---|---|---|
| Q01 | 1. View lectures | View lecture information |
| Q02 | 2. Open quizzes | Open a weekly quiz |
| Q03 | 4. View student progress | View student progress |
| Q04 | 4. View student progress | View assessment history |
| Q05 | 6. Find student accounts | Find a student account |
| Q06 | 7. Open final test | Open the final test |
| Q07 | 10. Register students | Register new students |
| Q08 | 9. Enroll students | Enroll a student in a course |
| Q09 | 3. Submit quiz results | Submit a quiz result |
| Q10 | 3. Submit quiz results (correction) | Delete an incorrect submission |
| Q11 | 4. View student progress (related) | Update a course title and its copies |
| Q12 | 5. Submit live coding results | Save a live coding result and update progress |

Run the scripts in this order on a freshly populated database. Q08 needs the student created by Q07, Q09 needs the enrollment from Q08, and Q10 deletes the submission from Q09.

```cmd
mongosh --port 27018 --file queries/midterm/q01_get_lecture.js
mongosh --port 27018 --file queries/midterm/q02_get_quiz.js
mongosh --port 27018 --file queries/midterm/q03_student_progress.js
mongosh --port 27018 --file queries/midterm/q04_assessment_history.js
mongosh --port 27018 --file queries/midterm/q05_student_account.js
mongosh --port 27018 --file queries/midterm/q06_final_test.js
mongosh --port 27018 --file queries/midterm/q07_register_students.js
mongosh --port 27018 --file queries/midterm/q08_enroll_student.js
mongosh --port 27018 --file queries/midterm/q09_submit_quiz.js
mongosh --port 27018 --file queries/midterm/q10_delete_submission.js
mongosh --port 27018 --file queries/midterm/q11_update_course_title.js
mongosh --port 27018 --file queries/midterm/q12_submit_live_coding.js
```

### Data Consistency

When a quiz result is added or deleted, the enrollment progress must be updated. When the course title changes, the copied titles in enrollments must also be updated. These operations involve multiple documents, so if one update succeeds and another fails, the data may become inconsistent. We can verify and recalculate these values. In a production system, we would consider transactions with a MongoDB replica set.

## 9. MongoDB Node.js Driver

### Install dependencies

```cmd
npm --prefix app ci
```

### Environment variables

Create a `.env` file in the project root from the template:

```cmd
copy .env.example .env
```

Then set these values in `.env`:

```env
MONGODB_URI=mongodb://127.0.0.1:27018
MONGODB_DB=weblearn_midterm
```

The `.env` file and `node_modules` are excluded from Git.

### READ operation

```cmd
node --env-file=.env app/read_lecture.js
```

Retrieves the first lecture with its quiz and live coding information.

### WRITE operation

```cmd
node --env-file=.env app/register_students.js
```

Inserts two fictional students with unique String IDs generated by `randomUUID()`.

Both scripts close the MongoDB connection after execution. The current website is a frontend prototype, so the MongoDB connection is demonstrated through separate Node.js scripts.

## 10. Documentation

### Assignment 3

- [ERD](docs/a3/erd.png)
- [CRD](docs/a3/crd.png)
- [Sample documents](data/samples/)

![ERD](docs/a3/erd.png)

### Final CRD

![Final CRD](docs/midterm/final-crd.png)

### Use Case Diagram

![Use Case Diagram](docs/midterm/use-case.png)

### Sequence Diagram

![Sequence Diagram](docs/midterm/sequence.png)

The diagrams explain the database structure, user operations, and interaction between the application and MongoDB.

## 11. AI Usage

We used AI tools to understand MongoDB concepts, identify errors, learn how to organize our documentation. 

## 12. Conclusion

During this Midterm, we implemented the database model from Assignment 3 in MongoDB. We created five collections, added validation rules, generated and imported test data, implemented CRUD queries, and connected to the database using the Node.js Driver. We also rebuilt and verified the database using a separate MongoDB instance.