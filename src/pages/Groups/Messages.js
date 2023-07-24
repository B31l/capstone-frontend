import React, {useEffect} from 'react';

import BasicScrollToBottom from "react-scroll-to-bottom";
import Message from "./Message";

import styled from "styled-components";

const StyledScrollToBottom = styled(BasicScrollToBottom)
  `
  padding: 5% 0;
  overflow: auto;
  flex: auto;
  `;

function Messages({ messages, name }) {
  useEffect(() => {
    console.log(messages);
  }, [messages]);

  return (
    <StyledScrollToBottom>
      {messages.map((message, i) => {
        return <div key={i}><Message message={message} name={name} /></div>
      })}
    </StyledScrollToBottom>
  );
}

export default Messages;
