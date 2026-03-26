import React, { useState } from 'react'
import '/../my-app/src/App.css'
import { useDispatch } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { addBooks } from './bookSlice';
import {useNavigate} from 'react-router-dom'

const AddBooks = () => {
  const [title,setTitle]=useState("")
  const [author,setAuthor]=useState("")
  const navigate = useNavigate()

  const dispatch = useDispatch()

  const handleSubmit =(event)=>{
    event.preventDefault();
    const newBook = {id:uuidv4(),title,author}
    dispatch(addBooks(newBook))
    navigate('/show-books')
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className='bg-color'>
        <div style={{marginTop:'20px'}}>
          <label>BookTitle : </label>
          <input className='input-field' type="text" value={title} onChange={(e)=>setTitle(e.target.value)}/>
        </div>
        <div>
          <label >BookAuthor : </label>
          <input value={author} onChange={(e)=>setAuthor(e.target.value)} className='input-field'type="text" />
        </div>
        <button style={{
          width:'100px',
          margin:'0 auto',
          padding:'1rem',
          border:'none',
          borderRadius:'10px',
          cursor:'pointer',

          }}

          type='submit'
          
          >Add Book</button>
      </form>
    </div>
  )
}

export default AddBooks
