
function showMessage() {
    alert("Welcome to Smart Agriculture!");
}

function submitForm() {
    let name = document.getElementById("name").value;

    if (name == "") {
        alert("Please enter your name");
    } else {
        document.getElementById("result").innerHTML =
            "Thank you, " + name + "!";
    }
}
