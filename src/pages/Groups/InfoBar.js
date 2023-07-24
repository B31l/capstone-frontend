import React from 'react';

import SupervisedUserCircleIcon from '@mui/icons-material/SupervisedUserCircle';
import CloseIcon from '@mui/icons-material/Close';

import Box from '@mui/material/Box';

function InfoBar({room}) {

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: '#2979FF',
      borderRadius: '4px 4px 0 0',
      height: '50px',
      width: '100%'
    }}>
      <Box sx={{alignItems: 'center', m:1, display:'flex', color: 'white'}}>
        <SupervisedUserCircleIcon sx={{ mr: 1, my: -3.5, fontSize: '30px'}}/>
        <h3 >{room}</h3>
      </Box>
      <Box sx={{alignItems: 'center', m:2, display:'flex', color: 'white'}}>
        <a href='/join'>
          <CloseIcon />
        </a>
      </Box>
    </div>
  );
}

export default InfoBar;