import React from 'react'
import { Routes,Route, HashRouter } from 'react-router-dom'
import Home from '../pages/Home'
import Error from '../pages/Error'
import ShowBooks from '../features/books/showBooks'
import AddBooks from '../features/books/addBooks'
import NavLink from '../NavLink'
import EditBooks from './../features/books/editBooks';

const Router = () => {
  return (
    <HashRouter >
    <NavLink />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/show-books' element={<ShowBooks />}/>
        <Route path='/add-books' element={<AddBooks />}/>
        <Route path='/edit-books' element={<EditBooks />}/>
        <Route path='*' element={<Error />}/>
      </Routes>
    </HashRouter>
  )
}

export default Router
