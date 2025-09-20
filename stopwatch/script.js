// Get DOM elements
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('laps');

// Initialize variables
let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;
let lapCounter = 1;

// Function to format time
function formatTime(ms) {
    const date = new Date(ms);
    const minutes = String(date.getUTCMinutes()).padStart(2, '0');
    const seconds = String(date.getUTCSeconds()).padStart(2, '0');
    const milliseconds = String(date.getUTCMilliseconds()).padStart(3, '0').slice(0, 2);
     return `${minutes}:${seconds}:${milliseconds}:`
}

// Update the display
function updateDisplay() {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
}

// Start the timer
function start() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timer = setInterval(updateDisplay, 10); 
        // Update every 10ms for accuracy
        isRunning = true;

        // Update button states
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        lapBtn.disabled = false;
        resetBtn.disabled = false;
    }
}

// Pause the timer
function pause() {
    if (isRunning) {
        clearInterval(timer);
        isRunning = false;

        // Update button states
        startBtn.disabled = false;
        pauseBtn.disabled = true;
    }
}

// Reset the timer
function reset() {
    clearInterval(timer);
    isRunning = false;
    elapsedTime = 0;
    display.textContent = '00:00:00.0';
    lapsList.innerHTML = '';
    lapCounter = 1;

    // Update button states
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    resetBtn.disabled = true;
    lapBtn.disabled = true;
}

// Record a lap
function recordLap() {
    if (isRunning) {
        const lapTime = display.textContent;
        const li = document.createElement('li');
         li.innerHTML = `<span>Lap ${lapCounter}</span><span>${lapTime}</span>;`
        lapsList.prepend(li); // Add new laps to the top
        lapCounter++;
    }
}

// Add event listeners to buttons
startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', recordLap);

// Initial button states
pauseBtn.disabled = true;
resetBtn.disabled = true;
lapBtn.disabled = true;