const fs = require("fs");
const path = require("path");

const outputDir = path.join(__dirname, "generated");

fs.mkdirSync(outputDir, { recursive: true });

// Reproducible random generator
let seed = 2539;

function random() {
    seed = (
        Math.imul(seed, 1664525) + 1013904223
    ) >>> 0;

    return seed / 4294967296;
}

function randomInt(min, max) {
    return Math.floor(
        random() * (max - min + 1)
    ) + min;
}

function makeId(prefix, number) {
    return prefix + String(number).padStart(3, "0");
}

function dateValue(date) {
    return {
        $date: date.toISOString()
    };
}

function saveJSON(name, documents) {
    fs.writeFileSync(
        path.join(outputDir, name + ".json"),
        JSON.stringify(documents, null, 2)
    );

    console.log(name + ": " + documents.length);
}

const students = [];
const enrollments = [];
const submissions = [];

// Generate fictional instructors

const instructors = [
    {
        _id: "instructor001",
        fullName: "Demo Web Instructor",
        email: "instructor001@example.com",
        department: "Web2"
    },
    {
        _id: "instructor002",
        fullName: "Demo Database Instructor",
        email: "instructor002@example.com",
        department: "NoSQL"
    }
];

// Read course metadata from Assignment 3

const courses = JSON.parse(
    fs.readFileSync(
        path.join(__dirname, "samples", "courses.json"),
        "utf8"
    )
);

const course = courses[0];

// Prepare assessment list

const tasks = [];

for (const lecture of course.lectures) {
    tasks.push({
        taskType: "Quiz",
        taskTitle: lecture.quiz.title,
        week: lecture.lectureNumber,
        weight: 12 - lecture.lectureNumber
    });

    if (lecture.liveCoding) {
        tasks.push({
            taskType: "Live Coding",
            taskTitle: lecture.liveCoding.title,
            week: lecture.lectureNumber,
            weight: 10 - lecture.lectureNumber
        });
    }
}

tasks.push({
    taskType: "Final Test",
    taskTitle: course.finalTest.title,
    week: 10,
    weight: 4
});

// Select assessments without duplicates

function selectTasks(count) {
    const available = [...tasks];
    const selected = [];

    while (selected.length < count) {
        const totalWeight = available.reduce(
            (sum, task) => sum + task.weight,
            0
        );

        let value = random() * totalWeight;
        let index = 0;

        for (; index < available.length - 1; index++) {
            value -= available[index].weight;

            if (value < 0) {
                break;
            }
        }

        selected.push(
            available.splice(index, 1)[0]
        );
    }

    return selected.sort((a, b) => a.week - b.week);
}

// Generate different submission counts
// Each pair has 22 submissions.
// 150 pairs = 3300 submissions.

const taskCounts = [];

for (let i = 0; i < 150; i++) {
    const count = randomInt(2, 20);

    taskCounts.push(count);
    taskCounts.push(22 - count);
}

// Shuffle task counts

for (let i = taskCounts.length - 1; i > 0; i--) {
    const j = randomInt(0, i);

    [taskCounts[i], taskCounts[j]] =
        [taskCounts[j], taskCounts[i]];
}

// Generate students, enrollments and submissions

const day = 24 * 60 * 60 * 1000;

for (let i = 1; i <= 300; i++) {
    const studentId = makeId("student", i);
    const enrollmentId = makeId("enrollment", i);

    const enrolledAt = new Date(
        Date.UTC(2026, 8, 1) +
        randomInt(0, 29) * day
    );

    const createdAt = new Date(
        enrolledAt.getTime() -
        randomInt(1, 7) * day
    );

    students.push({
        _id: studentId,
        fullName: "Demo Student " + i,
        email: studentId + "@example.com",
        group: "SE-" + randomInt(2535, 2539),
        createdAt: dateValue(createdAt)
    });

    const selectedTasks = selectTasks(
        taskCounts[i - 1]
    );

    const scores = [];

    const studentAbility = randomInt(55, 90);

    for (const task of selectedTasks) {
        const score = Math.min(
            100,
            Math.max(
                0,
                studentAbility + randomInt(-20, 20)
            )
        );

        const submittedAt = new Date(
            enrolledAt.getTime() +
            ((task.week - 1) * 7 +
                randomInt(0, 5)) * day +
            randomInt(8, 20) * 60 * 60 * 1000
        );

        submissions.push({
            _id: makeId(
                "submission",
                submissions.length + 1
            ),
            studentId: studentId,
            courseId: course._id,
            taskType: task.taskType,
            taskTitle: task.taskTitle,
            score: score,
            submittedAt: dateValue(submittedAt)
        });

        scores.push(score);
    }

    const averageScore = Number(
        (
            scores.reduce(
                (sum, score) => sum + score,
                0
            ) / scores.length
        ).toFixed(2)
    );

    enrollments.push({
        _id: enrollmentId,
        studentId: studentId,
        courseId: course._id,
        courseTitle: course.title,
        enrolledAt: dateValue(enrolledAt),
        status: selectedTasks.length === 20
            ? "completed"
            : selectedTasks.length <= 4 && random() < 0.3
                ? "withdrawn"
                : "active",
        averageScore: averageScore,
        completedTasks: selectedTasks.length
    });
}

// Save generated JSON files

saveJSON("students", students);
saveJSON("instructors", instructors);
saveJSON("courses", courses);
saveJSON("enrollments", enrollments);
saveJSON("submissions", submissions);

console.log(
    "Total documents: " +
    (
        students.length +
        instructors.length +
        courses.length +
        enrollments.length +
        submissions.length
    )
);

console.log("Data generation completed.");