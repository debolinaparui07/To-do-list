import React, { useState } from 'react'

const App = () => {
  const [text,settext]=useState("");
  const handlechange=(a)=>{settext(a.target.value)
    console.log(a)
  };
  const [list,setlist]=useState([])
  const handleadd=()=>{setlist([...list,text])
    settext("");
  };
  const handledelete=(index)=>{
    setlist(list.filter((text,i)=>i!==index))
  };

  return (
    <>
      <h2>To Do List</h2>
      <>
       {<input type='text' value={text} onChange={handlechange}></input> /*to transfer the data to js from html */}
       <button onClick={handleadd}>Add</button>
      </>
      <div>
      <ol>
        {list.map((text,index)=>(
          <li key={index}>
            {text} <button onClick={()=>handledelete(index)}>Delete</button></li>))}
      </ol>
      </div>
    </>
  )
}

export default App