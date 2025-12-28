import { useState,useEffect } from 'react'

import './App.css'

function App() {
  const [message, setMessage] = useState(0)
  useEffect(()=>{
    fetch("http://localhost:4000/api/message")
     .then((res)=>res.json())
     .then((data)=> setMessage(data.message))
     .catch((err)=>{
      console.error("Error:",err)
     })
  },[])
  return (
    <>
      <h1>Welcome to AshDev</h1>
      <h3>This is the frontend demo</h3>
      <h2>Data {message}</h2>
    </>
  )
}

export default App
