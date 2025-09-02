import { useState } from "react";


function App(){
  const [task,setTask]=useState("")
  const [Todos,setTodos]=useState([])

  const handleChange=(e)=>{
    setTask(e.target.value)
  }

  const addTask=()=>{
    if(task.trim()!==""){
      setTodos([...Todos,task])
      setTask("")
    }
  }




const deleteTask=(index)=>{
  const newTodos=Todos.filter((_,i)=>i!==index)
  setTodos(newTodos)
}






return(
  <div>
  <h1>Todo list</h1>


<input type="text"value={task}onChange={handleChange}placeholder="enter a task"/>

<button onClick={addTask}>Add</button>

{Todos.map((item,index)=>{
  return(
<li key={index}>{item}{""}
  <button onClick={()=>deleteTask(index)}>delete</button></li>
  )})}
  
  </div>
  

)

}



export default App