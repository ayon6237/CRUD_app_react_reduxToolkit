import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import '/../my-app/src/App.css'
import { deleteBooks } from './bookSlice'
import {Link} from 'react-router-dom'

const ShowBooks = () => {
    const books = useSelector((state) => state.booksReducer.books)
    const dispatch = useDispatch()

    const handleDelete=(id)=>{
        dispatch(deleteBooks(id))
    }
    
    
  return (
    <div>
      <table className='custom-table'>
        <thead>
            <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {
                books && books.map((item,index)=>{
                    const {id,title,author} = item
                   return  <tr key={index}>
                                <td>{id}</td>
                                <td>{title}</td>
                                <td>{author}</td>
                                <td>
                                    <Link to="/edit-books" state={{id,title,author}}>
                                    <button style={{cursor:'pointer',borderRadius:'10px',border:'none',padding:'1rem',marginLeft:'20px',backgroundColor:'green',color:'white'}}>Edit</button>
                                    </Link>
                                    
                                    <button onClick={()=>handleDelete(id)} style={{cursor:'pointer',borderRadius:'10px',border:'none',padding:'1rem',marginLeft:'20px',backgroundColor:'red'}}>Delete</button>
                                </td>
                           </tr>
                })
            }
        </tbody>
      </table>
    </div>
  )
}

export default ShowBooks
