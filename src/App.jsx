import React from 'react'

const App = () => {
  function mouseenter(){
    console.log("Mouse Entered")
  }
  const btnclicked=()=>{
    console.log("Button Clicked")
  }
  
  const inputchanged=(event)=>{
    console.log("Input Changed", event.target.value)
  }
  return (
    <div>
      <button onMouseEnter={mouseenter} onClick={btnclicked}>
        Click the button
      </button>
      <input type="text" onChange={inputchanged} />
    </div>
  )
}

export default App
