import React from 'react';
import '../main.css';
import NoteBody from '../components/notesComponents/NoteBody';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';


import { Button } from '@mui/material';

export default function Note() {
  
  return (
    <>
      
      <div style={{textAlign:"end"}}>
        <Button startIcon={<DriveFileRenameOutlineIcon/>}>
            EDIT
          </Button>
          <Button startIcon={<DeleteSweepIcon/>} >
            DELETE
          </Button>
      </div>
      <div className="note-wrapper">
        <NoteBody />
      </div>
    </>
  );
}
