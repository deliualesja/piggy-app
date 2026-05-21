function TaskList({ tasks, addMoney, deleteTask }) {
  return (
    <section className="task-list">
      <h2>Detyrat</h2>

      {tasks.map((task, index) => (
        <div className="task" key={index}>
          <span>{task.name}</span>

          <div className="task-actions">
            <strong>{task.reward} ALL</strong>

            <button
              className="task-button"
              onClick={() => addMoney(task.reward)}
            >
              Perfundo
            </button>

            <button
              className="delete-button"
              onClick={() => deleteTask(index)}
            >
              Fshi
            </button>
          </div>
        </div>
      ))}
    </section>
  )
}

export default TaskList