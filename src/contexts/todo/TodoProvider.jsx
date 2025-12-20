import React, { useEffect, useState } from 'react';

import TodoContext from './TodoContext';

export default function TodoProvider({children}){
    
    const [todoList , setTodoList] = useState(() => {
        const savedTodos = localStorage.getItem('todos');
        return savedTodos? 
            JSON.parse(savedTodos) : []
        }        
    )
    const [id , setId] = useState(0)
    const [filter , setFilter] = useState('all')
  
    const addTodo = (text) =>{
        setTodoList(list =>[...list , {
      id : id,
      text,
      completed: false
    }])
    setId(previd => previd + 1)
    }

    
    const toggleTodo = (id) =>{
        setTodoList(prev =>
            prev.map( todo =>
                todo.id === id ? {
                    ...todo,
                    completed : !todo.completed 
                }
                : todo
            )
        )
    }

    const filteredTodos = todoList.filter( todo => {
        if (filter === 'active') return !todo.completed
        if (filter === 'completed') return todo.completed
        return true
    }
    )

    const deleteTodo = (id) =>{
        setTodoList(prev =>
            prev.filter( todo => 
                todo.id !== id
            )
        )
    }

    const editTodo = (id , text) =>{
        setTodoList(prev =>
            prev.map( todo =>
                todo.id === id ? {
                    ...todo,
                    text  
                }
                : todo
            )
        )

    }
    
    const clearCompleted = () =>{
        setTodoList(prev =>
            prev.filter( todo =>
                !todo.completed
            )
        )
    }


    useEffect(() => {
        
        localStorage.setItem('todos', JSON.stringify(todoList));
    
    }, [todoList]);
    
    return (
        <TodoContext.Provider value={{ todoList : filteredTodos, setTodoList, addTodo , toggleTodo , setFilter , deleteTodo , editTodo , filter, fullList: todoList ,clearCompleted}}>
            {children}
        </TodoContext.Provider>
    );
}

