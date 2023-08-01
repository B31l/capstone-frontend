import React from 'react';
import Box from '@mui/material/Box';
import MarkChatUnreadIcon from '@mui/icons-material/MarkChatUnread';

function TextContainer({ users }) {
  return (
    <div>
      {users ? (
          <Box>
            <h3>
              {users.map(({ name }) => (
                <Box key={name } sx={{display:'flex'}}>
                  <MarkChatUnreadIcon sx={{display:'flex',m:0.5, marginLeft:3 , color:'green'}} />
                  {name}
                </Box>
              ))}
            </h3>
          </Box>

      ) : null}
    </div>
  );
}

export default TextContainer;