let sec = 0;
let min = 0;
let millisec = 0;

let TimerElem = document.getElementById("timer");

let interval = null;
let isTimerStarted = false;


function start() {
    if (isTimerStarted == true) {
        return;
    }

    isTimerStarted = true;
    interval = setInterval(function () {
        millisec += 100;
        if (millisec >= 1000) {
            sec++;
            millisec = 0;
        }

        if (sec >= 60) {
            min++;
            sec = 0;
            millisec = 0;
        }

        let secZero = sec > 9 ? "" : "0";
        let minZero = min > 9 ? "" : "0";
        let millisecZero = millisec <=0 ? "00" : "";
        let time = `${minZero}${min} : ${secZero}${sec} : ${millisecZero}${millisec}`;
        TimerElem.innerText = time;
    }, 100);
}

function Stop(){
    clearInterval(interval);
    isTimerStarted = false;
}

function Reset(){
    clearInterval(interval);
    sec = 0;
    min = 0;
    millisec = 0;

    time = `00 : 00 : 000`;
    TimerElem.innerText = time;
    isTimerStarted = false;

}