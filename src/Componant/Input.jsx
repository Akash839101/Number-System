import React from 'react'
import './Input.css'

const Input = (p) => {
  function takeinput(e){
    p.setinput(e.target.value)

  }
  return (
    <div className='ip'>
         <p>Enter Your Number</p>
    <input type="text" placeholder='Enter Any Number' value={p.input} onChange={(e)=>{takeinput(e)}}/>
    </div>
  )
}

export default Input