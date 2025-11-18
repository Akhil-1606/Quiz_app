document.addEventListener("DOMContentLoaded", () => {
    let time = 5 * 60; // 5 minutes
    const timerDisplay = document.getElementById("timer");
    const submitBtn = document.getElementById("submitBtn");

    const timer = setInterval(() => {
        let min = Math.floor(time / 60);
        let sec = time % 60;
        sec = sec < 10 ? "0" + sec : sec;
        timerDisplay.textContent = `${min}:${sec}`;

        if (time === 10) {
            alert("Warning: Only 10 seconds left!");
        }

        if (time <= 0) {
            clearInterval(timer);
            alert("Time's up! Auto-submitting quiz...");
            submitBtn.click(); // trigger submit
        }

        time--;
    }, 1000);
});
