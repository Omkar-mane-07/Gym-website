import React from 'react'
import { useRef } from 'react'

function Practice() {

  const ref = useRef(null)

const handinput = ()=>{
  console.log(ref);
  ref.current.focus();
  ref.current.style.color='red'
    ref.current.placeholder='enter value bro'
    ref.current.value='323243'

}

const toglehandler = ()=>{

  if(ref.current.style.display!='none'){
ref.current.style.display='none'
  }else{
    ref.current.style.display='inline'
  }
} 


const useref = ()=>{
  ref.current.value='0'
  ref.current.style.color='red'
}
  


  return (
    <div>
      <div>
        <input type="text" placeholder='count' ref={ref}/>
        <button onClick={useref}>click</button>
      </div>

    <h1>
      useref
    </h1>
    <button onClick={toglehandler}>togle</button>

      <input  type="text" placeholder='search' />
      <button onClick={handinput}>enter your name</button>
    </div>
  )
}

export default Practice