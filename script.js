// Contact Form Validation

document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        let name = document.getElementById("name").value.trim();

        let email = document.getElementById("email").value.trim();

        if (name === "") {
            alert("Name is required");
            event.preventDefault();
            return;
        }

        if (email === "") {
            alert("Email is required");
            event.preventDefault();
            return;
        }

        let emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Enter valid email");
            event.preventDefault();
            return;
        }

        alert("Form Submitted Successfully");
    });


// To Do List

function addTask() {

    let taskInput =
        document.getElementById("taskInput");

    let taskText =
        taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let li =
        document.createElement("li");

    li.textContent = taskText;

    let deleteButton =
        document.createElement("button");

    deleteButton.textContent = " Delete";

    deleteButton.onclick = function() {
        li.remove();
    };

    li.appendChild(deleteButton);

    document.getElementById("taskList")
        .appendChild(li);

    taskInput.value = "";
}