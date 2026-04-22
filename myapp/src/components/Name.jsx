import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const Name = () => {
    var [name, setname] = useState(" ")
    
    const input1=()=>{
        setname('React')
    }
    const input2=()=>{
        setname('Javascript')
    }
    const input3=()=>{
        setname('HTML')
    }
  return (
    <div>
        <br/><br/><br/><br/><br/>
        <h1>Welcome To {name}</h1>  <br/><br/>
        <Button onClick={input1} variant='contained' color='success' >REACT</Button>&nbsp;&nbsp;
        <Button onClick={input2} variant='contained' color='secondary' >JAVASCRIPT</Button>&nbsp;&nbsp;
        <Button onClick={input3} variant='contained' color='error' >HTML</Button>&nbsp;&nbsp;
    </div>
  )
}

export default Name