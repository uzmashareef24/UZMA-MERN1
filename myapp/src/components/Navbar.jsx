import { AppBar, Button, IconButton, Menu, MenuItem, Toolbar, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h3>FABURIKAGE</h3>&nbsp;&nbsp;
                <Link to="/">
                <Button variant='contained' color='secondary' >Login</Button>
                </Link>&nbsp;&nbsp;
                <Link to="/s">
                <Button variant='contained' color='secondary' >Sign Up</Button>
                </Link>&nbsp;&nbsp;
                <Link to="/state">
                <Button variant='contained' color='secondary' >State Basic</Button>
                </Link>&nbsp;&nbsp;
                <Link to="/name">
                <Button variant='contained' color='secondary' >Name</Button>
                </Link>&nbsp;&nbsp;
                <Link to="/api">
                <Button variant='contained' color='secondary' >A P I</Button>
                </Link>&nbsp;&nbsp;
            </Toolbar>
        </AppBar>
    </div>
  )
}

export default Navbar
