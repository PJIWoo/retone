// src/shared/Layout.jsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div>
      <nav className="nav_layout" >
        <Link className="nav_link" to="/">Home</Link>  <Link class="nav_link"  to="/login">login</Link> <Link class="nav_link"  to="/signup">sign up</Link>
      </nav>

      {/* 페이지별 내용이 들어갈 자리 */}
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
