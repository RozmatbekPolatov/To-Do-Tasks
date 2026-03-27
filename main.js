let input = document.querySelector("#input")
let form = document.querySelector("#form")
let btn = document.getElementById("btn")
let ul = document.getElementById("list")

form.addEventListener("submit",(e)=>{
  e.preventDefault()
  if(input.value.trim() !== ""){
    let li = document.createElement("li")
    let del = document.createElement("button")
    del.textContent = "🗑️"
    li.textContent = input.value
    li.appendChild(del)
    ul.appendChild(li)
    input.value = ""
  }
})

ul.addEventListener("click", (e)=>{
  if(e.target.tagName === "BUTTON") {
    e.target.parentElement.remove()
  }
})