import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
        <h1>SIGN UP PAGE</h1>
        <TextField  label="Username" variant="outlined" color="success" /><br/><br/>
        <TextField  label="email" variant="outlined" color="success"  /><br/><br/>
        <TextField  label="phone no:"variant="outlined" color="success" /><br/><br/>
        <Button variant="outlined">SIGN UP</Button>
    </div>
  )
}

export default Signup