const dayNamesEng = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let currentRenderedDay = -1;

function updateDateTime() {
    const now = new Date();
    const currentDayOfWeek = now.getDay();
    
    const dayNameElement = document.getElementById("current-day");
    if (dayNameElement) {
        dayNameElement.textContent = dayNamesEng[currentDayOfWeek];
    }

    const timeElement = document.getElementById("current-time");
    if (timeElement) {
        timeElement.textContent = now.toLocaleTimeString("ru-RU", { hour12: false });
    }

    const dateElement = document.getElementById("current-date");
    if (dateElement) {
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = String(now.getFullYear()).slice(-2);
        dateElement.textContent = `${day}.${month}.${year}`;
    }

    if (currentDayOfWeek !== currentRenderedDay) {
        renderSchedule(now);
    }
}

function renderSchedule(now) {
    currentRenderedDay = now.getDay();
    
    const tomorrowTarget = new Date(now);
    tomorrowTarget.setDate(now.getDate() + 1);
    const tomorrowDayOfWeek = tomorrowTarget.getDay();

    const todayData = trainingSchedule[currentRenderedDay];
    const tomorrowData = trainingSchedule[tomorrowDayOfWeek];

    renderCardContent("today-title", "today-exercises", todayData);
    renderCardContent("tomorrow-title", "tomorrow-exercises", tomorrowData);
}

function renderCardContent(titleId, listId, data) {
    const titleElement = document.getElementById(titleId);
    const listElement = document.getElementById(listId);

    if (!titleElement || !listElement) return;

    listElement.innerHTML = "";

    if (data && data.exercises && data.exercises.length > 0) {
        titleElement.textContent = data.title;
        data.exercises.forEach((exercise, index) => {
            const li = document.createElement("li");
            li.className = "exercise-item";
            li.textContent = exercise;
            li.style.animationDelay = `${index * 0.08}s`;
            listElement.appendChild(li);
        });
    } else {
        titleElement.textContent = data ? data.title : "Отдых";
        const li = document.createElement("li");
        li.className = "rest-day-message";
        li.textContent = data && data.customMessage ? data.customMessage : "Восстановление";
        listElement.appendChild(li);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    updateDateTime();
    setInterval(updateDateTime, 1000);
});