import React, { useEffect, useState } from 'react'

function Useeffects() {

    const [count,setCount] = useState(0)


    const Increses = ()=>{
        setCount(count + 1)
    }

    const Decreses = ()=>{
        setCount(count - 1)
    }

     useEffect(()=>{
        Increses()
     },[])
  return (
    <div>
        <h1>
            {count}
        </h1>
        <button onClick={Increses}>
            incraese
        </button>
        <button onClick={Decreses}>
            decreses
        </button>
    </div>
  )
}

export default Useeffects