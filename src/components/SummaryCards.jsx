function SummaryCards({ balance, saved, goal, progress, saveMoney, walletIcon, taskIcon, savingsIcon }) {
  return (
    <section className="cards">
      <div className="card">
        <img src={walletIcon} alt="Wallet" />
        <h3>Balanca</h3>
        <h2>{balance} ALL</h2>
        <p>Parate e fituara nga detyrat.</p>
      </div>

      <div className="card">
        <img src={taskIcon} alt="Tasks" />
        <h3>Detyra e dites</h3>
        <h2>Rregullo krevatin</h2>
        <p>Shperblimi: 200 ALL</p>
      </div>

      <div className="card">
        <img src={savingsIcon} alt="Savings" />
        <h3>Qellimi</h3>
        <h2>Biciklete e re</h2>
        <p>{saved} ALL nga {goal} ALL</p>

        <div className="progress">
          <div className="progress-fill" style={{ width: progress + "%" }}></div>
        </div>

        <button className="save-button" onClick={saveMoney}>
          Kurse 500 ALL
        </button>
      </div>
    </section>
  )
}

export default SummaryCards