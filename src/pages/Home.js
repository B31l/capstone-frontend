import {React,useState} from 'react';
import { useParams } from 'react-router-dom';
import ProfileLeft from '../components/profileComponents/ProfileLeft';
import '../main.css';
import Section from '../components/Section';
import Divider from '@mui/material/Divider';
import { Button } from '@mui/material';


export default function Home() {
  let { name, uid, info } = useParams();
  return (
    <>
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
      <ProfileLeft name={name} uid={uid} info={info} />
      
      {/* <Divider variant="middle" style={{marginTop:'30px'}}/>
      <Section /> */}

      
      
      
    </>
  );
}
