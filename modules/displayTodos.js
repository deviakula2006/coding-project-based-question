export function displayTodos(data) {
    let container = document.getElementById("todos-container");

    data.forEach(todo => {
        let div = document.createElement("div");
        div.innerHTML = `
            <p><strong>${todo.title}</strong></p>
            <p>Status: ${todo.completed ? "✔ Completed" : "❌ Pending"}</p>
            <hr>
        `;
        container.appendChild(div);
    });
}
