import React, { useState } from 'react';

const App = () => {

  const [taskText , setTaskText] = useState("")
  const [todoList , setTodoList] = useState([])

  const submitForm = (e) => {
    e.preventDefault()
    console.log(taskText)
    setTodoList((list) =>[...list , {
      id : 1,
      text: taskText
    }])
  }

  return (
    <div>
      <div>
        
      <h1>
        Todo App
      </h1>
      <button>switch to light mode</button>
      </div>
      <div>
        <form onSubmit={submitForm}>
          <input type="text" placeholder="What needs to be done" id="" 
          onChange={(e) => setTaskText(e.target.value)}/>
          <button type='submit'>Add Todo</button>
        </form>
        
        <ul>
          {todoList.map(todo =>(
            <li key={todo.id}>{todo.text}</li>
          ))}
        </ul>
        <div>
         <button>All</button>
         <button>Active</button>
         <button>Completed</button> 
        </div>
      </div>
    </div>
  );
}

export default App;
