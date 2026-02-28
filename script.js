// SE2020 - Web and Mobile Technologies
// Lab 05 - Advanced HTML DOM Manipulation
// IT24100015 Lakshika A.P.K


window.onload = function () {

    // 5. DOM Methods: Finding Elements
    var headings = document.getElementsByTagName("h1");
    var mainHeading = headings[0];

    var images = document.images;
    var mainImage = images[0];

    var forms = document.forms;
    var travelerForm = forms[0];

    // 6. Document Object Properties
    console.log("Page URL: " + document.URL);
    console.log("Last Modified: " + document.lastModified);
    document.title = "Travel Adventures - DOM Lab";

    // 7. Change text style using DOM style object
    mainHeading.style.color = "#036";          // already blue but done by JS now
    mainHeading.style.fontSize = "32px";
    mainHeading.style.fontFamily = "Arial";

    // 8. Background Properties: change page background after 2 seconds
    setTimeout(function () {
        document.body.style.backgroundColor = "#f5f5f5";
    }, 2000);

    // 9.1 Mouse Events on image (border on hover)
    mainImage.onmouseover = function () {
        mainImage.style.border = "5px solid #0000ff";
    };

    mainImage.onmouseout = function () {
        mainImage.style.border = "2px solid black";
    };

    // 9.2 Keyboard Events on Name field (change background while typing)
    var nameInput = document.getElementById("name");

    nameInput.onkeyup = function () {
        nameInput.style.backgroundColor = "#FFFFCC"; // light yellow
    };

    // 9.3 Form Events – handle submit with DOM
    travelerForm.onsubmit = function (event) {
        event.preventDefault();   // stop page refresh
        addTraveler();            // custom function to add row to table
    };

    // 10. addEventListener example on Trip Cost table
    var costTable = document.getElementById("costTable");
    costTable.addEventListener("click", function () {
        alert("Trip Cost table clicked");
    });

    // 11. Image preloading and replacement
    var secondImage = new Image();
    secondImage.src = "image2.jpg";  // make sure this file exists

    var isOriginal = true;

    mainImage.ondblclick = function () {
        if (isOriginal) {
            mainImage.src = secondImage.src;
            isOriginal = false;
        } else {
            mainImage.src = "image.jpg"; // back to original
            isOriginal = true;
        }
    };

    // 13. Object Events – window resize
    window.onresize = function () {
        console.log("Window resized");
    };
};

// 12. Display Submitted Form Data in a Table
function addTraveler() {
    // read form values
    var nameValue = document.getElementById("name").value;
    var ageValue = document.getElementById("age").value;
    var emailValue = document.getElementById("email").value;

    // simple validation: do nothing if name or email empty
    if (nameValue === "" || emailValue === "") {
        alert("Please enter Name and Email");
        return;
    }

    // get table
    var table = document.getElementById("travelerTable");

    // add new row at end
    var newRow = table.insertRow(-1);

    // create cells
    var nameCell = newRow.insertCell(0);
    var ageCell = newRow.insertCell(1);
    var emailCell = newRow.insertCell(2);
    var actionCell = newRow.insertCell(3);

    // set cell text
    nameCell.textContent = nameValue;
    ageCell.textContent = ageValue;
    emailCell.textContent = emailValue;

    // create Delete button
    var deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    // when clicked, remove this row
    deleteButton.onclick = function () {
        table.deleteRow(newRow.rowIndex);
    };

    actionCell.appendChild(deleteButton);

    // clear form
    document.getElementById("travelerForm").reset();
    document.getElementById("name").focus();
}

// ===============================
// Task 1: DOM Traversal
// ===============================

let formContainer = form.parentNode;
let inputs = form.children;

for (let i = 0; i < inputs.length; i++) {
    // change background of all INPUT fields
    if (inputs[i].tagName === "INPUT") {
        inputs[i].style.backgroundColor = "#eef";
        console.log("Child tag:", inputs[i].tagName);
    }
}

// ===============================
// Task 2: Dynamic traveler counter
// ===============================

let countPara = document.createElement("p");
countPara.id = "travelerCount";
countPara.innerText = "Total Registered Travelers: 0";
document.body.appendChild(countPara);

function updateCount() {
    // rows length includes header row, so -1
    let count = table.rows.length - 1;
    countPara.innerText = "Total Registered Travelers: " + count;
}


// ===============================
// Form Submit + Conditional Styling

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let age = parseInt(document.getElementById("age").value);
    let email = document.getElementById("email").value;

    // Create new row
    let row = table.insertRow();

    row.insertCell(0).innerText = name;
    row.insertCell(1).innerText = age;
    row.insertCell(2).innerText = email;

    let actionCell = row.insertCell(3);
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    actionCell.appendChild(deleteBtn);

    // Conditional styling based on age
    if (age < 18) {
        row.style.backgroundColor = "#fff3cd"; // under 18
    } else if (age >= 60) {
        row.style.backgroundColor = "#d1ecf1"; // senior
    }

    updateCount();
    form.reset();
});


// ===============================
// Task 4: Real-time form validation
// ===============================

let submitBtn = document.querySelector("input[type='submit']");
let nameInput = document.getElementById("name");
let ageInput = document.getElementById("age");
let emailInput = document.getElementById("email");

function validateForm() {
    if (
        nameInput.value.trim() === "" ||
        ageInput.value.trim() === "" ||
        emailInput.value.trim() === ""
    ) {
        submitBtn.disabled = true;
    } else {
        submitBtn.disabled = false;
    }
}

nameInput.addEventListener("input", validateForm);
ageInput.addEventListener("input", validateForm);
emailInput.addEventListener("input", validateForm);


// ===============================
// Task 5: Dynamic filtering by age group

let ageFilter = document.getElementById("ageFilter");

if (ageFilter) {
    ageFilter.onchange = function () {
        let filter = this.value;
        let rows = table.rows;

        for (let i = 1; i < rows.length; i++) {
            let age = parseInt(rows[i].cells[1].innerText, 10);

            rows[i].style.display = "table-row"; // reset

            if (filter === "under18" && age >= 18)
                rows[i].style.display = "none";

            if (filter === "adult" && (age < 18 || age >= 60))
                rows[i].style.display = "none";

            if (filter === "senior" && age < 60)
                rows[i].style.display = "none";
        }
    };
}


// ===============================
// Task 6: Event delegation for delete buttons

table.addEventListener("click", function (e) {
    if (e.target.tagName === "BUTTON") {
        let row = e.target.parentNode.parentNode;
        row.remove();
        updateCount();
    }
});