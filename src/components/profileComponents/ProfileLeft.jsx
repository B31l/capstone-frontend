import * as React from 'react';
import '../../main.css';
import { Button, Card, CardContent, CardMedia, Typography } from '@mui/material';
import axios from 'axios';
import useUser from '../../hooks/useUser';

export default function ProfileLeft() {
  const user = useUser();
  const [data, setData] = React.useState();

  const [name, setName] = React.useState();
  const [info, setInfo] = React.useState();
  
  const onNameHandler = (event) => {
    setName(event.currentTarget.value);
  }

  const onInfoHandler = (event) => {
    setInfo(event.currentTarget.value);
  }

  const onNameSubmitHandler = (event) => {
    event.preventDefault();
    editData("name", name);
  }

  const onInfoSubmitHandler = (event) => {
    event.preventDefault();
    editData("info", info);
  }
  
  const [isToggle, setToggle] = React.useState({
    name: false,
    nameInput: false,
    info: false,
    infoInput: false,
  });

  const getData = async () => {
    try {
      const uid = user.uid;
      const res = await axios.get(`http://localhost:8000/user/${uid}`)
      setData(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const editData = async (key, value) => {
    try {
      const uid = user.uid;
      const form = {
        [key]: value
      };
      console.log('form:', form)
      console.log(uid)
      const res = await axios.put(
        `http://localhost:8000/user/edit/${uid}`,
        JSON.stringify(form),
        {headers: {"Content-Type": 'application/json'}}
      );
      console.log('성공이다냥', res)
      window.location.href = `http://localhost:3000`;
    } catch (err) {
      console.error(err)
    }
  }

  React.useEffect(() => {
    getData();
  }, []);

  return (
    <Card sx={{ width: "100%", maxHeight: "50%", marginRight: '16px' , display:'flex'}}>
      <CardMedia
        sx={{height:240, width:240, margin:"5px", borderRadius: "25%"}}
        image={data?.photo_url}
        title="green iguana"
      />
      <CardContent sx={{ width: "100%" }}>
        <div
          style={{
            display: "flex", flexDirection: "row"
          }}
          onMouseOver={() => setToggle({...isToggle, name: true})}
          onMouseOut={() => setToggle({...isToggle, name: false})}
        >

          <div style={{display: (isToggle.nameInput ? "none" : "block")}}>
            <Typography gutterBottom variant="h3" component="div">
              {data?.name}
            </Typography>
          </div>
          <div style={{display: (isToggle.nameInput ? "block" : "none")}}>
            <form onSubmit={onNameSubmitHandler}>
              <input id="name" type="text" placeholder={data?.name} value={name} onChange={onNameHandler}/>
              <button type="submit">확인</button>
            </form>
          </div>
          <div style={{display: (isToggle.name ? "block" : "none"), cursor: "pointer"}} onClick={() => setToggle({...isToggle, nameInput: !isToggle.nameInput})}>
            <Typography variant="body2" color="text.secondary" style={{display: (isToggle.nameInput ? "none" : "block")}}>
              편집
            </Typography>
          </div>

        </div>


        <Typography variant="body2">
          [ UID: {data?.id} ]
        </Typography>
        <div
          style={{
            display: "flex", flexDirection: "row"
          }}
          onMouseOver={() => setToggle({...isToggle, info: true})}
          onMouseOut={() => setToggle({...isToggle, info: false})}
        >

          <div style={{display: (isToggle.infoInput ? "none" : "block")}}>
            <Typography variant="body2">
              {data?.info || "아직 소개를 설정하지 않았어요!"}
            </Typography>
          </div>
          <div style={{display: (isToggle.infoInput ? "block" : "none")}}>
            <form onSubmit={onInfoSubmitHandler}>
              <input id="info" type="text" placeholder={data?.info} value={info} onChange={onInfoHandler}/>
              <button type="submit">확인</button>
            </form>
          </div>
          <div style={{display: (isToggle.info ? "block" : "none"), cursor: "pointer"}} onClick={() => setToggle({...isToggle, infoInput: !isToggle.infoInput})}>
            <Typography variant="body2" color="text.secondary" style={{display: (isToggle.infoInput ? "none" : "block")}}>
              편집
            </Typography>
          </div>
        </div>

     
      </CardContent>
    </Card>
  );
}
