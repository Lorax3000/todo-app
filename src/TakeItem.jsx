function TaskItem({task}) {
    return(
        <div className="todo-item">

        <p>{task.text}</p>

        </div>
    )
}

export default TaskItem