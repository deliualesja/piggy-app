import { useState, useEffect } from "react"
import "./App.css"

import Hero from "./components/Hero"
import SummaryCards from "./components/SummaryCards"
import TaskList from "./components/TaskList"
import AddTask from "./components/AddTask"
import ParentCenter from "./components/ParentCenter"
import Rewards from "./components/Rewards"
import Footer from "./components/Footer"
import Stats from "./components/Stats"

import walletIcon from "../PIGGY-icon/20.png"
import taskIcon from "../PIGGY-icon/9.png"
import savingsIcon from "../PIGGY-icon/23.png"
import rewardIcon from "../PIGGY-icon/12.png"
import gameIcon from "../PIGGY-icon/5.png"
import bikeIcon from "../PIGGY-icon/7.png"

function App() {
  const [balance, setBalance] = useState(12500)
  const [completedTasks, setCompletedTasks] = useState(0)
  const [message, setMessage] = useState("Mire se erdhe ne Piggy!")
  const [requestStatus, setRequestStatus] = useState("Ne pritje")
  const [taskName, setTaskName] = useState("")
  const [taskReward, setTaskReward] = useState("")
  const [saved, setSaved] = useState(7500)

  useEffect(() => {
    document.title = `Piggy - ${balance} ALL`
  }, [balance])

  const [tasks, setTasks] = useState([
    { name: "Rregullo krevatin", reward: 200 },
    { name: "Laj enet", reward: 300 },
    { name: "Lexo 20 minuta", reward: 150 },
  ])

  const goal = 15000
  const progress = (saved / goal) * 100

  const addMoney = (amount) => {
    setBalance(balance + amount)
    setCompletedTasks(completedTasks + 1)
    setMessage(`U shtuan ${amount} ALL ne balance.`)
  }

  const saveMoney = () => {
    if (balance >= 500) {
      setBalance(balance - 500)
      setSaved(saved + 500)
      setMessage("500 ALL u kaluan te kursimet.")
    } else {
      setMessage("Balanca nuk eshte e mjaftueshme per kursim.")
    }
  }

  const addTask = (event) => {
    event.preventDefault()

    if (taskName === "" || taskReward === "") {
      setMessage("Ploteso emrin e detyres dhe shperblimin.")
      return
    }

    const newTask = {
      name: taskName,
      reward: Number(taskReward),
    }

    setTasks([...tasks, newTask])
    setTaskName("")
    setTaskReward("")
    setMessage("Detyra e re u shtua me sukses.")
  }

  const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter((_, index) => index !== indexToDelete)
    setTasks(updatedTasks)
    setMessage("Detyra u fshi.")
  }

  return (
    <div className="app">
      <Hero />

      <div className="message-box">{message}</div>

      <SummaryCards
        balance={balance}
        saved={saved}
        goal={goal}
        progress={progress}
        saveMoney={saveMoney}
        walletIcon={walletIcon}
        taskIcon={taskIcon}
        savingsIcon={savingsIcon}
      />

      <Stats
        tasks={tasks}
        balance={balance}
        saved={saved}
        completedTasks={completedTasks}
      />

      <TaskList
        tasks={tasks}
        addMoney={addMoney}
        deleteTask={deleteTask}
      />

      <AddTask
        taskName={taskName}
        taskReward={taskReward}
        setTaskName={setTaskName}
        setTaskReward={setTaskReward}
        addTask={addTask}
      />

      <ParentCenter
        requestStatus={requestStatus}
        setRequestStatus={setRequestStatus}
      />

      <Rewards
        rewardIcon={rewardIcon}
        gameIcon={gameIcon}
        bikeIcon={bikeIcon}
      />

      <Footer />
    </div>
  )
}

export default App