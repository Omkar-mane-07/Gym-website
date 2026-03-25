
import { useEffect, useState } from 'react'
import './App.css'
import Mealcard from './Mealcard'

function Input() {
  const [data, setData ] = useState()
  const[search, setSearch] = useState('chicken')

  const input = (event)=>{
   setSearch(event.target.value)
  }


  const myfun = async ()=>{
    const fetchdata = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
   const  json = await fetchdata.json();
   setData(json.meals)
  }

  useEffect(()=>{
    myfun()
  },[])
 

  return (
    <>
      <div>
        <input onChange={input} type="search" placeholder='search' />
        <button onClick={myfun}>Search</button>
      </div>



      <div>
        <Mealcard detail={data}/>
      </div>
      </>
  )
}

export default Input
