import React, { useContext } from 'react';
import { useState } from 'react';
import TodoContext from '../contexts/todo/TodoContext';

const TodoInput = () => {

    const {addTodo} = useContext(TodoContext)
    const [todoText , setTodoText] = useState("")
  
    function handleSubmit(e){
        e.preventDefault()
        if(!todoText.trim()) return
        console.log(todoText)
        addTodo(todoText)
        setTodoText('')
    }
    

    return (
         <form onSubmit={handleSubmit}>
          <input type="text" placeholder="What needs to be done" id="" 
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}/>
          <button type='submit'>Add Todo</button>
        </form>
    );
}

export default TodoInput;
