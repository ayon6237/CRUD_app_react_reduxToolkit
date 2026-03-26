import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from '../pages/Home'
import Error from '../pages/Error'
import ShowBooks from '../features/books/showBooks'
import AddBooks from '../features/books/addBooks'
import NavLink from '../NavLink'
import EditBooks from './../features/books/editBooks';

const Router = () => {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <NavLink />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/show-books' element={<ShowBooks />}/>
        <Route path='/add-books' element={<AddBooks />}/>
        <Route path='/edit-books' element={<EditBooks />}/>
        <Route path='*' element={<Error />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default Router
