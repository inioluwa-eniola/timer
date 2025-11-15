


//REFACTORED CODE 




// if (minsFromStorage !== null && secsFromStorage !== null) {
//     numericSetMinutes = parseInt(minsFromStorage, 10);
//     numericSetSeconds = parseInt(secsFromStorage, 10);
// }    

// else {
//     // fallback to whatever is in the DOM (i.e 0)
//     numericSetMinutes = parseInt(setMinutes.innerHTML, 10) || 0;
//     numericSetSeconds = parseInt(setSeconds.innerHTML, 10) || 0;
// }    

// if (Number.isNaN(numericSetMinutes)) numericSetMinutes = 0;
// if (Number.isNaN(numericSetSeconds)) numericSetSeconds = 0;

// updateDisplay();

// function decrementSeconds(){
//     countdownInterval = setInterval (function(){
        
//         if (numericSetSeconds > 0){
//             numericSetSeconds -= 1;
//         }
        
//         else if (numericSetSeconds === 0){
//             decrementMinutes();
//             numericSetSeconds = 59;
//         }
//         else {
//             decrementMinutes();
//             numericSetSeconds = 59;
//         }
        
//         setSeconds.innerHTML = numericSetSeconds < 10 ? `0${numericSetSeconds}` : numericSetSeconds;
        
        
//     }, 1000);
    
//     saveToLocalStorage();
    
// }

// Function is activated when Start button is clicked
// function whenStartIsClicked(){
//     startStopBtn.classList.toggle("if-stop");
//     startStopBtn.innerHTML = "STOP";
//     isStart = !isStart;
    
//     if (numericSetSeconds !== 0 || numericSetMinutes !== 0){
//         decrementSeconds();
//     }
    // You can write more code on starting the countdown
// }


// Function is activated when Stop button is clicked 
// function whenStopIsClicked(){
//     startStopBtn.innerHTML = "START";
//     startStopBtn.classList.remove("if-stop");
//     isStart = !isStart;
    
//     pauseTimer()
    // You can write more code on stopping the countdown
// }






// function pauseTimer (){
//     clearInterval(countdownInterval);
//     countdownInterval = null; // allows timer to resume decrementing later
//     saveToLocalStorage();
//     //save the old time to localStorage so that refreshing the page does not clear the timer
// }


// function saveToLocalStorage(){
//     localStorage.setItem ("minutes", setMinutes.innerHTML)
//     localStorage.setItem ("seconds", setSeconds.innerHTML)
// } 

// function retrieveTime (){
//     numericSetMinutes = parseInt(localStorage.getItem("minutes"));
//     numericSetSeconds = parseInt(localStorage.getItem("seconds"));
// }

// retrieveTime()



// let numericSetMinutes = parseInt(setSeconds.innerHTML);
// let numericSetSeconds = parseInt(setSeconds.innerHTML);

// function incrementMinutes (){
//     numericSetMinutes += 1;

//     if(numericSetMinutes < 10){
//         setMinutes.innerHTML = `0${numericSetMinutes}`
//     }
    
//     else {
//         setMinutes.innerHTML = numericSetMinutes
//     }
//     console.log(numericSetMinutes)
// }


// function incrementSeconds (){
//     numericSetSeconds++;
//     if(numericSetSeconds < 10){
//         setSeconds.innerHTML = `0${numericSetSeconds}`
//     }
    
//     else {
//         setSeconds.innerHTML = numericSetSeconds
//     }
//     console.log(numericSetSeconds)
// }

// Add the .if-start class when start btn is first clicked and add the .if-stop when the stop btn is clicked


// OLD CODE USED FOR ST/SP BUTTON 
// startStopBtn.addEventListener("click", decrementTime);

// function decrementTime(){
// }


// OLD IMPLEMENTATION OF CONDITIONAL ADDITION OF 0 TO THE MINUTE DISPLAYED 
// if (numericSetMinutes < 10){
//     setMinutes.innerHTML = `0${numericSetMinutes}`;
// }

// else {
//     setMinutes.innerHTML = numericSetMinutes;
// }


// OLD IMPLEMENTATION OF SECONDS COUNTDOWN 
// if (numericSetSeconds > 0) {
//     numericSetSeconds -= 1;
//     if (numericSetSeconds < 10){
//         setSeconds.innerHTML = `0${numericSetSeconds}`;
//     }
    
//     else {
//         decrementMinutes()
//         setSeconds.innerHTML = numericSetSeconds;
//     }
// }

// else if (numericSetSeconds === 0) {
//     decrementMinutes()
//     numericSetSeconds = 59;
    

// }



// console.log(setMinutes)
// console.log(setSeconds)


// console.log(setMinutes.innerHTML)
// console.log(setSeconds.innerHTML)



// console.log(parseInt(setMinutes.innerHTML))
// console.log(parseInt(setSeconds.innerHTML))


// console.log(numericSetSeconds)