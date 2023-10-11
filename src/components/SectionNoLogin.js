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
    </section>
  );
}

