import React from 'react'
import { Route, Routes, BrowserRouter, Link } from 'react-router'


import Home from './componets/home'
import Contact from './componets/contact'
import Movies from './pages/movies'
import Header from './componets/header'
import MainLayout from './componets/layouts/mainLayout'
import PostShow from './componets/posts'

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/articles/:id" element={<PostShow />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/movies" element={<Movies />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}

export default App