function Stats({ tasks, balance, saved, completedTasks }) {
  return (
    <section className="stats">
      <h2>Statistika</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{tasks.length}</h3>
          <p>Detyra aktive</p>
        </div>

        <div className="stat-card">
          <h3>{completedTasks}</h3>
          <p>Detyra te perfunduara</p>
        </div>

        <div className="stat-card">
          <h3>{balance} ALL</h3>
          <p>Balanca aktuale</p>
        </div>

        <div className="stat-card">
          <h3>{saved} ALL</h3>
          <p>Kursime</p>
        </div>
      </div>
    </section>
  )
}

export default Stats