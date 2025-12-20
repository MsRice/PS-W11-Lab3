import React, { useContext, useState } from 'react';
import TodoContext from '../contexts/todo/TodoContext';
import {FaPencil} from "react-icons/fa6";
import { FaRegTrashCan } from "react-icons/fa6";

const TodoList = () => {

    const {todoList, toggleTodo ,deleteTodo , editTodo , filter ,fullList , clearCompleted} = useContext(TodoContext)

    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');

    const countCompleted = fullList.filter(todo => todo.completed).length;
    const countActive = fullList.filter(todo => !todo.completed).length;

    const handleCompletion = (id) => {
      toggleTodo(id)

    }
    const handleEditStart = (todo) =>{
        setEditingId(todo.id)
        setEditText(todo.text)
        
    }
    const handleEditSubmit = (e) =>{
        e.preventDefault()
        if(!editText.trim()) return

        editTodo(editingId ,editText)
        setEditingId(null)
    }

    return (
        <div className='todos--container'>
        <div className='todos--wrapper'>
        {todoList.length === 0 ? (
            <div>
                {filter ==='all' && <p>No todos yet. Add one above 👆</p>}
                {filter ==='active' && <p>No active todos. Well done! 🎉</p>}
                {filter ==='completed' && <p>No completed todos yet.</p>}
            </div>  

         ): ( 
            todoList.map(el => (
                <div className='todo--wrapper' key={el.id}>

                    {editingId === el.id ? (
                            <form className='todo--edit' onSubmit={handleEditSubmit}>
                                <input
                                    type="text"
                                    value={editText}
                                    className='edit-input'
                                    onChange={(e) => setEditText(e.target.value)}
                                    autoFocus
                                />
                            </form>     
                        
                        ):(
                            <>

                            <div className='todo--info'>
                                <input 
                                    type='checkbox' 
                                    checked={el.completed}
                                    onChange={()=>handleCompletion(el.id)}/>

                                <p style={{textDecoration : el.completed ? 'line-through': 'none'}}>
                                    {el.text}
                                </p>
                            
                            </div>
                            <div className='todo--btns'>
                                <FaPencil className="edit-btn" onClick={() => handleEditStart(el)}/> 
                                <FaRegTrashCan className="delete-btn" onClick={() => deleteTodo(el.id)} /> 
                            </div>
                            </>
                        )
                    }

                </div>
            ))
            
        ) 
        }
        </div>
        <div className='state--container'>

            {fullList.length !== 0  && (
            
           
                <div className='state--wrapper'>
                    <div>
                        
                        <p>{countActive} items left</p>

                    </div>
                    
                    <div>
                        <a onClick={clearCompleted}> Clear Completed ({countCompleted})</a>

                    </div>
                </div>
                ) 
            }
        </div>
        </div>

    );
}

export default TodoList;
