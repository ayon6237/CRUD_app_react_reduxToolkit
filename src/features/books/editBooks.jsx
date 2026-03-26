import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom'
import { editBooks } from './bookSlice';

const EditBooks = () => {
  const location = useLocation();
  

  const [id,setId] = useState(location.state.id);
  const [title,setTitle] = useState(location.state.title);
  const [author,setAuthor] = useState(location.state.author);

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleSubmit=(event)=>{
    event.preventDefault();
    dispatch(editBooks({id,title,author}))
    navigate('/show-books',{replace:true})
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
          
          >Update Book</button>
      </form>
    </div>
  )
}

export default EditBooks