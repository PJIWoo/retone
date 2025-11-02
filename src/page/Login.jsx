
import React from 'react';

const Login = () => {
  const REST_API_KEY = '886fb8b7e88b5e2a0314772785ffb934';
  const REDIRECT_URI = 'http://localhost:3000/api/auth/kakao';
  const state = 'login'; // 로그인용 상태값 (link 의 마지막에 login이면 로그인하는 것 signup이면 회원가입을 합니다.) 
  const link = `https://kauth.kakao.com/oauth/authorize?client_id=${REST_API_KEY}&redirect_uri=${REDIRECT_URI}&response_type=code&state=${state}`;

  const loginHandler = () => {
    window.location.href = link;
  };

  return (
    <div className="top_div">
      <div className="login_div">
        <h2>로그인</h2>
        <button className="kakao_btn" type='button' onClick={loginHandler}>
          <img src="/kakao_login_btn_img.png" alt="카카오로 로그인" />
        </button>
      </div>
    </div>
  );
};

export default Login;
