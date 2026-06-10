function addHabit() {
    let input = document.getElementById("habitInput");
    let habit = input.value.trim();

    if (habit === "") {
        alert("Enter a habit");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <input type="checkbox">
        <span>${habit}</span>
    `;

    let checkbox = li.querySelector("input");

    checkbox.addEventListener("change", function () {
        if (this.checked) {
            li.classList.add("completed");
        } else {
            li.classList.remove("completed");
        }
    });

    document.getElementById("habitList").appendChild(li);

    input.value = "";
}