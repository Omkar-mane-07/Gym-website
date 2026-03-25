import React, { useState } from 'react'
import Card from '../Card';

function Fetch() {

const [data, setData] = useState();
const [search, setSearch] = useState()


const handleinput = async ()=>{
    const fetchdata = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
    const json = await fetchdata.json()
    setData(json.meals) 
}

const searchdata = (event)=>{
    setSearch(event.target.value)
}


  return (
    <>
    <div>


   <input onChange={searchdata} type="text" placeholder='search' />
   <button onClick={handleinput}>search</button>
    </div>
    <Card detail={data}/>
</>
    
  )
}

export default Fetch