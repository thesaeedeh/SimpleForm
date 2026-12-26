let users = [];

let form = document.getElementById("myForm");

let tableBody = document.getElementById("tableBody");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value;
    let interest = document.getElementById("interest").value;
    let level = document.getElementById("level").value;
    let description = document.getElementById("description").value;

    if (name === "") {
        alert("لطفاً نام خود را وارد کنید");
        return;
    }

    if (age === "" || !Number.isInteger(Number(age)) || Number(age) <= 0) {
        alert("لطفاً یک سن معتبر وارد کنید");
        return;
    }

    if (interest === "") {
        alert("لطفاً علاقه مندی خود را انتخاب کنید");
        return;
    }

    if (level === "" || Number(level) < 1 || Number(level) > 10) {
        alert("میزان علاقه باید بین 1 تا 10 باشد");
        return;
    }

    let user = {
        name: name,
        age: age,
        interest: interest,
        level: level,
        description: description
    };

    users.push(user);

    showData();

    form.reset();

});


function showData() {

    tableBody.innerHTML = "";

    users.forEach(function(user) {

        let row = document.createElement("tr");

        let values = [
            user.name,
            user.age,
            user.interest,
            user.level,
            user.description
        ];

        values.forEach(function(value) {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tableBody.appendChild(row);

    });

}
