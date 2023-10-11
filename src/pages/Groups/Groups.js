import * as React from 'react';
import '../../tmp.css'

import InfoBar from './InfoBar';
import Input from './Input';
import Messages from './Messages';
import TextContainer from './TextContainer';
import { Box, Button } from '@mui/material';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';


export default function Groups() {
  const [clientId] = React.useState(Math.floor(new Date().getTime() / 1000));
  const [websckt, setWebsckt] = React.useState();
  const [message, setMessage] = React.useState('');
  const [messages, setMessages] = React.useState([]);
  const [users, setUsers] = React.useState([])
  const [readGroup, setReadGroup] = useState({});

  const { groupid } = useParams();

  useEffect(() => {
    axios.get(`http://localhost:8000/group/${groupid}`).then((res) => 
    {setReadGroup(res.data);
    });
  }, [groupid]);


  useEffect(() => {
    const url = `ws://localhost:8000/ws/${clientId}`;
    const ws = new WebSocket(url);
    ws.onmessage = function (e) {
      const data = JSON.parse(e.data);
      // console.log(data, [...messages, data]);
      setMessages([...messages, data]);
    };
    ws.onopen = () => ws.send('Connect');
    setWebsckt(ws);

    return () => ws.close();
  }, [clientId]);


  

  // // roomData 이벤트 리스너를 등록
  // React.useEffect(() => {
  //   if (!websckt) return; 
  //   const handleRoomData = ({ users }) => {
  //     setUsers(users);
  //   };
  //   websckt.on('roomData', handleRoomData);

  //   return () => {
  //     // 컴포넌트가 언마운트될 때 이벤트 리스너 해제
  //     websckt.off('roomData', handleRoomData);
  //   };
  // }, [websckt]);

  const sendMessage = () => {
    websckt.send(message);
    websckt.onmessage = (e) => setMessages([...messages, JSON.parse(e.data)]);
    setMessage([]);
  };

  return (
    <div style={{width:'100%', height:'80%'}}>
      <h1>{readGroup.title}</h1>
      <h2>your client id: {clientId} </h2>
      <div className="chat-outerContainer">
        <div className="Container">
          <InfoBar room={readGroup.title}/>
          <Messages messages={messages} name={clientId} />
          <Input message={message} setMessage={setMessage} sendMessage={sendMessage} />
        </div>
        <Box sx={{height:'100%', width:'30%', background:'#F5F5F5', borderRadius:'0 4px 4px 0'}}>
          <TextContainer users={users} />
        </Box>
      </div>
    </div>
  );
}
