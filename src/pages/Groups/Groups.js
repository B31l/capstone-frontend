import * as React from 'react';
import '../../tmp.css'

import InfoBar from './InfoBar';
import Input from './Input';
import Messages from './Messages';
import TextContainer from './TextContainer';
import { Box } from '@mui/material';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import useUser from '../../hooks/useUser';

export default function Groups() {
  // const [clientId] = React.useState(Math.floor(new Date().getTime() / 1000));
  // const [websckt, setWebsckt] = React.useState();
  // const [message, setMessage] = React.useState('');
  // const [messages, setMessages] = React.useState([]);
  // const [users, setUsers] = React.useState([])
  // const [readGroup, setReadGroup] = React.useState({});

  // const [showChats, setShowChats] = React.useState([]);
  // const [chatBody, setChatBody] = React.useState(''); 
  // const { groupid } = useParams();
  // const user_id = useUser().uid;

  // React.useEffect(() => {
  //   axios.get(`http://localhost:8000/group/${groupid}`).then((res) => 
  //   {setReadGroup(res.data);
  //   });
  // }, [groupid]);


  // React.useEffect(() => {
  //   const url = `ws://localhost:8000/ws/${clientId}`;
  //   const ws = new WebSocket(url);
  //   ws.onmessage = function (e) {
  //     const data = JSON.parse(e.data);
  //     // console.log(data, [...messages, data]);
  //     setMessages([...messages, data]);
  //   };
  //   ws.onopen = () => ws.send('Connect');
  //   setWebsckt(ws);

  //   return () => ws.close();
  // }, [clientId]);


  // React.useEffect(() => {
  //   axios.get(`http://127.0.0.1:8000/group/participants?group_id=${groupid}`).then((res) => setUsers(res.data));
  // }, []);





  // const sendMessage = () => {
  //   websckt.send(message);
  //   websckt.onmessage = (e) => setMessages([...messages, JSON.parse(e.data)]);
  //   setMessage([]);

  //   const chatData = {
  //     body: chatBody,
  //     time: new Date().toISOString()
  //   };
  //   axios.post(`http://localhost:8000/chat/new?group_id=${groupid}&writer_id=${user_id}`, chatData)
  //   .then((res) => {
  //     console.log("채팅 전송 완료 ");
  //     window.location.reload()
  //   })
  //   .catch((error) => {
  //     console.error("채팅 오류 : ", error);
  //   })
  // };

  // React.useEffect(() => {
  //   axios.get(`http://localhost:8000/chat/`).then((res) => 
  //   {setShowChats(res.data);
  //   });}, []);


  // 아래는 원래 주석처리 되어있던 부분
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
  // const filteredChats = showChats.filter((shChat) => shChat.group_id == groupid);

  return (
    <div style={{width:'100%', height:'80%'}}>
      <h1>ㅎㅇ</h1>
      {/* <h1>{readGroup.title}</h1> */}
      {/* <h2>your client id: {clientId} </h2>
      <div className="chat-outerContainer">
        <div className="Container">
          <InfoBar room={readGroup.info}/>
          <Messages messages={messages} name={clientId} />
          <Input message={message} setMessage={setMessage} onChange={setChatBody} sendMessage={sendMessage}/>
        </div>
        <Box sx={{height:'100%', width:'30%', background:'#F5F5F5', borderRadius:'0 4px 4px 0'}}>
          <TextContainer users={users}></TextContainer>
        </Box>
      </div> */}
    </div>
  );
}
