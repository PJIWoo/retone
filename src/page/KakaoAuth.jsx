// src/page/KakaoAuth.jsx
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const KakaoAuth = () => {
  const location = useLocation();

  useEffect(() => {
    const code = new URL(window.location.href).searchParams.get('code');
    console.log('인가 코드:', code);

    if (code) {
      fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      })
        .then(res => res.json())
        .then(data => console.log('로그인 성공:', data))
        .catch(err => console.error('에러:', err));
    }
  }, [location]);

  return <div>로그인 처리 중입니다...</div>;
};

export default KakaoAuth;
