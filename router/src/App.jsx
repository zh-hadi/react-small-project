import React from 'react'
import { BrowserRouter, Routes, Route, Link, HashRouter, MemoryRouter, NavLink, Navigate } from 'react-router';

import Home from './components/home';
import About from './components/about';
import Profile from './components/profile';
import Posts from './components/posts';
import SinglePost from './components/single_post';
import Users from './components/users';
import Admin from './components/admin';
import Guest from './components/guest';
import NotFound from './404';


const App = () => {
  return (
    <>
  
    <BrowserRouter>
      <div className="container">
        <header className='d-flex flex-wrap justify-content-center py-3 mb-4 border-bottom'>

          <Link to="/" className="mb-3 mb-md-0 d-flex align-item-center me-md-auto text-decoration-none text-dark">
            My App
          </Link>

          <ul className='nav nav-pills'>
            <li className='nav-item'>
              <NavLink to="/" className={({isActive}) => isActive ? 'nav-link active': 'nav-link'}>Home</NavLink>
            </li>

            <li className='nav-item'>
              <NavLink to="about" className={({isActive}) => isActive ? 'nav-link active': 'nav-link'}>About</NavLink>
            </li>

            <li className='nav-item'>
              <NavLink to="posts" className={({isActive}) => isActive ? 'nav-link active': 'nav-link'}>Posts</NavLink>
            </li>


            <li className='nav-item'>
              <NavLink to="profile" className={({isActive}) => isActive ? 'nav-link active': 'nav-link'}>Profile</NavLink>
            </li>
            <li className='nav-item'>
              <NavLink to="users" className={({isActive}) => isActive ? 'nav-link active': 'nav-link'}>Users</NavLink>
            </li>
          </ul>
        </header>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='about' element={<About />}/>
          <Route path="posts" element={<Posts />} />
          <Route path="posts/:id" element={<SinglePost />} />
          <Route path='profile' element={<Profile />}/>
          {/* <Route path='profile' element={
            <Navigate replace to="/"/>
          }/> */}
          <Route path="users" element={<Users/>}>
            <Route path='admin' element={<Admin />} />
            <Route path="guest" element={<Guest />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
    </>

  )
}

export default App