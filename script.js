function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    try {
        let result = eval(document.getElementById("display").value);
        document.getElementById("display").value = result;
    } catch {
        alert("Invalid Input");
    }
}

let time = 0;
let interval;

function startTimer() {
    let input = document.getElementById("inputTime").value;

    if (input > 0) {
        time = input;
        document.getElementById("time").innerText = time;

        clearInterval(interval);

        interval = setInterval(() => {
            time--;
            document.getElementById("time").innerText = time;

            if (time <= 0) {
                clearInterval(interval);
                alert("Time's up!");
            }
        }, 1000);
    }
}

function stopTimer() {
    clearInterval(interval);
}

function resetTimer() {
    clearInterval(interval);
    time = 0;
    document.getElementById("time").innerText = time;
}