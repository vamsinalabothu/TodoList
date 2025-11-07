const todo = []
renderTodo()
function renderTodo(){
  htmlTodo = "";
  for(let i=0; i< todo.length; i++){
    const todoObj = todo[i];
    const {date,name} = todoObj;
    html = `
            <div>${name}</div>
            <div>${date}</div> 
            <button class="js-delete-btn" onclick="
            todo.splice(${i},1);
            renderTodo();
            ">Delete</button>
          `;
    htmlTodo+=html;
  }
  document.querySelector(".js-container").innerHTML = htmlTodo;
  console.log(htmlTodo);
}

function addTodo(){
  const inputEle = document.querySelector(".js-input");
  const inputVal = inputEle.value; 
  const dateEle = document.querySelector(".js-date");
  const dateVal = dateEle.value;
  if(inputVal== "" || dateVal == ""){
    alert("Please Enter Todo, Date&Time")
  }
  else{
    todo.push({
      name:inputVal,
      date:dateVal
    });
    console.log(todo);
    inputEle.value = '';
    dateEle.value = '';
    renderTodo();
  }
}