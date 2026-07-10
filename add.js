// ------------------ DARK MODE ------------------

let theme = document.getElementById("toggle");

theme.addEventListener("click", function () {
    document.body.classList.toggle("darkmode");
});

// ------------------ DATE ------------------

let date = document.getElementById("date");

if (date) {
    let today = new Date();

    let day = String(today.getDate()).padStart(2, "0");
    let month = String(today.getMonth() + 1).padStart(2, "0");
    let year = today.getFullYear();

    date.innerText = "Date : " + day + "-" + month + "-" + year;
}

// ------------------ ATTENDANCE ------------------

let presentBtns = document.querySelectorAll(".currentpresent");
let absentBtns = document.querySelectorAll(".currentabsent");
let statusCells = document.querySelectorAll(".numbs");

let presentDisplay = document.getElementById("all");
let absentDisplay = document.getElementById("abs");
let percentageDisplay = document.getElementById("pernt");

let status = new Array(presentBtns.length).fill("");

function updateCount() {

    let present = 0;
    let absent = 0;

    status.forEach(function(value) {
        if (value === "present") {
            present++;
        } else if (value === "absent") {
            absent++;
        }
    });

    presentDisplay.innerText = present;
    absentDisplay.innerText = absent;
    percentageDisplay.innerText =
        ((present / presentBtns.length) * 100).toFixed(0) + "%";
}

presentBtns.forEach(function(btn, index) {

    btn.addEventListener("click", function() {

        status[index] = "present";

        statusCells[index].innerText = "Present";
        statusCells[index].style.color = "green";

        btn.classList.add("greenbtn");
        absentBtns[index].classList.remove("redbtn");

        updateCount();

    });

});

absentBtns.forEach(function(btn, index) {

    btn.addEventListener("click", function() {

        status[index] = "absent";

        statusCells[index].innerText = "Absent";
        statusCells[index].style.color = "red";

        btn.classList.add("redbtn");
        presentBtns[index].classList.remove("greenbtn");

        updateCount();

    });

});

// ------------------ SEARCH ------------------

let search = document.getElementById("namesearch");

search.addEventListener("keyup", function() {

    let value = search.value.toLowerCase();

    let rows = document.querySelectorAll("table tr");

    rows.forEach(function(row, index) {

        if (index === 0) return;

        let name = row.cells[1].innerText.toLowerCase();

        if (name.includes(value)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});

// ------------------ RESET ------------------

let resetBtn = document.getElementById("reset");

resetBtn.addEventListener("click", function() {

    status.fill("");

    statusCells.forEach(function(cell) {
        cell.innerText = "";
        cell.style.color = "";
    });

    presentBtns.forEach(function(btn) {
        btn.classList.remove("greenbtn");
    });

    absentBtns.forEach(function(btn) {
        btn.classList.remove("redbtn");
    });

    presentDisplay.innerText = "0";
    absentDisplay.innerText = "0";
    percentageDisplay.innerText = "0%";

    search.value = "";

    let rows = document.querySelectorAll("table tr");

    rows.forEach(function(row) {
        row.style.display = "";
    });

});

// ------------------ INITIAL ------------------

updateCount();