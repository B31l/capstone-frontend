import {React, useState} from 'react';
import { Link } from 'react-router-dom';
import ProfileLeft from '../components/profileComponents/ProfileLeft';
import '../main.css';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { Button, Box, Typography, Modal, TextField } from '@mui/material';
import useUser from '../hooks/useUser'
import axios from 'axios';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 350,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: 1,
  textAlign: 'center'
};


export default function Home() {
  const [roomName, setRoomName] = useState('');
  const [roomDescription, setRoomDescription] = useState('');
  const [open, setOpen] = useState(false);
  const modalOpen = () => setOpen(true);
  const modalClose = () => setOpen(false);
  const [errorMessage, setErrorMessage] = useState('');

  const creator_id = useUser().uid;

  const createGroups = () => {
    const GroupData = {
        title : roomName,
        info : roomDescription
    };

    axios.post(`http://localhost:8000/group/new?creator_id=${creator_id}`, GroupData)
    .then((res) => {
        console.log(res.data)
        window.location.href = `/g/${res.data.id}`;
    })
    .catch((error) => {
        console.error('그룹 생성 중 오류가 발생했습니다 : ', error);
    });


  }


  return (
    <>
      <div style={{textAlign:"end"}} >
        <Button style={{height:'40px'}} size='large' startIcon={<AddCircleIcon /> } onClick={() => modalOpen()}>
          <h3>ADD GROUP</h3>
        </Button>
        <Modal
              open={open}
              onClose={modalClose}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description">
              <Box sx={style}>
                <Typography id="modal-modal-title" variant="h6" component="h2" textAlign={"center"}>
                  그룹 생성
                </Typography>
                <Typography id="modal-modal-description" sx={{ mt: 2, color:'red' }}>{errorMessage}</Typography>
                <Box sx={{alignItems: 'flex-end', m:1 }}>
                  <KeyboardArrowRightIcon sx={{ color: 'action.active', mr: 1, my: -3.5, fontSize: '30px'}} />
                  <TextField
                  // id="input-with-sx" 
                  label="채팅방 이름"
                  variant='standard'
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                />
                </Box>
                <Box sx={{alignItems: 'flex-end', m:1 }}>
                  
                  <KeyboardArrowRightIcon sx={{ color: '#F2F2F2', mr: 1, my: -3.5, fontSize: '30px'}} />
                  <TextField
                  // id="input-with-sx" 
                  label="채팅방 소개"
                  variant='standard'
                  value={roomDescription}
                  onChange={(e) => setRoomDescription(e.target.value)}
                />
                </Box>
                <Box sx={{ '& button': { m: 2 } }}>
                <Link
                  // 페이지간 이동
                  onClick={(e) => {
                    if (!roomName) {
                      setErrorMessage('채팅방 이름을 입력하세요.');
                      e.preventDefault();
                    } else if (!roomDescription) {
                      setRoomDescription(`${roomName}`);
                    } else {
                      createGroups();
                    }
                  }}
                >
                  <Button variant="contained"  size="large" >
                    ENTER
                  </Button>
                </Link>
                </Box>
              </Box>
        </Modal>
      </div>
      <div style={{textAlign:"center"}}>
          <h1>더 쉬운 노트정리, 더 편한 학습</h1>
          <h4> 
            📝 마크다운으로 더 쉬워진 노트 편집을 이용해보세요.<br/>
            📨 그룹 채팅을 통해 학습 능률을 올려보세요.<br/>
            📆 캘린더를 사용해 체계적인 주별, 월별 일정 관리를 해보세요.<br/>
            🥸 개인 프로필을 꾸며보세요.<br/>
          </h4>
      </div>

      <div style={{textAlign:"end"}}>
        <Button style={{width:'50px', height:'50px'}}>
          <h4>편집</h4>
        </Button>
      </div>
      <ProfileLeft />
      
      {/* <Divider variant="middle" style={{marginTop:'30px'}}/>
      <Section /> */}

      
      
      
    </>
  );
}
