import { useEffect, useState } from 'react'
import './App.css'
import { TodoProvider } from './Context/Contexttodo'

function App() {

  const [Todos , SetTodos] = useState([])

  const addTodo = (todo) => {
    SetTodos((prev)=>{ [{id : Date.now ,...todo},...prev]})
  }

  const updateTodo = (id , todo) =>{
    SetTodos((prev)=>
      prev.map((prevtodo) => {
        prevtodo.id === id ? todo : prevtodo
      }) )
  }

  const deleteTodo = (id) =>{
    SetTodos((prev) => prev.filter((todo) =>{
      todo.id != id
    }))
  }

  const toggleComplete = (id) =>{
    SetTodos((prev)=>{
      prev.map((id) =>{
        prev.id == id ? {...prev , completed: !id.completed}: id
      })
    })
  }
   useEffect(() => {
   const Todos = JSON.parse(localStorage.setItem('Todos'))
    
    if(Todos && Todos.length > 0){                                          
      SetTodos(Todos)
    }
  })

  useEffect(()=>{
    localStorage.getItem("Todos" , JSON.stringify(Todos))
  },[Todos])

  return (
    <TodoProvider value={{Todos , addTodo , updateTodo , deleteTodo , toggleComplete}}>
      <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                      <div className="mb-4">
                          {/*Tod form goes here */}
                      </div>
                      <div className="flex flex-wrap gap-y-3">
                          {/*Loop and Add TodoItem here */}
                      </div>
                </div>
      </div>
    </TodoProvider>
  )
}

export default App