/*
Minutes will increment when the minute button is pressed
Seconds will increment when the seconds button is pressed
The current time that has been set will be dynamically saved with every click of the seconds or minute button

When Start button is clicked, the most recent saved time will start to countdown 

When esc button is pressed, reset the timer
When enter button is pressed, start or stop the timer 
When tab button is pressed, switch the timer on / off 

Use set interval function such that when the st/sp button is clicked, 
the seconds decreases by 1000ms.

Once the seconds count is at 0, the minutes count decreases by 1 and 
the seconds count becomes 59

*/



const timeDisplay = document.getElementById("time-displayed");

const minuteBtn = document.getElementById("min-btn");
const secondBtn = document.getElementById("sec-btn");
const startStopBtn = document.getElementById("st-sp-btn");

const resetBtn = document.getElementById("reset-btn");
const switchBtn = document.getElementById("switch-btn");

let setMinutes = document.getElementById("set-minutes");
let setSeconds = document.getElementById("set-seconds");

let numericSetMinutes = 0;
let numericSetSeconds = 0;

let stSpChange = "";




// interval control
let countdownInterval = null;

// start/stop toggle (true = next click will start)
let isStart = true;


/*Event Listenrs */
minuteBtn.addEventListener ("click", incrementMinutes)
secondBtn.addEventListener ("click", incrementSeconds)
resetBtn.addEventListener("click", resetDisplay)


startStopBtn.addEventListener("click", function(e){
    if (e.target.dataset.standsp){

        console.log("start/stop btn clicked")
    
        // Too many if statements, try calling functions in a ternary operator
        isStart? whenStartIsClicked() : whenStopIsClicked();
    }    
})    

function loadInitialtime (){
    const minsFromStorage = localStorage.getItem("minutes");
    const secsFromStorage = localStorage.getItem("seconds");
    const running = localStorage.getItem("isRunning");



    numericSetMinutes = minsFromStorage !== null ? parseInt(minsFromStorage, 10) : 0;
    numericSetSeconds = secsFromStorage !== null ? parseInt(secsFromStorage, 10) : 0;

    updateDisplay();

    if (running === "true" && (numericSetMinutes > 0 || numericSetSeconds > 0)) {
        isStart = false;
        startStopBtn.innerHTML = "STOP";
        startStopBtn.classList.add("if-stop");
        decrementSeconds();
    }

}    

loadInitialtime();


function updateDisplay(){
    setMinutes.innerHTML = numericSetMinutes < 10? `0${numericSetMinutes}` : numericSetMinutes;
    setSeconds.innerHTML = numericSetSeconds < 10? `0${numericSetSeconds}` : numericSetSeconds;

    saveToLocalStorage();
}    


// Increment buttons

function incrementMinutes (){
    numericSetMinutes = (Number.isFinite(numericSetMinutes)? numericSetMinutes : 0) + 1;

    updateDisplay();
    saveToLocalStorage();
}

function incrementSeconds (){
    numericSetSeconds = (Number.isFinite(numericSetSeconds)? numericSetSeconds : 0) + 1;
    

    // Limit seconds to 59 -> rollover to minutes 
    if(numericSetSeconds > 59){
        numericSetSeconds = 0;
        numericSetMinutes += 1;
    }

    updateDisplay();
}


// Start and stop button handlers

function whenStartIsClicked (){
    //toggle UI
    startStopBtn.classList.toggle("if-stop");
    startStopBtn.innerHTML = "STOP";
    isStart = !isStart;

    // restriction not to start timer is it is already at 00:00
    if (numericSetSeconds !== 0 || numericSetMinutes !== 0){
        decrementSeconds();
    }
    saveToLocalStorage();
}

function whenStopIsClicked (){
    startStopBtn.innerHTML = "START";
    startStopBtn.classList.remove("if-stop");
    isStart = !isStart;
    
    pauseTimer();
    saveToLocalStorage();
}


// Implementation of the Countdown

function decrementSeconds (){
    // to prevent duplicate intervals 
    if (countdownInterval !== null) 
        return;


    countdownInterval = setInterval (function(){
        // Stop when we reach the end

        if (numericSetMinutes === 0 && numericSetSeconds === 0) {
            clearInterval(countdownInterval);
            countdownInterval = null;

            // update the UI to 00:00 just in case

            numericSetMinutes = 0;
            numericSetSeconds = 0;

            updateDisplay();

            //also change UI of the st/sp button since end is reached 
            startStopBtn.innerHTML = "START";
            startStopBtn.classList.remove("if-stop");
            isStart = true;
            return; 
        }


        if (numericSetSeconds > 0) {
            numericSetSeconds -= 1;
        }

        else {
            // if seconds === 0 but we still need minute to act like minute 
            numericSetMinutes -= 1;
            numericSetSeconds = 59;
        }

        updateDisplay();

    }, 1000);
}



function decrementMinutes(){
    
    if (numericSetMinutes > 0) {
        numericSetMinutes -= 1;
        
        setMinutes.innerHTML = numericSetMinutes < 10? `0${numericSetMinutes}` : numericSetMinutes;
        
    }
    saveToLocalStorage();
}



function pauseTimer (){
    if (countdownInterval !== null) {
        clearInterval(countdownInterval);
        countdownInterval = null;
        saveToLocalStorage();
    }
}

// localStorage helpers

function saveToLocalStorage (){
    //store numeric value as strings 
    localStorage.setItem("minutes", String(numericSetMinutes));
    localStorage.setItem("seconds", String(numericSetSeconds));
    localStorage.setItem("isRunning", String(!isStart)); // timer running = isStart === false
}

function clearLocalStorageTime(){
    localStorage.removeItem("minutes");
    localStorage.removeItem("seconds");
    localStorage.removeItem("isRunning");
}

function resetDisplay(){
    pauseTimer();
    numericSetMinutes = 0;
    numericSetSeconds = 0;



    startStopBtn.innerHTML = "START";
    startStopBtn.classList.remove("if-stop");
    isStart = true;

    updateDisplay();
    clearLocalStorageTime();
}














