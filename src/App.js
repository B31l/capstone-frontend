import React from 'react';
import { useState } from 'react';
import { BrowserRouter, Route, Routes} from 'react-router-dom';
import Header from './components/headerComponents/Header';
// 로그인 안된 경우 헤더
import HeaderNoLogin from './components/headerComponents/HeaderNoLogin'

import Home from './pages/Home';
import HomeNoLogin from './pages/HomeNoLogin';
import Sign from './pages/Sign'; // homenologin ? 
import Notes from './pages/Notes';
import Note from './pages/Note';
import Notecreate from './pages/Notecreate';
import My from './pages/My'; // profile ?
import Groups from './pages/Groups/Groups';
import Join from './pages/Groups/Join';
import Edit from './pages/Edit';
import Tools from './pages/Tools';
import NotFound from './pages/NotFound';

import GoogleLogin from './pages/login/GoogleLogin';
import KakaoLogin from './pages/login/KakaoLogin';
import NaverLogin from './pages/login/NaverLogin';
import Profile from './pages/Profile';
import Scheduler from './pages/Scheduler'

import Auth from './Auth';
import KakaoCallback from './KakaoCallback';

import { Provider } from 'react-redux';
import store from './slices';


export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // 로그인 또는 로그아웃을 처리하는 함수
  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };
  return (
    <Provider store={store}>
      <BrowserRouter>
        {isLoggedIn ? (
          <Header />
        ) : (
          <HeaderNoLogin />
        )}
        <div className="main">
          <Routes>
            
            <Route path="/" 
            element={isLoggedIn ? (
              <Home />
              ) : (
                <HomeNoLogin />
              )} />
            <Route path="/homenologin" element={<HomeNoLogin />} />
            <Route path="/sign" element={<Sign />} />

            <Route path="/sign/google" element={<GoogleLogin />} />
            <Route path="/sign/kakao" element={<KakaoLogin />} />
            <Route path="/sign/naver" element={<NaverLogin />} />
            <Route path="/notes" element={<Notes/>} />
            <Route path="/note/:id" element={<Note/>}/>

            <Route path="/notecreate" element={<Notecreate />} />
            <Route path="/my" element={<My />} />
            <Route path="/join" element={<Join />} />
            <Route path="/groups" element={<Groups />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/edit" element={<Edit />} />

            <Route path="/Scheduler" element={<Scheduler />} />

            <Route path="/u/:uid" element={<Home />} />
            <Route path="*" element={<NotFound />} />

            <Route path="/oauth/kakao/callback" element={<KakaoCallback />} />
          </Routes>
        </div>
      </BrowserRouter>
    </Provider>
  );
}