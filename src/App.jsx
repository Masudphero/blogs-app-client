import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/page';
import MainLayout from './layout/MainLayout';
import OtherLayout from './layout/OtherLayout';
import Login from './pages/Login/page';
import SignUp from './pages/SignUp/page';
import Profile from './pages/Profile/page';

const App = () => {
  return (
   <Router>
    <Routes>
      <Route path='/' element={<MainLayout/>}>
      <Route index element={<Home></Home>}/>
      <Route path='/profile' element={<Profile></Profile>}/>
      </Route>

        <Route element={<OtherLayout/>}>
      <Route path='/login' element={<Login></Login>}/>
      <Route path='/SignUp' element={<SignUp></SignUp>}/>
      </Route>
    </Routes>
   </Router> 
  );
};

export default App;
