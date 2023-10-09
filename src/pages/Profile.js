import * as React from 'react';

import ProfileLeft from '../components/profileComponents/ProfileLeft';
import ProfileRight from '../components/profileComponents/ProfileRight';

export default function Profile() {
  return (
    <div>
      <ProfileLeft />
      <ProfileRight />
    </div>
  );
}

// 쿼리스트링으로 axios 에러 해결하기
