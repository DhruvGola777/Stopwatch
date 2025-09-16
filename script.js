let timerDisplay = document.querySelector("p");
let startbtn = document.getElementById("start");
let stopbtn = document.getElementById("stop");
let resetbtn = document.getElementById("reset");
let second = 0;
let interval = null;

function updatedisplay() {
    let hrs = Math.floor(second / 3600);
    let mins = Math.floor((second % 3600) / 60);
    let secs = second % 60;

    let formattedtime =
        (hrs < 10 ? "0" : "") + hrs + ":" +
        (mins < 10 ? "0" : "") + mins + ":" +
        (secs < 10 ? "0" : "") + secs;

    timerDisplay.textContent = formattedtime;
}

function starttimer() {
    if (interval) return;
    interval = setInterval(() => {
        second++;
        updatedisplay();
    }, 1000);
    startbtn.style.backgroundColor="white";
    startbtn.style.color="black";
    startbtn.style.transition="all 0.5s ease";
}

function stoptimer() {
    clearInterval(interval);
    interval = null;
    stopbtn.style.backgroundColor="white";
    stopbtn.style.color="black";
    stopbtn.style.transition="all 0.5s ease";
    startbtn.style="none";
}

function resettimer() {
    stoptimer();
    second = 0;
    resetbtn.style.backgroundColor="white";
    resetbtn.style.color="black";
    resetbtn.style.transition="all 0.5s ease";
    startbtn.style="none";
    stopbtn.style="none";
    updatedisplay();
}
startbtn.addEventListener("click", starttimer);
stopbtn.addEventListener("click", stoptimer);
resetbtn.addEventListener("click", resettimer);

updatedisplay();
