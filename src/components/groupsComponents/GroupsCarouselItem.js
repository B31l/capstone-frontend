import React,{useState} from 'react';
import '../../main.css';
import { Button,IconButton, Box, Modal, Tooltip } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ModeCommentIcon from '@mui/icons-material/ModeComment';

// import useParticipant from '../../hooks/useParticipant'
// import useCreator from '../../hooks/useCreator'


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
export default function GroupCarouselItem() {
  const [open, setOpen] = useState(false);
  const modalOpen = () => setOpen(true);
  const modalClose = () => setOpen(false);

  // const participant = useParticipant()
  // const creator = useParticipant()
  const participant= true;
  const creator = true


  const [showIcon, setShowIcon] = useState(false);

  const handleMouseEnter = () => {
    setShowIcon(true);
  };

  const handleMouseLeave = () => {
    setShowIcon(false);
  };
  return (
    <div className="groups-carousel-item">
      <Button className="groups-carousel-item"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {showIcon ? (
          <Box sx={{alignItems: 'center',m:1, display:'flex', color: 'white'}}>
          <IconButton onClick={() => modalOpen()}
           disabled={!participant} style={!participant ? { pointerEvents: 'none' } : {}}><MoreVertIcon sx={{fontSize:'30px'}}/></IconButton>
          <Modal
                open={open}
                onClose={modalClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description">
                <Box sx={style}>
                    <Button variant="contained"  size="large" style={{width:'200px', marginBottom:'10px'}}>
                      초대하기
                    </Button>
                    <Button variant="contained"  size="large" style={{width:'200px', marginBottom:'10px'}} >
                      탈퇴하기
                    </Button>
                    <Tooltip title="채팅방 생성자만 가능합니다.">
                    <Button variant="contained"  size="large" disabled={!creator} style={!participant ? { pointerEvents: 'none', width: '200px' } : { width: '200px' }}>
                      삭제하기
                    </Button>
                    </Tooltip>
                </Box>
          </Modal>
          <Tooltip title="채팅방 참여자만 가능합니다.">
          <IconButton href='/' disabled={!participant} style={!participant ? { pointerEvents: 'none' } : {}}><ModeCommentIcon sx={{fontSize:'30px'}} /></IconButton>
          </Tooltip>
        </Box>
        ) : (
          <h4>채팅방 이름</h4>
        )}
      </Button>
    </div>
  );
}
