import React, { useState } from 'react';

const TodoList = () => {

  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  // Add Todo
  const addTodo = () => {
    if (newTodo.trim() === '') return;

    const newTask = {
      text: newTodo,
      completed: false
    };

    setTodos([...todos, newTask]);
    setNewTodo('');
  };

  // Delete Todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((_, index) => index !== id));
  };

  // Complete Todo
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo, index) =>
        index === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Pending Tasks
  const pendingTodos = todos.filter(
    (todo) => !todo.completed
  );

  // Completed Tasks
  const completedTodos = todos.filter(
    (todo) => todo.completed
  );

  return (
    <div>

      <h1>My Todo Application</h1>

      <input
        type="text"
        placeholder="Enter your task"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
      />

      <button onClick={addTodo}>
        Add Task
      </button>

      {todos.length === 0 ? (
        <p>No Tasks Available</p>
      ) : (
        <>
          <h2>Pending Tasks</h2>

          {pendingTodos.length === 0 ? (
            <p>No Pending Tasks</p>
          ) : (
            <ul>
              {todos.map((todo, index) => (
                !todo.completed && (
                  <li key={index}>
                    {todo.text}

                    <button onClick={() => toggleTodo(index)}>
                      Complete
                    </button>

                    <button onClick={() => deleteTodo(index)}>
                      Delete
                    </button>
                  </li>
                )
              ))}
            </ul>
          )}

          <h2>Completed Tasks</h2>

          {completedTodos.length === 0 ? (
            <p>No Completed Tasks</p>
          ) : (
            <ul>
              {todos.map((todo, index) => (
                todo.completed && (
                  <li key={index}>
                    <s>{todo.text}</s>

                    <button onClick={() => toggleTodo(index)}>
                      Undo
                    </button>

                    <button onClick={() => deleteTodo(index)}>
                      Delete
                    </button>
                  </li>
                )
              ))}
            </ul>
          )}
        </>
      )}

    </div>
  );
};

export default TodoList;