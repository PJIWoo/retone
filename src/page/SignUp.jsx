import React from 'react';

const SignUp = () => {
  
  const REST_API_KEY = '886fb8b7e88b5e2a0314772785ffb934';
  const REDIRECT_URI = 'http://localhost:3000/api/auth/kakao';
  const state = 'signup'; // 회원가입용 구분 값 (link 마지막 값이 signup이면 회원가입을 하는 것)
  const Link = `https://kauth.kakao.com/oauth/authorize?client_id=${REST_API_KEY}&redirect_uri=${REDIRECT_URI}&response_type=code&state=${state}`;

  const handleSignUp = () => {
    window.location.href = Link;
  };

  return (
    <div className="top_div">
      <div className="login_div">
        <h2>회원가입</h2>
        <p style={{textAlign:'center'}}>카카오 계정으로 간편하게 회원가입 하세요.</p>
        <button onClick={handleSignUp} className="kakao_btn">
          <img src="/kakao_login_btn_img.png" alt="카카오로 회원가입" />
        </button>
      </div>
    </div>
  );
};

export default SignUp;
