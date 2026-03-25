import React from 'react'

function Mealcard({detail}) {
    console.log(detail);
    
  return (
    <div>
        {
            !detail?  "" : 
            detail.map((e)=>{
            return(
            <div>
                <img src={e.strMealThumb} />
                
            </div>
            )})
        }
    </div>
  )
}

export default Mealcard