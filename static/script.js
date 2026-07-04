document.querySelector("form").addEventListener("submit", function() {

    let income = document.querySelector(
        "input[name='income']"
    ).value;

    if (income <= 0) {
        alert("Income must be greater than zero");
    }
});