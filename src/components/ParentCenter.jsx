function ParentCenter({ requestStatus, setRequestStatus }) {
  return (
    <section className="parent-center">
      <h2>Qendra e Prindit</h2>
      <p>Mia deshiron te shpenzoje 1,800 ALL per libra.</p>

      <div className="approval-box">
        <div>
          <h3>Kerkese per shpenzim</h3>
          <p>Book Nook</p>
        </div>

        <strong>1,800 ALL</strong>
      </div>

      <p className="status">Statusi: {requestStatus}</p>

      <div className="approval-buttons">
        <button
          className="decline"
          onClick={() => setRequestStatus("Refuzuar")}
        >
          Refuzo
        </button>

        <button onClick={() => setRequestStatus("Aprovuar")}>
          Aprovo
        </button>
      </div>
    </section>
  )
}

export default ParentCenter
