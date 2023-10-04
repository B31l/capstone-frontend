import * as React from 'react';
import '../../main.css';
import { Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material';

export default function ProfileLeft({ name, uid, info }) {
  return (
    <Card sx={{ width: "100%", maxHeight: "30%", marginRight: '16px' , display:'flex'}}>
      <CardMedia
        sx={{height:240 ,width:"25%", margin:"5px"}}
        image="https://i.pinimg.com/originals/a2/0c/98/a20c98fa8f1c655dd98c468ee68dc3f7.jpg"
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h3" component="div">
          {/* {name} */}
          NAME 
          <Typography gutterBottom variant="h5" component="div">
          {uid}
        </Typography>
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {/* {info} */}
          안녕하세요.
        </Typography>
        <CardActions
          sx={{display: 'outline',marginTop:'30px'}}>
          <Button size="small">0 followers</Button>
          <Button size="small">0 following</Button>
      </CardActions> 
      </CardContent>
      
      
    </Card>
  );
}
