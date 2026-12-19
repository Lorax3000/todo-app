// useState - функция React, которая даёт компоненту память
import { useState } from 'react'
// Наш компонент: одна строка задачи
import TaskItem from './TaskItem'
// Стили для этого файла
import './App.css'

// App - главный компонент, родитель. Собирает весь экран
function App() {

  // tasks - список задач сейчас, setTasks - функция, которая его меняет
  // В скобках useState - начальное значение (пока 3 тестовые задачи)

  const [tasks, setTasks] = useState([
    // id - уникальный номер, text - текст, completed - сделано или нет
    {id: 1, text: "ToDo-Project", completed: false},
    {id: 2, text: "3D", completed: false},
    {id: 3, text: "Pixel Art", completed: false},
  ])

// До return - подготовка, внутри return - то, что видно на экране
  return (
    <>
     
    {/* Бокс со списком */}
      <div className="todo-list">
      <h1>TASK LIST</h1>
    
     {/* map проходит по массиву и для каждой задачи создаёт TaskItem */}
     {/* key - бирка для React, чтобы не путать строки */}
     {/* task={task} - передаём задачу ребёнку через props */}
       
    {tasks.map((task) => (
       <TaskItem key={task.id} task={task} />
    ))}

      </div>
      {/* Линия и отступ снизу */}
      <section id="spacer"></section>
    </>
  )
}

// Разрешаем другим файлам использовать App
export default App




//<section id="spacer"></section> это разделитель между блоками, чтобы не слипались