import React from 'react';
import '../main.css';
import { styled } from '@mui/material/styles';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import SocialButton from './signComponents/SocialButton';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import { CenterFocusStrong } from '@mui/icons-material';





export default function SectionNoLogin() {
  const navigate = useNavigate()

  const handleButton1Click = (page) => {
    navigate('/' + page.toLowerCase());
  };

  return (

    <section style={{textAlign:'center'}}>
      <SocialButton social="kakao" />
      {/* 어떤게 필요할 지 몰라 둘 다 만들어두었습니다.  */}
      <Button style={{background:'#F7E600', width:'300px', height:'50px'}}>
        <h4 style={{color:'#3A1D1D'}}>카카오로 시작하기</h4>
      </Button>
    </section>
  );
}

