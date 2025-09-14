const userInput = document.getElementById("userInput");
const option = document.getElementById("minsSecs");
const startBtn = document.getElementById("startBtn");
const showField = document.getElementById("showField");

function startCountDown() {
    let totalSeconds = Number(userInput.value);
    if (option.value === "minutes") {
        totalSeconds *= 60;
    }
    showField.textContent = totalSeconds;

    const intervalId = setInterval(() => {
        totalSeconds--;
        showField.textContent = totalSeconds;
        if (totalSeconds <= 0) {
            clearInterval(indervalId);
            showField.textContent = "Time is up";
        }
    }, 1000);
}

startBtn.addEventListener("click", startCountDown);