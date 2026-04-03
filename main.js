let input = document.querySelector("#input")
let form = document.querySelector("#form")
let btn = document.getElementById("btn")
let ul = document.getElementById("list")
let warning = document.getElementById("psp")

let todos = JSON.parse(localStorage.getItem("todos")) || []

todos.forEach((item) => {
  let li = document.createElement("li")
  let del = document.createElement("button")
  li.textContent = item
  
  del.textContent = "🗑️"
  li.appendChild(del)
  ul.appendChild(li)
});
form.addEventListener("submit", (e) => {
  e.preventDefault()
  let value = input.value.trim()
  if (value === "") {
    warning.textContent = "Biror Narsa yozing...."
    warning.style.color = "red"
    setTimeout(() => {
      warning.textContent = ""
    }, 2000)
  } else {
    let li = document.createElement("li")
    let del = document.createElement("button")

    del.textContent = "🗑️"
    li.textContent = value
    li.appendChild(del)
    ul.prepend(li)
    todos.push(value)
    //saqlash
    localStorage.setItem("todos",JSON.stringify(todos))
    input.value = ""
  }
})
ul.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    let li = e.target.parentElement
    let text = li.firstChild.textContent

    li.remove()

    todos = todos.filter(item => item !== text)

    localStorage.setItem("todos", JSON.stringify(todos))
  }
})