import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '../shared/Layout';
import Home from '../page/Home';
import Login from '../page/Login';
import KakaoAuth from '../page/KakaoAuth';
import SignUp from '../page/SignUp';

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Layout 안에서 렌더링될 페이지 */}
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<SignUp />} />
          <Route path="api/auth/KakaoAuth" element={<KakaoAuth />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
