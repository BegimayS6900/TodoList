// creation of main

let container = document.createElement('main')
container.className = 'container'
document.body.append(container)

// creation of title

let projectTitle = document.createElement('h1')
projectTitle.className = 'title'
projectTitle.innerText = 'Let`s do it...'
container.append(projectTitle)

// creation of todoBlock

let todoBlock = document.createElement('section')
todoBlock.className = 'todoBlock'
container.append(todoBlock)

// creation of inputsBox

let inputsBox = document.createElement('div')
inputsBox.className = 'inputsBox'
todoBlock.append(inputsBox)

// creation of inputTitle

let inputsTitle = document.createElement('input')
inputsTitle.type = 'text'
inputsBox.append(inputsTitle)

// creation of inputDate

let inputDate = document.createElement('input')
inputDate.type = 'date'
inputsBox.append(inputDate)

// creation of button

let addBtn = document.createElement('button')
addBtn.className = 'addBtn'
addBtn.innerText = 'Add todo'
inputsBox.append(addBtn)
addBtn.onclick = addtodo

// creation of todoList

let todoList = document.createElement('ul')
todoList.className = 'todoList'
todoBlock.append(todoList)

function addtodo () {
    if (inputsTitle.value.trim('') !== '' && inputDate.value !== ''){
        let todoItem = document.createElement('li')

        let todoTitle = document.createElement('label')
        todoTitle.innerHTML = inputsTitle.value

        let todoDate = document.createElement('label')
        todoDate.innerHTML = inputDate.value

        let checkbox = document.createElement('input')
        checkbox.type = 'checkBox'
        checkbox.onchange = editTodo

        let deleteBtn = document.createElement('button')
        deleteBtn.className = 'deleteBtn'
        deleteBtn.innerText = 'Delete'
        deleteBtn.onclick = deleteTodo

        todoItem.append(todoTitle, todoDate, checkbox, deleteBtn)
        todoList.append(todoItem)

        inputsTitle.value = ''
        inputDate.value = ''

        function deleteTodo() {
            todoItem.remove()
        }

        function editTodo (e) {
            if(e.target.checked){
                todoItem.className = 'checked'
            } else {
                todoItem.className = ''
            }
            
        }

    } else {
        alert('Пожалуиста заполните все поля!')
    }
}
