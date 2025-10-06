// making some variables for the stopwatch
let timer; // will store the timer thing (setInterval)
let isRunning = false; // to check if stopwatch is running or not
let elapsedTime = 0; // how much time has passed in ms

// grabbing all the stuff from html
const display = document.getElementById('display');
const startButton = document.getElementById('start');
const stopButton = document.getElementById('stop');
const resetButton = document.getElementById('reset');

// this function will show the time on the screen
function updateDisplay() {
    // turning the ms into hours, minutes, and seconds
    const seconds = Math.floor((elapsedTime / 1000) % 60);
    const minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    const hours = Math.floor((elapsedTime / (1000 * 60 * 60)) % 24);
    
    // adding 0 in front if less than 10 and showing it
    display.textContent = 
        (hours < 10 ? '0' + hours : hours) + ':' + 
        (minutes < 10 ? '0' + minutes : minutes) + ':' + 
        (seconds < 10 ? '0' + seconds : seconds);
}

// this starts the stopwatch
function startTimer() {
    // only start if it’s not already running
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
            elapsedTime += 1000; // add 1 second
            updateDisplay(); // show new time
        }, 1000);
    }
}

// this stops the stopwatch
function stopTimer() {
    // only stop if it’s running
    if (isRunning) {
        clearInterval(timer); // stop counting
        isRunning = false;
    }
}

// this resets everything back to 0
function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    elapsedTime = 0;
    updateDisplay();
}

// connecting the buttons to the functions
startButton.addEventListener('click', startTimer);
stopButton.addEventListener('click', stopTimer);
resetButton.addEventListener('click', resetTimer);


// getting the lap button and list from html
const lapButton = document.getElementById('lap');
const lapsList = document.getElementById('laps');
// ...existing code...


function updateDisplay() {
    const seconds = Math.floor((elapsedTime / 1000) % 60);
    const minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    const hours = Math.floor((elapsedTime / (1000 * 60 * 60)) % 24);

    display.textContent =
        (hours < 10 ? '0' + hours : hours) + ':' +
        (minutes < 10 ? '0' + minutes : minutes) + ':' +
        (seconds < 10 ? '0' + seconds : seconds);
}

// function to make the lap times look nice
function formatTime(ms) {
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / (1000 * 60)) % 60);
    const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
    return (
        (hours < 10 ? '0' + hours : hours) + ':' +
        (minutes < 10 ? '0' + minutes : minutes) + ':' +
        (seconds < 10 ? '0' + seconds : seconds)
    );
}

// another reset but it also clears the laps
function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    elapsedTime = 0;
    updateDisplay();
    // remove all the laps from the list
    if (lapsList) lapsList.innerHTML = '';
}

// when you click lap, it adds the current time to the list
function recordLap() {
    if (!isRunning) return; // don’t do anything if not running
    if (lapsList) {
        const li = document.createElement('li');
        li.textContent = formatTime(elapsedTime);
        lapsList.appendChild(li); // add it to the list
    }
}

// lap button click
if (lapButton) lapButton.addEventListener('click', recordLap);
// ...existing code...

// theme switcher
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// check what theme the user picked before
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-theme');
}

// this switches between dark and light mode
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    // saving the choice so it stays next time
    if (body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});
