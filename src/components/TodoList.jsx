import React, { useContext, useState } from 'react';
import TodoContext from '../contexts/todo/TodoContext';
import {FaPencil} from "react-icons/fa6";
import { FaRegTrashCan } from "react-icons/fa6";

const TodoList = () => {

    const {todoList, toggleTodo ,deleteTodo , editTodo} = useContext(TodoContext)

    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');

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
        <div className='todos--wrapper'>
        {

            todoList.map(el => (
                <div className='todo--wrapper' key={el.id}>

                    {editingId === el.id ? (
                            <form onSubmit={handleEditSubmit}>
                                <input
                                    type="text"
                                    value={editText}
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
            
        }
        <div >

            {todoList.length === 0 ? (
                <p>No todos yet. Add one above 👆</p>
            ) : (
                
                <div>
                    <p>{todoList.length} items left</p>
                </div>
            )}
        </div>
        </div>
    );
}

export default TodoList;
