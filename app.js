const entries = [];

const studentNameInput = document.getElementById("studentName");
const studentIdInput = document.getElementById("studentId");
const courseForm = document.getElementById("courseForm");
const courseTitleInput = document.getElementById("courseTitle");
const courseScoreInput = document.getElementById("courseScore");
const tableBody = document.getElementById("courseTableBody");
const errorBanner = document.getElementById("errorBanner");
const evaluateBtn = document.getElementById("evaluateBtn");
const resetBtn = document.getElementById("resetBtn");
const summaryCard = document.getElementById("summaryCard");
const displayStudent = document.getElementById("displayStudent");
const displayLetter = document.getElementById("displayLetter");
const displayAverage = document.getElementById("displayAverage");
const displayCount = document.getElementById("displayCount");
const displayFeedback = document.getElementById("displayFeedback");

function showError(message) {
    errorBanner.textContent = message;
    errorBanner.hidden = false;
}

function clearError() {
    errorBanner.textContent = "";
    errorBanner.hidden = true;
}

function scoreToLetter(score) {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    return "F";
}

function buildFeedback(average) {
    if (average >= 90) return "Congratulations! Outstanding academic performance.";
    if (average >= 80) return "Very Good! You achieved strong results across your courses.";
    if (average >= 70) return "Good work! Keep pushing to reach the next tier.";
    if (average >= 60) return "Satisfactory. Consider reviewing weaker subjects for next term.";
    return "Needs improvement. Let's focus on extra practice and tutoring.";
}

function renderTable() {
    tableBody.innerHTML = "";

    if (entries.length === 0) {
        const emptyRow = document.createElement("tr");
        emptyRow.className = "empty-row";
        emptyRow.innerHTML = '<td colspan="4">No courses added yet.</td>';
        tableBody.appendChild(emptyRow);
        return;
    }

    entries.forEach((item, index) => {
        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = item.title;

        const scoreCell = document.createElement("td");
        scoreCell.textContent = item.score.toFixed(1);

        const letterCell = document.createElement("td");
        letterCell.textContent = scoreToLetter(item.score);

        const actionCell = document.createElement("td");
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "btn-remove";
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", () => {
            entries.splice(index, 1);
            renderTable();
            summaryCard.hidden = true;
        });

        actionCell.appendChild(removeBtn);
        row.append(titleCell, scoreCell, letterCell, actionCell);
        tableBody.appendChild(row);
    });
}

courseForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearError();

    const title = courseTitleInput.value.trim();
    const rawScore = courseScoreInput.value.trim();
    const score = Number(rawScore);

    if (!title) {
        showError("Enter a course title before adding.");
        return;
    }

    if (rawScore === "" || Number.isNaN(score) || score < 0 || score > 100) {
        showError("Enter a valid score between 0 and 100.");
        return;
    }

    entries.push({ title, score });
    courseTitleInput.value = "";
    courseScoreInput.value = "";
    courseTitleInput.focus();
    renderTable();
});

evaluateBtn.addEventListener("click", () => {
    clearError();

    if (entries.length === 0) {
        showError("Add at least one course to evaluate.");
        return;
    }

    const total = entries.reduce((acc, item) => acc + item.score, 0);
    const average = total / entries.length;
    const studentName = studentNameInput.value.trim() || "Unnamed Student";
    const studentId = studentIdInput.value.trim();

    displayStudent.textContent = studentId ? `${studentName} (${studentId})` : studentName;
    displayAverage.textContent = `${average.toFixed(2)}%`;
    displayCount.textContent = String(entries.length);
    displayLetter.textContent = scoreToLetter(average);
    displayFeedback.textContent = buildFeedback(average);
    summaryCard.hidden = false;
});

resetBtn.addEventListener("click", () => {
    entries.length = 0;
    studentNameInput.value = "";
    studentIdInput.value = "";
    courseTitleInput.value = "";
    courseScoreInput.value = "";
    clearError();
    renderTable();
    summaryCard.hidden = true;
});
