import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const StateBasic = () => {
    
    var [name, setname] = useState("uzma")
    const [a, seta] = useState()

    const inputHandler=(e)=>{
        setname(e.target.value)
    }   
    
    const submit=()=>{
        seta(name)
    }
    
  return (
    <div>
        <h1>WELCOME {a}</h1>
        <TextField variant='outlined' onChange={inputHandler}/> <br/>
        <Button onClick={submit} variant='inherit' color='success' >enter</Button>
    </div>
  )
}

export default StateBasic