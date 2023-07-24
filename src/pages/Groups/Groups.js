import * as React from 'react';
import '../../tmp.css'

import InfoBar from './InfoBar';
import Input from './Input';
import Messages from './Messages';
import TextContainer from './TextContainer';


export default function Groups({room}) {
  const [clientId] = React.useState(Math.floor(new Date().getTime() / 1000));
  const [websckt, setWebsckt] = React.useState();
  const [message, setMessage] = React.useState('');
  const [messages, setMessages] = React.useState([]);
  React.useEffect(() => {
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

  const sendMessage = () => {
    websckt.send(message);
    websckt.onmessage = (e) => setMessages([...messages, JSON.parse(e.data)]);
    setMessage([]);
  };

  return (
    <div className="chat-outerContainer">
      <h1>Chat</h1>
      <h2>your client id: {clientId} </h2>
      <div className="Container">
        <InfoBar room={room}/>
        <Messages messages={messages} name={clientId} />
        <Input message={message} setMessage={setMessage} sendMessage={sendMessage} />
        
       
      </div>
      
      {/* <TextContainer users={clientId} />  */}
    </div>
  );
}
