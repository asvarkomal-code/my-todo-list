
import { useState } from 'react'
import './App.css'

function App() {

  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  // Add new task
  const addTask = () => {
    if (task.trim() === '') {
      alert('Please enter a task')
      return
    }

    const newTask = {
      id: Date.now(),
      name: task,
      completed: false
    }

    setTasks([...tasks, newTask])
    setTask('')
  }

  // Delete task
  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((item) => item.id !== id)
    setTasks(updatedTasks)
  }

  // Mark task as completed
  const completeTask = (id) => {
    const updatedTasks = tasks.map((item) => {
      if (item.id === id) {
        return { ...item, completed: !item.completed }
      }
      return item
    })

    setTasks(updatedTasks)
  }

  return (
    <div className="main">

      <h1>My To-Do List</h1>
      <p className="subtitle">Manage your daily tasks easily</p>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="task-info">
        <p>Total Tasks: {tasks.length}</p>
        <p>
          Completed: {tasks.filter(item => item.completed).length}
        </p>
      </div>

      <div className="task-list">

        {tasks.length === 0 ? (
          <p className="empty">No tasks added yet!</p>
        ) : (

          tasks.map((item) => (
            <div className="task" key={item.id}>

              <span
                className={item.completed ? 'done' : ''}
                onClick={() => completeTask(item.id)}
              >
                {item.name}
              </span>

              <button
                className="delete"
                onClick={() => deleteTask(item.id)}
              >
                Delete
              </button>

            </div>
          ))

        )}

      </div>

    </div>
  )
}

export default App
