import { displayTodos } from "../modules/displayTodos.js";

let isLoggedIn = localStorage.getItem("isLoggedIn");

if (!isLoggedIn) {
    alert("Please login first!");
    window.location.href = "./login.html";
}

fetch("https://jsonplaceholder.typicode.com/todos")
    .then(res => res.json())
    .then(data => displayTodos(data));
