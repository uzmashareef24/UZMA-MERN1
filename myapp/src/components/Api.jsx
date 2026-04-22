import { Button, Card, CardActions, CardContent, CardMedia, Grid, Typography } from '@mui/material'
import axios from 'axios'
import React from 'react'
import { useState } from 'react'

export const Api = () => {
    var [data, setdata] = useState([])
    axios.get("https://fakestoreapi.com/products")
    .then((res)=>{
        console.log(res.data)
        setdata(res.data)
    })

  return (
    <div><br/><br/><br/><br/>
    <Grid container spacing={2}>

       {data.map((val)=>{
        return(

       
     <Card sx={{ maxWidth: 345 }}>
    <CardMedia sx={{ height: 140 }} image={val.image} />
     <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {val.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         {val.description}
        </Typography>
      </CardContent>
    <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
       
    )})}
    </Grid>
    </div>
  )
}


export default Api