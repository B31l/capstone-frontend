import * as React from 'react';
import '../../main.css';
import { Button, Card, CardContent, CardMedia, Typography } from '@mui/material';
import axios from 'axios';
import useUser from '../../hooks/useUser';

export default function ProfileLeft() {
  const user = useUser();
  const [data, setData] = React.useState();

  // const [name, setName] = React.useState();
  // const [info, setInfo] = React.useState();
  
  // const onNameHandler = (event) => {
  //   setName(event.currentTarget.value);
  // }

  // const onInfoHandler = (event) => {
  //   setInfo(event.currentTarget.value);
  // }

  // const onSubmitHandler = (event) => {
  //   // event.preventDefault();
  //   console.log(name)
  // }
  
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

  // const onCLick = (key, value) => {
  //   setToggle({...isToggle, [key]: value})
  // }

  React.useEffect(() => {
    getData();
  }, []);

  return (
    <Card sx={{ width: "100%", maxHeight: "50%", marginRight: '16px' , display:'flex'}}>
      <CardMedia
        sx={{height:240, width:"25%", margin:"5px", borderRadius: "25%"}}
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
          <div style={{display: (isToggle.name ? "block" : "none"), cursor: "pointer"}}>
            <Typography variant="body2" color="text.secondary" style={{display: (isToggle.name ? "block" : "none")}}>
              {isToggle.nameInput ? "확인" : "편집"}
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
            <form action="http://localhost:8000/user/">
              <input id="info" type="text" placeholder={data?.info} />
              <button formAction=''>확인</button>
            </form>

          </div>
          <div 
            style={{display: (isToggle.info ? "block" : "none"), cursor: "pointer"}}
            onClick={() => {
              // if (isToggle.infoInput) {
              //   axios.put(
              //     `http://localhost:8000/user/edit/${user.uid}`,
              //     JSON.stringify({"info": })
              //   )
              // }
              setToggle({...isToggle, infoInput: !isToggle.infoInput})
            }}
          >
            <Typography variant="body2" color="text.secondary" style={{display: (isToggle.infoInput ? "none" : "block")}}>
              편집
            </Typography>
  
          </div>

        </div>

     
      </CardContent>
      
      
    </Card>
  );
}
