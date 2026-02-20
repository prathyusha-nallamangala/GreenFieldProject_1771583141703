import React from 'react';
import Header from './components/Header';
import UserListPage from './pages/UserListPage';
import './App.css'; // You can define basic styles here

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <UserListPage />
      </main>
    </div>
  );
);
}

export default App;