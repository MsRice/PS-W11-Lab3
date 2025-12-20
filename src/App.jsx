import React, { useContext } from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import TodoItem from './components/TodoItem';
import TodoProvider from './contexts/todo/TodoProvider';
import ThemeContext from './contexts/theme/ThemeContext';

const App = () => {

  const {theme ,toggleTheme} = useContext(ThemeContext)
  console.log(theme)
  return (

    <div className={`container container-${theme}`}>
      <div className='card'>
        <div className='title'>
          <h1>
            Todo App
          </h1>
          <button onClick={toggleTheme}>switch to {theme} mode</button>
        </div>
        <div className='sub-card'>
          <TodoInput />
          <TodoItem />
          <TodoList />
        </div>
      </div>
    </div>
  );
}

export default App;
