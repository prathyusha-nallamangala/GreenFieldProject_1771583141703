import React from 'react';

const Header = () => {
  return (
    <header className="App-header">
      <h1>User Management System</h1>
      <nav>
        {/* Navigation links will go here */}
        <a href="#users">Users</a>
        {/* <a href="#roles">Roles</a> */}
        {/* <a href="#login">Login</a> */}
      </nav>
    </header>
  );
};

export default Header;