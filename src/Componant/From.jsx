import React from 'react'
import './From.css'


const From = (p) => {
    let takeFormet=(e)=>{
        p.setfrom(e.target.value)

    }
  return (
    <div>
       
         <h3>From</h3>
        <select className='my-select' onChange={(e)=>{takeFormet(e)}}>
            
           
            <option >Binary</option>
            <option >Decimal</option>
            <option >Octal</option>
            <option >Hexadecimal</option>

        </select>
       
    </div>
  )
}

export default From