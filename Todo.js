
const task=document.querySelector("#task")
console.log(task)
const add=document.querySelector("#add")
console.log(add)
add.addEventListener("click",()=>{
    const taskInput=document.createElement("input")
    taskInput.type="text"
    taskInput.placeholder="Enter Your Task "
    const btnAdd =document.createElement("button")
    btnAdd.innerHTML='<i class="fa-solid fa-plus"></i>'
    btnAdd.addEventListener("click",()=>{
        const divTask=document.createElement("div")
        const text=document.createElement("span")
        text.innerText=taskInput.value
    const btnDelete =document.createElement("button")
    btnDelete.innerHTML='<i class="fa-regular fa-trash-can"></i>'
    btnDelete.addEventListener("click",()=>{
        divTask.remove()
    })

    const btnUpdate =document.createElement("button")
    btnUpdate.innerHTML='<i class="fa-solid fa-marker"></i>'
    btnUpdate.addEventListener("click",()=>{
        const updateInput=document.createElement("input")
        updateInput.type="text"
        updateInput.placeholder="Update Your Task "
        const btnUpdate=document.createElement("button")
        btnUpdate.innerText="Edit"
        btnUpdate.addEventListener("click",()=>{
            text.innerText=updateInput.value
            updateInput.remove();
            btnUpdate.remove();
        })
        divTask.append(updateInput)
        divTask.append(btnUpdate)
    })
    
   

      btnUpdate.style.backgroundColor ="blue"
      btnUpdate.style.Color ="white"
      const flex =document.createElement("div")
      flex.append(btnDelete)
      flex.append(btnUpdate)
      flex.style.display="flex"
      flex.style.gap="15px"
        divTask.append(text)
        divTask.append(flex)
        task.append(divTask)
         divTask.style.border="1px solid"
       divTask.style.display="flex"
       divTask.style.justifyContent="space-between"
       divTask.style.alignItems="center"
       divTask.style.padding="5px"
       divTask.style.marginBottom="1rem"
        btnDelete.style.backgroundColor ="red"
        btnDelete.style.Color ="white"
        taskInput.value=""
    })

    btnAdd.style.backgroundColor="green"
    btnAdd.style.Color ="white"
    
    task .innerText=""
    const input1=document.createElement("div")
    input1.append(taskInput)
    input1.append(btnAdd)
    input1.style.display="flex"
    input1.style.justifyContent="space-around"
    input1.style.padding="10px"
    input1.style.border="1px solid"
    input1.style.marginBottom="1rem"

    task.append(input1)
})