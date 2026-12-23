const routines = {
    monday: {
        title: "Monday: Upper A",
        summary: "Chest, back, shoulders, arms",
        exercises: [
            { id: "incline-press", name: "Incline Dumbbell Press", muscles: "Upper chest, front delts, triceps", reps: "3 x 8-12", rest: "2 min", seconds: 120 },
            { id: "chest-row", name: "Chest-supported Row", muscles: "Mid-back, lats, rear delts, biceps", reps: "3 x 8-12", rest: "90 sec", seconds: 90 },
            { id: "lat-pulldown", name: "Lat Pulldown", muscles: "Lats, biceps, mid-back", reps: "3 x 8-12", rest: "90 sec", seconds: 90 },
            { id: "converging-chest-press", name: "Converging Chest Press", muscles: "Mid and lower chest, front delts, triceps", reps: "2 x 10-12", rest: "90 sec", seconds: 90 },
            { id: "cable-lateral-raise", name: "Single-arm Cable Lateral Raise", muscles: "Side delts; left arm first", reps: "3 x 12-20 per arm", rest: "60 sec", seconds: 60 },
            { id: "reverse-pec-deck", name: "Reverse Pec Deck", muscles: "Rear delts, upper back", reps: "2 x 12-20", rest: "60 sec", seconds: 60 },
            { id: "overhead-triceps-extension", name: "A1. Overhead Cable Triceps Extension", muscles: "Triceps, especially long head", reps: "3 x 10-15", rest: "60 sec", seconds: 60 },
            { id: "bayesian-cable-curl", name: "A2. Bayesian Cable Curl", muscles: "Biceps, especially long head; left arm first", reps: "3 x 10-12 per arm", rest: "60 sec", seconds: 60 },
            { id: "rope-pushdown", name: "B1. Rope Pushdown", muscles: "Triceps lateral and medial heads", reps: "2 x 12-15", rest: "60 sec", seconds: 60 },
            { id: "rope-hammer-curl", name: "B2. Rope Hammer Curl", muscles: "Brachialis, biceps, forearms", reps: "2 x 10-15", rest: "60 sec", seconds: 60 },
            { id: "farmers-carry", name: "Farmer's Carry", muscles: "Grip, forearms, upper traps, core", reps: "10 x 35 steps", rest: "45-60 sec", seconds: 60 }
        ]
    },
    tuesday: {
        title: "Tuesday: Lower A",
        summary: "Quads, hamstrings, calves, abs",
        exercises: [
            { id: "squat", name: "Squat", muscles: "Quads, glutes, hamstrings, core", reps: "3 x 6-10", rest: "2-3 min", seconds: 150 },
            { id: "leg-press-low", name: "Leg Press, Feet Low", muscles: "Quads, glutes, hamstrings", reps: "3 x 8-12", rest: "2 min", seconds: 120 },
            { id: "seated-leg-curl-a", name: "Seated Leg Curl", muscles: "Hamstrings", reps: "3 x 10-15", rest: "90 sec", seconds: 90 },
            { id: "leg-extension-a", name: "Leg Extension", muscles: "Quads", reps: "3 x 10-15", rest: "60 sec", seconds: 60 },
            { id: "standing-calf-raise", name: "Standing Calf Raise", muscles: "Calves", reps: "3 x 10-15", rest: "60 sec", seconds: 60 },
            { id: "decline-crunch-a", name: "Decline Crunch", muscles: "Abs", reps: "3 x 10-15", rest: "60 sec", seconds: 60 },
            { id: "cable-crunch-a", name: "Cable Crunch", muscles: "Abs, obliques", reps: "3 x 10-15", rest: "60 sec", seconds: 60 },
            { id: "hanging-knee-raise", name: "Hanging Knee Raise", muscles: "Lower abs, hip flexors, grip", reps: "3 x 10-15", rest: "60 sec", seconds: 60 },
            { id: "farmers-carry-a", name: "Farmer's Carry", muscles: "Grip, forearms, upper traps, core", reps: "10 x 35 steps", rest: "45-60 sec", seconds: 60 }
        ]
    },
    thursday: {
        title: "Thursday: Upper B",
        summary: "Chest, back, shoulders, arms",
        exercises: [
            { id: "incline-press-b", name: "Incline Dumbbell Press", muscles: "Upper chest, front delts, triceps", reps: "3 x 8-12", rest: "2 min", seconds: 120 },
            { id: "lat-pulldown-neutral", name: "Neutral-grip Lat Pulldown", muscles: "Lats, biceps, mid-back", reps: "3 x 8-12", rest: "90 sec", seconds: 90 },
            { id: "seated-cable-row", name: "Seated Cable Row", muscles: "Mid-back, lats, rear delts, biceps", reps: "3 x 8-12", rest: "90 sec", seconds: 90 },
            { id: "dumbbell-shoulder-press", name: "Dumbbell Shoulder Press", muscles: "Front and side delts, triceps", reps: "3 x 6-10", rest: "2 min", seconds: 120 },
            { id: "cable-lateral-raise-b", name: "Single-arm Cable Lateral Raise", muscles: "Side delts; left arm first", reps: "3 x 12-20 per arm", rest: "60 sec", seconds: 60 },
            { id: "overhead-triceps-b", name: "A1. Overhead Cable Triceps Extension", muscles: "Triceps, especially long head", reps: "3 x 10-15", rest: "60 sec", seconds: 60 },
            { id: "single-arm-cable-curl", name: "A2. Single-arm Cable Curl", muscles: "Biceps, brachialis; left arm first", reps: "3 x 8-12 per arm", rest: "60 sec", seconds: 60 },
            { id: "rope-pushdown-b", name: "B1. Rope Pushdown", muscles: "Triceps lateral and medial heads", reps: "2 x 12-15", rest: "60 sec", seconds: 60 },
            { id: "rope-hammer-curl-b", name: "B2. Rope Hammer Curl", muscles: "Brachialis, biceps, forearms", reps: "2 x 10-15", rest: "60 sec", seconds: 60 },
            { id: "farmers-carry-b", name: "Farmer's Carry", muscles: "Grip, forearms, upper traps, core", reps: "10 x 35 steps", rest: "45-60 sec", seconds: 60 }
        ]
    },
    friday: {
        title: "Friday: Lower B",
        summary: "Lower back, hamstrings, glutes, quads, calves, abs",
        exercises: [
            { id: "back-extension", name: "Back Extension", muscles: "Lower back, glutes, hamstrings", reps: "3 x 10-15", rest: "90 sec", seconds: 90 },
            { id: "seated-leg-curl-b", name: "Seated Leg Curl", muscles: "Hamstrings", reps: "3 x 10-15", rest: "90 sec", seconds: 90 },
            { id: "leg-press-high", name: "Leg Press, Feet High and Wide", muscles: "Glutes, quads, hamstrings", reps: "3 x 10-15", rest: "2 min", seconds: 120 },
            { id: "hip-abduction", name: "Seated Hip Abduction", muscles: "Side glutes", reps: "2 x 12-20", rest: "60-90 sec", seconds: 75 },
            { id: "leg-extension-b", name: "Leg Extension", muscles: "Quads", reps: "2 x 12-15", rest: "60 sec", seconds: 60 },
            { id: "seated-calf-raise", name: "Seated Calf Raise", muscles: "Calves, soleus", reps: "3 x 12-20", rest: "60 sec", seconds: 60 },
            { id: "decline-crunch-b", name: "Decline Crunch", muscles: "Abs", reps: "3 x 10-15", rest: "60 sec", seconds: 60 },
            { id: "cable-crunch-b", name: "Cable Crunch", muscles: "Abs, obliques", reps: "3 x 10-15", rest: "60 sec", seconds: 60 },
            { id: "heavy-cable-curl", name: "Heavy Single-arm Cable Curl", muscles: "Biceps, brachialis; left arm first", reps: "3 x 5-8 per arm", rest: "2 min", seconds: 120 },
            { id: "heavy-pushdown", name: "Heavy Single-arm Pushdown", muscles: "Triceps lateral and medial heads", reps: "3 x 5-8 per arm", rest: "2 min", seconds: 120 },
            { id: "farmers-carry-f", name: "Farmer's Carry", muscles: "Grip, forearms, upper traps, core", reps: "10 x 35 steps", rest: "45-60 sec", seconds: 60 }
        ]
    }
};

const daySelector = document.getElementById("day-selector");
const workoutHeading = document.getElementById("workout-heading");
const exerciseList = document.getElementById("exercise-list");
const saveButton = document.getElementById("save-weights");
const saveStatus = document.getElementById("save-status");

let selectedDay = "monday";

function formatTimer(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    const paddedSeconds = remainingSeconds < 10 ? "0" + remainingSeconds : remainingSeconds;
    return minutes + ":" + paddedSeconds;
}

function getStorageKey(dayId) {
    return dayId + "-workout-weights";
}

function loadWeights(dayId) {
    const savedWeights = JSON.parse(localStorage.getItem(getStorageKey(dayId)));
    return savedWeights || {};
}

function saveWeights() {
    const day = routines[selectedDay];
    const weights = {};

    day.exercises.forEach(function (exercise) {
        const input = document.getElementById(selectedDay + "-" + exercise.id + "-weight");
        weights[exercise.id] = input.value;
    });

    localStorage.setItem(getStorageKey(selectedDay), JSON.stringify(weights));
    saveStatus.textContent = "Weights saved!";
}

function attachRestTimer(button) {
    let remainingSeconds = Number(button.dataset.seconds);
    let timer = null;

    button.addEventListener("click", function () {
        if (timer !== null) {
            clearInterval(timer);
        }

        remainingSeconds = Number(button.dataset.seconds);
        button.textContent = formatTimer(remainingSeconds);

        timer = setInterval(function () {
            remainingSeconds = remainingSeconds - 1;
            button.textContent = formatTimer(remainingSeconds);

            if (remainingSeconds === 0) {
                clearInterval(timer);
                timer = null;
                button.textContent = "Ready";
            }
        }, 1000);
    });
}

function renderWorkout(dayId) {
    selectedDay = dayId;
    const day = routines[dayId];
    const savedWeights = loadWeights(dayId);

    workoutHeading.innerHTML =
        "<h2>" + day.title + "</h2>" +
        "<p class=\"mute\">" + day.summary + "</p>";

    exerciseList.innerHTML = "";

    day.exercises.forEach(function (exercise) {
        const row = document.createElement("tr");
        const savedWeight = savedWeights[exercise.id] || "";

        row.innerHTML =
            "<td><strong>" + exercise.name + "</strong><small>" + exercise.muscles + "</small></td>" +
            "<td>" + exercise.reps + "</td>" +
            "<td><button type=\"button\" class=\"rest-button\" data-seconds=\"" + exercise.seconds + "\">" + exercise.rest + "</button></td>" +
            "<td><div class=\"weight-input\"><input type=\"number\" min=\"0\" step=\"0.5\" id=\"" + dayId + "-" + exercise.id + "-weight\" aria-label=\"" + exercise.name + " weight\" value=\"" + savedWeight + "\"><span>kg</span></div></td>";

        exerciseList.appendChild(row);
    });

    document.querySelectorAll(".rest-button").forEach(attachRestTimer);
    saveStatus.textContent = "";
}

Object.keys(routines).forEach(function (dayId) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = routines[dayId].title;
    button.dataset.day = dayId;

    if (dayId === selectedDay) {
        button.classList.add("active-day");
    }

    button.addEventListener("click", function () {
        document.querySelectorAll("#day-selector button").forEach(function (dayButton) {
            dayButton.classList.remove("active-day");
        });
        button.classList.add("active-day");
        renderWorkout(dayId);
    });

    daySelector.appendChild(button);
});

saveButton.addEventListener("click", saveWeights);
renderWorkout(selectedDay);

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./service-worker.js");
}

