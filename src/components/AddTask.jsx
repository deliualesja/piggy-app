function AddTask({
  taskName,
  taskReward,
  setTaskName,
  setTaskReward,
  addTask,
}) {
  return (
    <section className="add-task">
      <h2>Shto detyre te re</h2>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Emri i detyres"
          value={taskName}
          onChange={(event) => setTaskName(event.target.value)}
        />

        <input
          type="number"
          placeholder="Shperblimi ne ALL"
          value={taskReward}
          onChange={(event) => setTaskReward(event.target.value)}
        />

        <button>Shto detyren</button>
      </form>
    </section>
  )
}

export default AddTask