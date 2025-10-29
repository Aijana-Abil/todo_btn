const taskNameInp = document.querySelector(".form_task-name")
const taskDateInp = document.querySelector(".form_date")
const taskCreateBtn = document.querySelector(".form_create")
const tasksDiv = document.querySelector(".tasks")
const form = document.querySelector(".form")

const addDeleteFunctionToBtn = () => {
        const tasks = document.querySelectorAll(".task")
        tasks.forEach(task => {
                const deleteBtn = task.querySelector("button.task__delete")
                deleteBtn.addEventListener("click", () => {
                        tasksDiv.removeChild(deleteBtn.parentNode)
                        localStorage.setItem("tasks", tasksDiv.innerHTML)
                })
            })
}

const alltasks = localStorage.getItem("tasks")
tasksDiv.innerHTML = alltasks
addDeleteFunctionToBtn()

//helper function
const datetimeFormatter = (datetime) => {
    const date = datetime.split("T")[0].split("-").reverse().join(".")
    const time = datetime.split("T")[1]
    const formattedDatetime = `${date} - ${time}`
    return formattedDatetime
}

const createTask = (title, date) => {
const taskHTML = `
    <div class="task">
         <h4 class="task__title">${title}</h4>
          <span class="task__datetime">
                <img src="./assets/images/calendar.svg">
                 ${datetimeFormatter(date)}
         </span>
         <button class="task__delete">
             <img src="./assets/images/close.svg">
        </button>
     </div>
` 
    return taskHTML
}

taskCreateBtn.addEventListener("click", () => {
     if(!(taskNameInp.value && taskDateInp.value)){
        alert("Заполните все поля")
        return
     }
        const newTask = createTask(taskNameInp.value, taskDateInp.value) 
        const alltasks = tasksDiv.innerHTML + newTask
        tasksDiv.innerHTML = alltasks 
        taskNameInp.value = null
        taskDateInp.value = null
        localStorage.setItem("tasks", alltasks)
        addDeleteFunctionToBtn()
        
       
})

//localStorage  -локальное хранилище
// localStorage.setItem("name", JSON.stringify([1,2,3,"5"]))
//JSON - javascript object notation === формат отправки данных между backend and frontent
//  JSON.parse(localStorage.getItem("name"))
// localStorage.removeItem("name")
// localStorage.clear()

//sessionStorage 
// работает также как локаль и очищвется после перегрузки