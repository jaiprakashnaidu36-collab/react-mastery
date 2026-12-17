import { useState } from 'react'
import AddTodo from './components/Addto'
import Todos from './components/Simpletodo'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AddTodo/>
      <Todos/>
    </>
  )
}

export default App
