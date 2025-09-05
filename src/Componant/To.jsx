import React from 'react'
import './To.css'


const To = (p) => {
    let takeFormet=(e)=>{
        p.setto(e.target.value)
        console.log(e.target.value)


    }
  return (
    <div>
       
         <h3>To</h3>
        <select className='my-select' onChange={(e)=>{takeFormet(e)}}>
            
           
            <option >Binary</option>
            <option>Decimal</option>
            <option>Octal</option>
            <option>Hexadecimal</option>

        </select>
       
    </div>
  )
}

export default To