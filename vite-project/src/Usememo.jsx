import React, { useMemo, useState } from 'react'

function Examples() {
  const [count,setCount] = useState(0)
  const [item, setItem] = useState(10)
  
  const multicountmemo = useMemo(function multiCount(){
    console.warn("multicount");
    return item * 5
    
  },[item])
  
  
    return (
      <>
      <h1>count: {count}</h1>
      <h2>item: {item}</h2>
      <h2>{multicountmemo}</h2>
  
      <button onClick={()=>setCount(count+1)}>update count</button>
      <button onClick={()=>setItem(item*10)}>update item</button>
  
      </>
    
    )
  
}

export default Examples