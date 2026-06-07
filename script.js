const input = document.getElementById("input");
const addButton = document.getElementById("add");
const clearCompletedButton = document.getElementById("clear-completed");
const list = document.getElementById("list");
const emptyMessage = document.getElementById("empty-message");

function updateEmptyMessage() {
    emptyMessage.classList.toggle("hidden", list.children.length > 0);
}

function addtodolist(task) {
    if (!task || !task.trim()) {
        return;
    }

    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    const text = document.createElement("span");
    const removeButton = document.createElement("button");

    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.addEventListener("change", function () {
        li.classList.toggle("completed", checkbox.checked);
    });

    text.textContent = task.trim();
    removeButton.type = "button";
    removeButton.textContent = "삭제";
    removeButton.addEventListener("click", function () {
        removetodolist(li);
    });

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(removeButton);
    list.appendChild(li);
    updateEmptyMessage();
}

function removetodolist(item) {
    if (!item || !item.parentElement) {
        return;
    }

    list.removeChild(item);
    updateEmptyMessage();
}

function removeCompletedItems() {
    const completedItems = list.querySelectorAll("li.completed");

    completedItems.forEach(function (item) {
        removetodolist(item);
    });
}

function handleAdd() {
    addtodolist(input.value);
    input.value = "";
    input.focus();
}

addButton.addEventListener("click", handleAdd);
clearCompletedButton.addEventListener("click", removeCompletedItems);

input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        handleAdd();
    }
});

updateEmptyMessage();
