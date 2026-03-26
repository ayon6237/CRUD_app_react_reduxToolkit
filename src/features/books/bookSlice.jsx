
import { v4 as uuidv4 } from 'uuid';
import { createSlice } from '@reduxjs/toolkit';

const initialBooks ={
    books:[
        {id:uuidv4(),title:"Drama",author:"Ayon Banerjee"},
        {id:uuidv4(),title:"Love Story",author:"Ayon Banerjee"}
    ]
}

export const booksSlice = createSlice({
    name:'books',
    initialState:initialBooks,
    reducers:{
        showBooks: (state)=>state,
        addBooks:(state,action)=>{
            state.books.push(action.payload)

        },
        editBooks:(state,action)=>{
            const {id,title,author} = action.payload

            const updateBbook = state.books.filter((item)=>item.id === id)
            if(updateBbook){
                updateBbook[0].title = title;
                updateBbook[0].author = author;
            }

        },
        deleteBooks: (state,action)=>{
            const id = action.payload
            state.books = state.books.filter((item)=>item.id !== id)
        },
    }
})

export const {showBooks,deleteBooks,addBooks,editBooks} = booksSlice.actions
export default booksSlice.reducer