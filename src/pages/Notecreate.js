import React from 'react';
import '../main.css';
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';
import BookmarkAddedIcon from '@mui/icons-material/BookmarkAdded';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import WhsiwygTitle from '../components/notesComponents/WhsiwygTitle';
import WhsiwygBody from '../components/notesComponents/WhsiwygBody';
import WhsiwygMenu from '../components/notesComponents/WhsiwygMenu';


import { Button } from '@mui/material';

export default function Notecreate() {
  const last_updated = '2023-05-08 16:08:03';
  const closeWindow = () => {
    window.close();
  };
  
  return (
    <>
      <div style={{textAlign:"end"}}>
          
          <Button onclick={closeWindow} startIcon={<BookmarkAddedIcon/>}>
            SAVE
          </Button>
      </div>
        <div className="whsiwyg-wrapper">
          <WhsiwygTitle />
          <WhsiwygBody />
          <WhsiwygMenu last_updated={last_updated} />
        </div>
    </>
  );
}
