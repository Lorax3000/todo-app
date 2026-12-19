import { useState } from 'react'
import TaskItem from './TaskItem'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    {id: 1, text: "ToDo-Project", completed: false},
    {id: 2, text: "3D", completed: false},
    {id: 3, text: "Pixel Art", completed: false},
  ])


  return (
    <>
     

      <div className="todo-list">
      <h1>TASK LIST</h1>
      
    {tasks.map((task) => (
       <TaskItem key={task.id} task={task} />
    ))}

      </div>
      <section id="spacer"></section>
    </>
  )
}

export default App




//<section id="spacer"></section> это разделитель между блоками, чтобы не слипались