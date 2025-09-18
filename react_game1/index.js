const GAME_DURATION = 20;
const API_URL = "https://jsonplaceholder.typicode.com/users";

const startBtn = document.getElementById("start-btn");
const catchBtn = document.getElementById("catch-btn");
const scoreEl  = document.getElementById("score");
const timerEl  = document.getElementById("timer");
const area     = document.getElementById("game-area");

let score = 0;
let timeLeft = GAME_DURATION;
let timerId = null;
let users = [];

async function loadUsers() {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Ошибка загрузки");
        users = await res.json();
    } catch (err) {
        console.warn("Не удалось получить имена из API:", err.message);
        users = [
            { name: "Алексей" },
            { name: "Ольга" },
            { name: "Иван" },
            { name: "Мария" },
            { name: "Дмитрий" },
            { name: "Екатерина" },
            { name: "Сергей" },
            { name: "Наталья" }
        ];
    }
}

function getRandomName() {
    if (!users || users.length === 0) return "Игрок";
    const user = users[Math.floor(Math.random() * users.length)];
    return user.name || "Игрок";
}

function moveButton() {
    const areaW = area.clientWidth;
    const areaH = area.clientHeight;
    const btnW = catchBtn.offsetWidth;
    const btnH = catchBtn.offsetHeight;

    const maxX = Math.max(0, areaW - btnW);
    const maxY = Math.max(0, areaH - btnH);

    const x = Math.round(Math.random() * maxX);
    const y = Math.round(Math.random() * maxY);

    catchBtn.style.left = x + "px";
    catchBtn.style.top = y + "px";
}

function startGame() {
    score = 0;
    timeLeft = GAME_DURATION;
    scoreEl.textContent = score;
    timerEl.textContent = timeLeft;
    startBtn.disabled = true;

    catchBtn.style.display = "block";
    catchBtn.style.visibility = "hidden";

    requestAnimationFrame(() => {
        moveButton();
        catchBtn.style.visibility = "visible";
    });

    if (timerId) clearInterval(timerId);
    timerId = setInterval(() => {
        timeLeft -= 1;
        timerEl.textContent = timeLeft;
        if (timeLeft <= 0) endGame();
    }, 1000);
}

function endGame() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    catchBtn.style.display = "none";
    startBtn.disabled = false;
    alert("Время вышло! Ваш счёт: " + score);
}

catchBtn.addEventListener("click", () => {
    if (!timerId) return;
    score += 1;
    scoreEl.textContent = score;
    moveButton();
    catchBtn.textContent = getRandomName();
});

startBtn.addEventListener("click", startGame);

loadUsers();
