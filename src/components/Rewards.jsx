function Rewards({ rewardIcon, gameIcon, bikeIcon }) {
  return (
    <section className="rewards">
      <h2>Shperblime</h2>

      <div className="reward-grid">
        <div className="reward-card">
          <img src={rewardIcon} alt="Reward" />
          <h3>Pizza Night</h3>
          <p>2000 ALL</p>
          <button>Shkembje</button>
        </div>

        <div className="reward-card">
          <img src={gameIcon} alt="Game" />
          <h3>Extra Game Time</h3>
          <p>1500 ALL</p>
          <button>Shkembje</button>
        </div>

        <div className="reward-card">
          <img src={bikeIcon} alt="Bike" />
          <h3>Kursim per Biciklete</h3>
          <p>5000 ALL</p>
          <button>Ruaj</button>
        </div>
      </div>
    </section>
  )
}

export default Rewards