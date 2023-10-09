import React from 'react';
import '../main.css';
import { styled } from '@mui/material/styles';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import SocialButton from './signComponents/SocialButton';
import { useNavigate } from 'react-router-dom';





export default function SectionNoLogin() {
  const navigate = useNavigate()

  const handleButton1Click = (page) => {
    navigate('/' + page.toLowerCase());
  };

  return (
    <section>
      <SocialButton social="kakao" />
    </section>
  );
}

